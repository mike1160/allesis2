"use client";

import { useRef } from "react";
import { useVoortgang } from "./gebruik";
import Zak from "./Zak";
import { heel } from "@/lib/stukvuil/getal";
import type { Taal } from "@/lib/stukvuil/model";

export type Moment = { uur: string; gram: number; kop: string; tekst: string };

/** Een dag uit je leven: de zak groeit terwijl je scrolt. */
export default function Dag({ taal, momenten, titel }: { taal: Taal; momenten: Moment[]; titel: string }) {
  const ref = useRef<HTMLElement>(null), v = useVoortgang(ref);
  const i = Math.min(momenten.length - 1, Math.floor(v * momenten.length * 0.999));
  const tot = momenten.slice(0, i + 1).reduce((t, m) => t + m.gram, 0), alles = momenten.reduce((t, m) => t + m.gram, 0);
  return (
    <section className="sv-dag" ref={ref} style={{ height: `${momenten.length * 62 + 60}vh` }}>
      <div className="sv-dag-plak">
        <h2>{titel}</h2>
        <div className="sv-dag-zak">
          <Zak kleur="#FFD21E" rek={tot / alles} style={{ transform: `scale(${0.34 + 0.66 * Math.sqrt(tot / alles)})` }} />
          <p className="sv-dag-gram"><b>{heel(tot, taal)}</b> {taal === "nl" ? "gram" : "grams"}</p>
        </div>
        <ol>
          {momenten.map((m, k) => (
            <li key={m.uur} data-aan={k === i || undefined} data-oud={k < i || undefined}>
              <span className="sv-klok">{m.uur}</span><h3>{m.kop}</h3><p>{m.tekst}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
