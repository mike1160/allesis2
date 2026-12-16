import { nieuweCode } from "@/lib/delen/code";
import { controleerVooraf, InzendingSchema } from "@/lib/delen/inzenden";
import { kwaliteit } from "@/lib/delen/kwaliteit";
import { maakSlug, titelUit } from "@/lib/delen/soorten";

export const IMPORT_MAX = 250;

/** Leest CSV met komma of puntkomma, ook met regels en aanhalingstekens binnen een veld. */
export function leesCsv(invoer: string): Record<string, string>[] {
  const s = invoer.replace(/^﻿/, "").replace(/\r\n?/g, "\n");
  const eerste = s.slice(0, s.indexOf("\n") >>> 0);
  const scheider = (eerste.match(/;/g)?.length ?? 0) >= (eerste.match(/,/g)?.length ?? 0) ? ";" : ",";
  const rijen: string[][] = [[]];
  let veld = "", binnen = false;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (binnen) {
      if (c === '"' && s[i + 1] === '"') { veld += '"'; i++; } else if (c === '"') binnen = false; else veld += c;
    } else if (c === '"' && !veld.trim()) { binnen = true; veld = ""; }
    else if (c === scheider || c === "\n") { rijen.at(-1)!.push(veld); veld = ""; if (c === "\n") rijen.push([]); }
    else veld += c;
  }
  rijen.at(-1)!.push(veld);
  const [kop = [], ...rest] = rijen.filter((r) => r.some((v) => v.trim()));
  const namen = kop.map((k) => k.trim().toLowerCase());
  return rest.map((r) => Object.fromEntries(namen.map((n, i) => [n, (r[i] ?? "").trim()])));
}

export type ImportFout = { regel: number; fout: string };

/** Zelfde regels als voor bezoekers. Alles komt in de wachtrij, met het label "Van het Allesis-team". */
export function leesTeamImport(invoer: string): { rijen: Record<string, unknown>[]; fouten: ImportFout[] } {
  const rijen: Record<string, unknown>[] = [], fouten: ImportFout[] = [];
  const ruw = leesCsv(invoer);
  if (!ruw.length) return { rijen, fouten: [{ regel: 1, fout: "Er staan geen teksten in. De eerste regel bevat de kolomnamen: soort;thema;titel;tekst;ai_licentie." }] };
  if (ruw.length > IMPORT_MAX) return { rijen, fouten: [{ regel: 1, fout: `Doe er hooguit ${IMPORT_MAX} per keer.` }] };
  ruw.forEach((r, i) => {
    const regel = i + 1;
    const ai = /^(ja|1|true)$/i.test(r.ai_licentie ?? "");
    const p = InzendingSchema.safeParse({ soort: r.soort?.toLowerCase(), thema: r.thema?.toLowerCase(), titel: r.titel, tekst: r.tekst ?? "", openbaar: true, aiLicentie: ai });
    if (!p.success) { fouten.push({ regel, fout: p.error.issues[0].message }); return; }
    if (p.data.soort === "antwoord") { fouten.push({ regel, fout: "Antwoorden kun je niet importeren. Plaats die via de vraag zelf." }); return; }
    const fout = controleerVooraf(p.data);
    if (fout) { fouten.push({ regel, fout: fout.melding }); return; }
    const titel = p.data.titel || titelUit(p.data.tekst);
    rijen.push({
      slug: maakSlug(titel, nieuweCode().slice(0, 4).toLowerCase() + nieuweCode().slice(0, 2).toLowerCase()), soort: p.data.soort, thema: p.data.thema, titel, tekst: p.data.tekst,
      openbaar: true, ai_licentie: ai, kwaliteit: kwaliteit(`${titel}\n${p.data.tekst}`, "niet_gecontroleerd"), moderatie: "niet_gecontroleerd", signalen: [],
      voorwaarden_versie: "team", openbaar_versie: "team", ai_licentie_versie: "team",
    });
  });
  return { rijen, fouten };
}
