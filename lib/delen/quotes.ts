import { teken, klopt } from "@/lib/delen/code";
import { zoekBijzonder } from "@/lib/delen/bijzonder";
import { zoekPii } from "@/lib/delen/pii";
import { WIJSHEID_DELEN } from "@/lib/delen/soorten";

export type Quote = { tekst: string; handtekening: string };
export const QUOTE_MAX = 160;

/**
 * Zinnen uit de eigen tekst die op een kaart mogen. Alles met een (mogelijke) naam, gegevens of een gevoelig onderwerp valt af.
 * De handtekening zorgt dat niemand met onze kaartmaker een andere tekst onder de naam Allesis kan zetten.
 */
export function quotesUit(tekst: string, max = 3): Quote[] {
  const koppen: string[] = WIJSHEID_DELEN.map((d) => d.kop);
  const regels = tekst.split("\n").filter((r) => r.trim() && !koppen.includes(r.trim()) && !/^(lieve|beste) ik/i.test(r.trim()));
  const zinnen = regels.flatMap((r) => r.match(/[^.!?]+[.!?]+(?=\s|$)|[^.!?]+$/g) ?? []).map((z) => z.trim());
  return zinnen
    .filter((z) => z.length >= 25 && z.length <= QUOTE_MAX && !zoekPii(z).length && !zoekBijzonder(z).length)
    .slice(0, max)
    .map((z) => ({ tekst: z, handtekening: teken("kaart", z) }));
}

export const quoteKlopt = (q: Quote) => q.tekst.length <= QUOTE_MAX && klopt("kaart", q.tekst, q.handtekening);
