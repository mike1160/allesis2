"use client";

import { useState } from "react";
import { rond } from "@/lib/stukvuil/getal";
import type { Taal } from "@/lib/stukvuil/model";

export type Deel = { id: string; naam: string; stuks: number; procent: number; kleur: string; uit: string | null };
const T = {
  nl: { over: "blijft er in de bak", eruit: "Eruit vissen", terug: "Terugstoppen", alles: "Vis alles eruit wat eruit kan", opnieuw: "Gooi alles terug", start: "Tik op een soort en kijk wat er overblijft.", label: "Honderd stukjes afval uit een gemiddelde grijze bak" },
  en: { over: "stays in the bin", eruit: "Fish it out", terug: "Put it back", alles: "Fish out everything you can", opnieuw: "Throw it all back", start: "Tap a type and see what is left.", label: "A hundred pieces of rubbish from an average grey bin" },
};

/** Honderd stukjes uit de grijze bak. Vis eruit wat er niet in hoefde. */
export default function Rontgen({ taal, delen, kilo }: { taal: Taal; delen: Deel[]; kilo: number }) {
  const t = T[taal], [weg, zet] = useState<string[]>([]), [laatste, zetLaatste] = useState<Deel | null>(null);
  const over = (kilo * delen.filter((d) => !weg.includes(d.id)).reduce((s, d) => s + d.procent, 0)) / delen.reduce((s, d) => s + d.procent, 0);
  const kan = delen.filter((d) => d.uit), alles = kan.every((d) => weg.includes(d.id));
  const wissel = (d: Deel) => { const uit = weg.includes(d.id); zet(uit ? weg.filter((x) => x !== d.id) : [...weg, d.id]); zetLaatste(uit ? null : d); };
  const stukken = delen.flatMap((d) => Array.from({ length: d.stuks }, (_, k) => ({ d, k }))).map((s, i, a) => ({ ...s, n: (i * 37) % a.length })).sort((a, b) => a.n - b.n);
  return (
    <div className="sv-rontgen">
      <div className="sv-bak">
        <div className="sv-bak-deksel" />
        <div className="sv-bak-lijf" role="img" aria-label={t.label}>
          {stukken.map(({ d, k, n }) => <i key={d.id + k} data-weg={weg.includes(d.id) || undefined} style={{ background: d.kleur, "--n": n, "--d": `${(n % 11) * 28}ms`, "--h": `${((n * 47) % 50) - 25}deg` } as React.CSSProperties} />)}
        </div>
        <p className="sv-bak-kg"><b>{rond(over, taal, 3)} kg</b> {t.over}</p>
      </div>
      <div className="sv-rontgen-rechts">
        <ul>
          {delen.map((d) => (
            <li key={d.id}>
              <i style={{ background: d.kleur }} /><span>{d.naam}</span><b>{rond(d.procent, taal)}%</b>
              {d.uit ? <button type="button" aria-pressed={weg.includes(d.id)} onClick={() => wissel(d)} aria-label={`${weg.includes(d.id) ? t.terug : t.eruit}: ${d.naam}`}>{weg.includes(d.id) ? t.terug : t.eruit}</button> : <span />}
            </li>
          ))}
        </ul>
        <p className="sv-rontgen-zin" aria-live="polite">{laatste?.uit ?? t.start}</p>
        <button type="button" className="sv-knop" onClick={() => { zet(alles ? [] : kan.map((d) => d.id)); zetLaatste(null); }}>{alles ? t.opnieuw : t.alles}</button>
      </div>
    </div>
  );
}
