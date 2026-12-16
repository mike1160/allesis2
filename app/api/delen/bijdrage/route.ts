import { z } from "zod";
import { controleerVooraf, InzendingSchema, verwerk } from "@/lib/delen/inzenden";
import { teVaak } from "@/lib/delen/limiet";
import { modereer } from "@/lib/delen/moderatie";
import { beheerDb, goed, tel, verwant, type Bijdrage } from "@/lib/delen/opslag";
import { json, leesInvoer, mis, ROBOT, TE_VAAK } from "@/lib/delen/route";
import { quotesUit } from "@/lib/delen/quotes";
import { validateTurnstile } from "@/lib/validate-turnstile";

export const maxDuration = 60;

/** Nieuwe bijdrage. Er gaat geen IP-adres, user-agent of tekst naar het logboek, en ook niet naar Turnstile. */
export async function POST(request: Request) {
  const { data, antwoord } = await leesInvoer(request, InzendingSchema.and(z.object({ turnstileToken: z.string().max(4000).optional() })));
  if (antwoord) return antwoord;
  if (teVaak(request, "insturen", 12)) return mis(TE_VAAK, 429);

  const afgekeurd = async (u: Extract<Awaited<ReturnType<typeof verwerk>>, { ok: false }>) => {
    if (u.reden === "geweigerd" || u.reden === "zorg") await tel(data.soort, `niet_geplaatst_${u.reden}`);
    return mis(u.melding, u.status, { reden: u.reden, treffers: u.treffers });
  };
  const vooraf = controleerVooraf(data);
  if (vooraf) return afgekeurd(vooraf);
  if (!(await validateTurnstile(data.turnstileToken ?? ""))) return mis(ROBOT, 400, { reden: "robot" });

  const uit = await verwerk(data, {
    modereer,
    codeBestaat: async (hash) => goed<{ id: string }[]>(await beheerDb().from("delen_bijdragen").select("id").eq("code_hash", hash).limit(1)).length > 0,
    opslaan: async (p) => { goed(await beheerDb().rpc("delen_inzenden", { p })); },
  });
  if (!uit.ok) return afgekeurd(uit);
  await tel(data.soort, "afgerond");
  let anderen: Bijdrage[] = [];
  try { anderen = await verwant(data.thema, null); } catch {} // een extraatje: de bijdrage is al veilig opgeslagen
  // Een kaart alleen als de automatische controle niets vond. Dan heeft nog geen mens de tekst gelezen.
  const quotes = uit.moderatie === "schoon" && data.soort !== "vraag" ? quotesUit(uit.tekst) : [];
  return json({ ok: true, code: uit.code, bestaandeCode: uit.bestaandeCode, quotes, verwant: anderen });
}
