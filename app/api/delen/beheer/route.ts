import { z } from "zod";
import { beheerder } from "@/lib/delen/beheer";
import { beheerDb, goed } from "@/lib/delen/opslag";
import { kiesVoorExport, maakBestand, schud, type Kandidaat } from "@/lib/delen/export";
import { verstuur } from "@/lib/delen/post";
import { json, leesInvoer, mis, STORING } from "@/lib/delen/route";
import { SOORTEN } from "@/lib/delen/soorten";
import { leesTeamImport } from "@/lib/delen/team-import";
import { stuurThemamail, themaMail } from "@/lib/delen/themamail";
import { leverbaar, WACHTDAGEN } from "@/lib/delen/toestemming";
import { nederlandseDatum, THEMA_SLUGS, themaVanDeMaand } from "@/lib/delen/themas";
import { verversDelen } from "@/lib/delen/ververs";

const Ids = z.array(z.uuid()).min(1, "Vink eerst een bijdrage aan.").max(200, "Doe er hooguit 200 tegelijk.");
export const maxDuration = 60;

const Filter = {
  thema: z.string().refine((t) => THEMA_SLUGS.includes(t)).nullable().default(null),
  soort: z.enum(SOORTEN).nullable().default(null),
  minKwaliteit: z.number().int().min(0).max(100).default(0),
};
const Schema = z.discriminatedUnion("actie", [
  z.object({ actie: z.literal("beoordelen"), ids: Ids, status: z.enum(["goedgekeurd", "afgewezen", "in_wacht"]), reden: z.string().max(300).nullable().default(null) }),
  z.object({ actie: z.literal("meldingen_afhandelen"), id: z.uuid() }),
  z.object({ actie: z.literal("importeren"), csv: z.string().max(1_500_000, "Dit bestand is te groot. Splits het op.") }),
  z.object({ actie: z.literal("export_voorbeeld"), ...Filter }),
  z.object({ actie: z.literal("export"), ...Filter, afnemer: z.string().trim().min(2, "Vul in aan wie je dit levert.").max(200), doel: z.string().trim().min(2, "Vul in waarvoor de afnemer het gebruikt.").max(500) }),
  z.object({ actie: z.literal("mail_proef") }),
  z.object({ actie: z.literal("mail_versturen"), maand: z.string().regex(/^\d{4}-\d{2}$/) }),
]);

/** Alle goedgekeurde teksten met AI-toestemming, per duizend opgehaald. De twee voorwaarden staan hier en in de database. */
async function kandidaten(f: { thema: string | null; soort: string | null; minKwaliteit: number }): Promise<Kandidaat[]> {
  const uit: Kandidaat[] = [];
  for (let van = 0; ; van += 1000) {
    let q = beheerDb().from("delen_bijdragen").select("id, soort, thema, titel, tekst, status, ai_licentie, herkomst").eq("status", "goedgekeurd").eq("ai_licentie", true);
    if (f.thema) q = q.eq("thema", f.thema);
    if (f.soort) q = q.eq("soort", f.soort);
    if (f.minKwaliteit) q = q.gte("kwaliteit", f.minKwaliteit);
    const deel = goed(await q.order("id").range(van, van + 999)) as Kandidaat[];
    uit.push(...deel);
    if (deel.length < 1000) return uit;
  }
}

export async function POST(request: Request) {
  const wie = await beheerder();
  if (!wie) return mis("Log opnieuw in met je 2FA-code.", 401);
  const { data, antwoord } = await leesInvoer(request, Schema, 1_600_000);
  if (antwoord) return antwoord;
  try {
    const db = beheerDb();
    if (data.actie === "beoordelen") {
      const rijen = goed<unknown[]>(await db.rpc("delen_beoordelen", { p_ids: data.ids, p_status: data.status, p_reden: data.reden, p_actor: wie }));
      verversDelen();
      return json({ ok: true, aantal: rijen.length });
    }
    if (data.actie === "meldingen_afhandelen") return json({ ok: true, aantal: goed<number>(await db.rpc("delen_meldingen_afhandelen", { p_bijdrage: data.id, p_actor: wie })) });

    if (data.actie === "importeren") {
      const { rijen, fouten } = leesTeamImport(data.csv);
      // Alles of niets: zo weet je zeker wat er in de wachtrij staat.
      if (fouten.length) return json({ fout: `Er is niets ingevoerd. ${fouten.length} ${fouten.length === 1 ? "regel klopt" : "regels kloppen"} nog niet.`, fouten: fouten.slice(0, 50) }, 422);
      return json({ ok: true, aantal: goed<number>(await db.rpc("delen_importeren", { p: rijen, p_actor: wie })), gelezen: rijen.length });
    }
    if (data.actie === "export_voorbeeld") {
      const { mee, uitgesloten } = kiesVoorExport(await kandidaten(data));
      return json({ ok: true, aantal: mee.length, uitgesloten: uitgesloten.slice(0, 100), aantalUitgesloten: uitgesloten.length });
    }
    if (data.actie === "export") {
      if (!leverbaar().some((a) => a.naam === data.afnemer)) return mis(`Deze afnemer staat nog geen ${WACHTDAGEN} dagen op de transparantiepagina. Dat beloven we aan de schrijvers, dus leveren kan nog niet.`, 403);
      const mee = schud(kiesVoorExport(await kandidaten(data)).mee);
      if (!mee.length) return mis("Er is niets om te exporteren met deze keuze.");
      const { bestand, sha256 } = maakBestand(mee);
      // Eerst vastleggen, dan pas het bestand geven. Trok iemand net in, dan weigert de database de hele export.
      const r = await db.rpc("delen_export_vastleggen", { p_ids: mee.map((m) => m.id), p_afnemer: data.afnemer, p_doel: data.doel, p_sha256: sha256, p_actor: wie });
      if (r.error?.message.includes("export_bevat")) return mis("Iemand trok net zijn toestemming in. Probeer het opnieuw, dan gaat die tekst niet mee.", 409);
      const id = goed<string>(r);
      return new Response(new Blob([bestand]).stream(), {
        headers: { "Content-Type": "application/x-ndjson; charset=utf-8", "Content-Disposition": `attachment; filename="allesis-delen-${id.slice(0, 8)}.jsonl"`, "Cache-Control": "no-store", "X-Export": id },
      });
    }
    if (data.actie === "mail_proef") {
      const m = themaMail(themaVanDeMaand(), "00000000-0000-4000-8000-000000000000");
      return (await verstuur({ aan: wie, ...m, onderwerp: `[Proef] ${m.onderwerp}` })) ? json({ ok: true }) : mis("De proefmail is niet verstuurd. Staat RESEND_API_KEY goed?", 503);
    }
    const [jaar, maand] = nederlandseDatum();
    if (data.maand !== `${jaar}-${String(maand).padStart(2, "0")}`) return mis("Er is een nieuwe maand begonnen. Ververs de pagina.");
    return json({ ok: true, ...(await stuurThemamail(data.maand, wie)) });
  } catch {
    return mis(STORING, 503);
  }
}
