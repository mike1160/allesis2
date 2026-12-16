import { z } from "zod";
import { teVaak } from "@/lib/delen/limiet";
import { beheerDb, goed } from "@/lib/delen/opslag";
import { json, leesInvoer, mis, STORING, TE_VAAK } from "@/lib/delen/route";

const Schema = z.object({ id: z.uuid("Ververs de pagina en probeer het opnieuw."), soort: z.enum(["hielp", "herken", "dank"]) });

/** Eén tik erbij. We bewaren niet wie er tikte; of je al getikt hebt, onthoudt alleen je eigen browser. */
export async function POST(request: Request) {
  const { data, antwoord } = await leesInvoer(request, Schema, 500);
  if (antwoord) return antwoord;
  if (teVaak(request, "reageer", 60)) return mis(TE_VAAK, 429);
  try {
    const aantal = goed<number>(await beheerDb().rpc("delen_reageer", { p_id: data.id, p_soort: data.soort }));
    return aantal ? json({ ok: true, aantal }) : mis("Deze bijdrage staat niet meer online.", 404);
  } catch {
    return mis(STORING, 503);
  }
}
