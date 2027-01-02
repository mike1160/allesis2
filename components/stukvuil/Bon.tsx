"use client";

import { useRef } from "react";
import { useGezien } from "./gebruik";

/** Kassabon die uit de gleuf rolt. */
export default function Bon({ kop, regels, totaal, voet }: { kop: string; regels: [string, string][]; totaal: [string, string]; voet: string }) {
  const ref = useRef<HTMLDivElement>(null), gezien = useGezien(ref);
  return (
    <div className="sv-bon-vak" ref={ref} data-aan={gezien || undefined}>
      <div className="sv-bon-gleuf" />
      <div className="sv-bon-knip">
        <div className="sv-bon">
          <p className="sv-bon-kop">{kop}</p>
          <dl>{regels.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
          <dl className="sv-bon-totaal"><div><dt>{totaal[0]}</dt><dd>{totaal[1]}</dd></div></dl>
          <p>{voet}</p>
          <div className="sv-streepjes" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
