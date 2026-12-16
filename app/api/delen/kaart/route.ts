import { z } from "zod";
import { maakKaart } from "@/lib/delen/kaart";
import { teVaak } from "@/lib/delen/limiet";
import { quoteKlopt } from "@/lib/delen/quotes";
import { leesInvoer, mis, TE_VAAK } from "@/lib/delen/route";

const Schema = z.object({ tekst: z.string().max(200), handtekening: z.string().max(80) });

/** Maakt een kaart van een zin die wij eerder ondertekenden. Via POST, zodat de zin niet in een adres of logboek komt. We bewaren niets. */
export async function POST(request: Request) {
  const { data, antwoord } = await leesInvoer(request, Schema, 2000);
  if (antwoord) return antwoord;
  if (teVaak(request, "kaart", 30)) return mis(TE_VAAK, 429);
  if (!quoteKlopt(data)) return mis("Van deze zin kunnen we geen kaart maken.");
  const kaart = maakKaart({ tekst: data.tekst, boven: "Dit leerde ik", vierkant: true });
  return new Response(await kaart.arrayBuffer(), { headers: { "Content-Type": "image/png", "Cache-Control": "no-store" } });
}
