import { z } from "zod";
import { teVaak } from "@/lib/delen/limiet";
import { tel } from "@/lib/delen/opslag";
import { json, leesInvoer } from "@/lib/delen/route";
import { MEET_ROUTES, STAPPEN } from "@/lib/delen/stappen";

const Schema = z.object({ route: z.enum(MEET_ROUTES), stap: z.enum(STAPPEN) });

/** Telt alleen +1 op een dagtotaal. Geen cookie, geen bezoekersnummer, geen volgorde van pagina's. */
export async function POST(request: Request) {
  const { data, antwoord } = await leesInvoer(request, Schema, 200);
  if (antwoord) return antwoord;
  if (!teVaak(request, "meting", 300)) await tel(data.route, data.stap);
  return json({ ok: true });
}
