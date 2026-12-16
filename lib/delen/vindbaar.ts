import { INDEX_DREMPEL } from "@/lib/delen/kwaliteit";
import { goed, leesDb } from "@/lib/delen/opslag";
import { padVan, type Soort } from "@/lib/delen/soorten";

type Rij = { id: string; slug: string; soort: Soort; titel: string; vraag_id: string | null; kwaliteit: number; gepubliceerd_op: string };
export type Vindbaar = { pad: string; titel: string; gewijzigd: string };

/** Zelfde regel als de robots-tag op de pagina zelf: goed genoeg, en een vraag pas met een goed antwoord. Antwoorden horen bij hun vraag. */
export function kiesVindbaar(rijen: Rij[]): Vindbaar[] {
  const antwoord = new Map<string, string>();
  for (const r of rijen) {
    if (!r.vraag_id || r.kwaliteit < INDEX_DREMPEL) continue;
    if ((antwoord.get(r.vraag_id) ?? "") < r.gepubliceerd_op) antwoord.set(r.vraag_id, r.gepubliceerd_op);
  }
  return rijen
    .filter((r) => (r.soort === "vraag" ? antwoord.has(r.id) : !r.vraag_id && r.kwaliteit >= INDEX_DREMPEL))
    .map((r) => ({ pad: padVan(r), titel: r.titel, gewijzigd: (antwoord.get(r.id) ?? r.gepubliceerd_op).slice(0, 10) }));
}

/** Alles in een thema wat in zoekmachines mag. Leest met de openbare sleutel, dus nooit iets uit de wachtrij. */
export async function vindbareBijdragen(thema: string): Promise<Vindbaar[]> {
  const rijen: Rij[] = [];
  for (let van = 0; van < 50_000; van += 1000) {
    const deel = goed(await leesDb().from("delen_bijdragen").select("id, slug, soort, titel, vraag_id, kwaliteit, gepubliceerd_op").eq("thema", thema).order("id").range(van, van + 999)) as Rij[];
    rijen.push(...deel);
    if (deel.length < 1000) break;
  }
  return kiesVindbaar(rijen);
}

const KOP = { headers: { "Content-Type": "application/xml; charset=utf-8" } };
export const xml = (binnen: string) => new Response(`<?xml version="1.0" encoding="UTF-8"?>\n${binnen}\n`, KOP);
