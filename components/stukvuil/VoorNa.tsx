"use client";

import Link from "next/link";
import { useState } from "react";
import { kilo } from "@/lib/stukvuil/getal";
import { productPad } from "@/lib/stukvuil/paden";
import type { Taal } from "@/lib/stukvuil/model";
import Verhouding from "./Verhouding";

export type Geval = { slug: string; naam: string; ding: number; puin: number; maken: number; gebruiken: number; voor: string; tijdens: string; na: string };

const T = {
  nl: { voor: "Ervoor", tijdens: "Erbij", na: "Erna", rookM: "rook om het te maken", rookG: "rook door het te gebruiken", meer: "Bekijk de hele rekening", kies: "Kies een ding" },
  en: { voor: "Before", tijdens: "During", na: "After", rookM: "of smoke to make it", rookG: "of smoke from using it", meer: "See the full bill", kies: "Pick a thing" },
};

export default function VoorNa({ taal, gevallen }: { taal: Taal; gevallen: Geval[] }) {
  const [i, zet] = useState(0), g = gevallen[i], t = T[taal];
  return (
    <div className="sv-voorna">
      <div className="sv-knoppen" role="group" aria-label={t.kies}>
        {gevallen.map((x, k) => <button key={x.slug} type="button" aria-pressed={k === i} onClick={() => zet(k)}>{x.naam}</button>)}
      </div>
      <Verhouding key={g.slug} taal={taal} naam={g.naam} ding={g.ding} puin={g.puin * 1000} />
      <div className="sv-drie" aria-live="polite">
        <div><h3>{t.voor}</h3><p>{g.voor}</p><p className="sv-klein">{kilo(g.maken, taal)} {t.rookM}</p></div>
        <div><h3>{t.tijdens}</h3><p>{g.tijdens}</p>{g.gebruiken > 0 && <p className="sv-klein">{kilo(g.gebruiken, taal)} {t.rookG}</p>}</div>
        <div><h3>{t.na}</h3><p>{g.na}</p><p className="sv-klein"><Link href={productPad(g.slug, taal)}>{t.meer}</Link></p></div>
      </div>
    </div>
  );
}
