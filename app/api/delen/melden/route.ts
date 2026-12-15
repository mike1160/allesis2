import { z } from "zod";
import { teVaak } from "@/lib/delen/limiet";
import { MELDREDENEN } from "@/lib/delen/meldredenen";
import { meldTeam } from "@/lib/delen/post";
import { beheerDb, goed } from "@/lib/delen/opslag";
import { json, leesInvoer, mis, ROBOT, STORING, TE_VAAK } from "@/lib/delen/route";
import { verversDelen } from "@/lib/delen/ververs";
import { validateTurnstile } from "@/lib/validate-turnstile";

const Schema = z.object({
  id: z.uuid("We weten niet om welke bijdrage het gaat. Ververs de pagina."),
  reden: z.enum(Object.keys(MELDREDENEN) as [keyof typeof MELDREDENEN], { error: "Kies wat er aan de hand is." }),
  toelichting: z.string().max(500, "Houd je toelichting onder de 500 tekens.").optional(),
  turnstileToken: z.string().max(4000).optional(),
});

export async function POST(request: Request) {
  const { data, antwoord } = await leesInvoer(request, Schema, 6000);
  if (antwoord) return antwoord;
  if (teVaak(request, "melden", 10)) return mis(TE_VAAK, 429);
  if (!(await validateTurnstile(data.turnstileToken ?? ""))) return mis(ROBOT);
  try {
    const open = goed<number>(await beheerDb().rpc("delen_melden", { p_id: data.id, p_reden: data.reden, p_toelichting: data.toelichting?.trim() ?? "" }));
    if (!open) return mis("Deze bijdrage staat al niet meer online.", 404);
    if (open >= 3) verversDelen();
    await meldTeam(MELDREDENEN[data.reden], open);
    return json({ ok: true });
  } catch {
    return mis(STORING, 503);
  }
}
