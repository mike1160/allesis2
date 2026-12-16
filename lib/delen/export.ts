import { createHash, randomInt } from "node:crypto";
import { zoekBijzonder } from "@/lib/delen/bijzonder";
import { zoekPii } from "@/lib/delen/pii";
import type { Soort } from "@/lib/delen/soorten";
import { magInExport } from "@/lib/delen/toestemming";

export type Kandidaat = { id: string; soort: Soort; thema: string; titel: string; tekst: string; status: string; ai_licentie: boolean; herkomst: string };
export type Uitgesloten = { id: string; titel: string; reden: string };

/**
 * Laatste controle vóór levering. De database levert al alleen goedgekeurde teksten met toestemming; hier gebeurt dat nog eens,
 * plus een tweede scan. Die is strenger dan bij het insturen: ook een mogelijke naam of een gevoelig onderwerp valt af.
 */
export function kiesVoorExport(rijen: Kandidaat[]): { mee: Kandidaat[]; uitgesloten: Uitgesloten[] } {
  const mee: Kandidaat[] = [], uitgesloten: Uitgesloten[] = [];
  for (const r of rijen) {
    const alles = `${r.titel}\n${r.tekst}`;
    const pii = zoekPii(alles), bijzonder = zoekBijzonder(alles);
    const reden = !magInExport(r) ? "geen toestemming of niet goedgekeurd" : pii.length ? `mogelijk herkenbaar: ${[...new Set(pii.map((p) => p.soort))].join(", ")}` : bijzonder.length ? `gevoelig onderwerp: ${bijzonder.join(", ")}` : null;
    if (reden) uitgesloten.push({ id: r.id, titel: r.titel, reden }); else mee.push(r);
  }
  return { mee, uitgesloten };
}

/** Willekeurige volgorde, zodat de plek in het bestand niets zegt over het moment van insturen. */
export function schud<T>(lijst: T[]): T[] {
  const uit = [...lijst];
  for (let i = uit.length - 1; i > 0; i--) { const j = randomInt(i + 1); [uit[i], uit[j]] = [uit[j], uit[i]]; }
  return uit;
}

/** JSON Lines met precies vijf velden. Geen id, datum, code, teller of herkomst. nr is alleen bedoeld om later een regel te kunnen intrekken. */
export function maakBestand(rijen: Kandidaat[]): { bestand: string; sha256: string } {
  const bestand = rijen.map((r, i) => JSON.stringify({ nr: i + 1, soort: r.soort, thema: r.thema, titel: r.titel, tekst: r.tekst })).join("\n") + "\n";
  return { bestand, sha256: createHash("sha256").update(bestand).digest("hex") };
}
