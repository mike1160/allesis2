import { z } from "zod";
import { codeHash } from "@/lib/delen/code";
import { teVaak } from "@/lib/delen/limiet";
import { beheerDb, goed } from "@/lib/delen/opslag";
import { json, leesInvoer, mis, STORING, TE_VAAK } from "@/lib/delen/route";
import { verversDelen } from "@/lib/delen/ververs";

const Schema = z.object({
  code: z.string({ error: "Vul je intrekcode in." }).max(60),
  actie: z.enum(["bekijk", "intrekken", "ai_uit", "openbaar_uit"]).default("bekijk"),
  id: z.uuid().nullable().default(null),
});

const ONBEKEND = "We vinden niets bij deze code. Kijk of alle 16 tekens kloppen. Is alles al ingetrokken, dan is er niets meer te zien.";

/** Eigen bijdragen bekijken of intrekken met de intrekcode. De code gaat via POST, nooit in een adres. */
export async function POST(request: Request) {
  const { data, antwoord } = await leesInvoer(request, Schema, 2000);
  if (antwoord) return antwoord;
  if (teVaak(request, "code", 40)) return mis(TE_VAAK, 429);
  const hash = codeHash(data.code);
  if (!hash) return mis("Een intrekcode heeft 16 letters en cijfers, zoals ABCD-EFGH-JKMN-PQRS.");
  try {
    const db = beheerDb();
    let geraakt = 0;
    if (data.actie !== "bekijk") {
      geraakt = goed<unknown[]>(await db.rpc("delen_wijzig_eigen", { p_code_hash: hash, p_id: data.id, p_actie: data.actie })).length;
      if (geraakt) verversDelen();
    }
    const rijen = goed<Record<string, unknown>[]>(
      await db.from("delen_bijdragen")
        .select("id, slug, soort, thema, titel, tekst, status, reden, openbaar, ai_licentie, aantal_hielp, aantal_herken, aantal_dank, ontvangen_op")
        .eq("code_hash", hash).neq("status", "ingetrokken").order("ontvangen_op", { ascending: false }),
    );
    if (!rijen.length && !geraakt) return mis(ONBEKEND, 404);
    const ids = rijen.map((r) => r.id as string);
    const geleverd = new Set(ids.length ? goed<{ bijdrage_id: string }[]>(await db.from("delen_export_regels").select("bijdrage_id").in("bijdrage_id", ids)).map((r) => r.bijdrage_id) : []);
    return json({ bijdragen: rijen.map((r) => ({ ...r, geleverd: geleverd.has(r.id as string) })), geraakt });
  } catch {
    return mis(STORING, 503);
  }
}
