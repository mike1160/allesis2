"use client";

import { useState } from "react";
import { BAKKEN } from "@/lib/stukvuil/bakken";
import type { BakCode, Taal } from "@/lib/stukvuil/model";

export type Raadsel = { n: string; goed: BakCode; waarom: string };
const KEUZES: BakCode[] = ["r", "g", "p", "o", "l", "k"];
const T = {
  nl: { goed: "Goed.", fout: "Mis. Dit is", door: "Volgende", klaar: "Klaar", score: (g: number, n: number) => `${g} van de ${n} goed.`, oordeel: ["Je kliko vraagt om slachtofferhulp.", "Gemiddeld. Je buren zijn ook zo.", "Netjes. Jij hebt vast een mening over andermans bak.", "Alles goed. Ze zouden een straat naar je moeten noemen. Een doodlopende."], weer: "Nog een keer", voortgang: (i: number, n: number) => `${i} van ${n}` },
  en: { goed: "Right.", fout: "Wrong. This is", door: "Next", klaar: "Finish", score: (g: number, n: number) => `${g} out of ${n}.`, oordeel: ["Your bin is asking for counselling.", "Average. So are your neighbours.", "Tidy. You have views on other people's bins.", "All correct. They should name a street after you. A dead end."], weer: "Again", voortgang: (i: number, n: number) => `${i} of ${n}` },
};

export default function Bakspel({ taal, raadsels }: { taal: Taal; raadsels: Raadsel[] }) {
  const t = T[taal], [i, zetI] = useState(0), [keus, kies] = useState<BakCode | null>(null), [goed, zetGoed] = useState(0);
  const r = raadsels[i], n = raadsels.length;
  if (i >= n) {
    const o = goed === n ? 3 : goed >= n * 0.7 ? 2 : goed >= n * 0.4 ? 1 : 0;
    return <div className="sv-bakspel"><p className="sv-spel-vraag">{t.score(goed, n)}</p><p>{t.oordeel[o]}</p><button type="button" className="sv-knop" onClick={() => { zetI(0); zetGoed(0); kies(null); }}>{t.weer}</button></div>;
  }
  return (
    <div className="sv-bakspel">
      <p className="sv-klein">{t.voortgang(i + 1, n)}</p>
      <p className="sv-spel-vraag" key={i}>{r.n}</p>
      <div className="sv-bakken">
        {KEUZES.map((b) => (
          <button key={b} type="button" aria-disabled={keus !== null} data-uit={keus === null ? undefined : b === r.goed ? "goed" : b === keus ? "fout" : "rest"} onClick={() => { if (keus === null) { kies(b); if (b === r.goed) zetGoed(goed + 1); } }} style={{ "--k": BAKKEN[b].kleur } as React.CSSProperties}>
            <i /><span>{BAKKEN[b].naam[taal]}</span>
          </button>
        ))}
      </div>
      <div className="sv-spel-uitslag" aria-live="polite">
        {keus !== null && <><p><b>{keus === r.goed ? t.goed : `${t.fout} ${BAKKEN[r.goed].naam[taal].toLowerCase()}.`}</b> {r.waarom}</p><button type="button" className="sv-knop" onClick={() => { zetI(i + 1); kies(null); }}>{i + 1 === n ? t.klaar : t.door}</button></>}
      </div>
    </div>
  );
}
