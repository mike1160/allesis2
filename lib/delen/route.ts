import { NextResponse } from "next/server";
import { z } from "zod";
import { delenAan } from "@/lib/delen/aan";

/** Antwoorden van Delen worden nergens in een cache bewaard. */
export const json = (data: unknown, status = 200) => NextResponse.json(data, { status, headers: { "Cache-Control": "no-store" } });
export const mis = (melding: string, status = 400, extra: object = {}) => json({ fout: melding, ...extra }, status);

export const STORING = "Er ging iets mis aan onze kant. Probeer het over een minuut opnieuw.";
export const TE_VAAK = "Dat ging wel erg snel achter elkaar. Probeer het over een uurtje opnieuw.";
export const ROBOT = "De controle of je een mens bent lukte niet. Vink hem nog eens aan en probeer het opnieuw.";

/** Leest en controleert de invoer. Geeft bij een fout een kant-en-klaar antwoord met een Nederlandse melding. */
export async function leesInvoer<S extends z.ZodType>(request: Request, schema: S, maxTekens = 30_000): Promise<{ data: z.output<S>; antwoord?: never } | { data?: never; antwoord: NextResponse }> {
  if (!delenAan()) return { antwoord: mis("Deze pagina staat nog niet aan.", 404) };
  // Alleen formulieren van onze eigen site.
  const herkomst = request.headers.get("origin");
  if (herkomst && URL.parse(herkomst)?.host !== request.headers.get("host")) return { antwoord: mis("Dit verzoek kwam niet van onze site.", 403) };
  let ruw: unknown;
  try {
    const tekst = await request.text();
    if (tekst.length > maxTekens) return { antwoord: mis("Dat is meer tekst dan we aankunnen. Maak het wat korter.", 413) };
    ruw = JSON.parse(tekst);
  } catch {
    return { antwoord: mis("We konden je invoer niet lezen. Ververs de pagina en probeer het opnieuw.") };
  }
  const r = schema.safeParse(ruw);
  if (r.success) return { data: r.data };
  const melding = r.error.issues[0]?.message ?? "";
  return { antwoord: mis(/^(Invalid|Too|Unrecognized|Expected)/.test(melding) ? "Niet alles is goed ingevuld. Kijk het nog eens na." : melding) };
}
