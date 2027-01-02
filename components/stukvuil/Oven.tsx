"use client";

import { useRef } from "react";
import { useVoortgang } from "./gebruik";
import Zak from "./Zak";

export type Stap = { kop: string; tekst: React.ReactNode };

/** Zak gaat de oven in, en er komen stroom, metaal en een weg uit. */
export default function Oven({ stappen, titel }: { stappen: Stap[]; titel: string }) {
  const ref = useRef<HTMLElement>(null), v = useVoortgang(ref), i = Math.min(stappen.length - 1, Math.floor(v * stappen.length * 0.999));
  const inval = Math.min(1, v * stappen.length);
  return (
    <section className="sv-oven" ref={ref} style={{ height: `${stappen.length * 80 + 50}vh` }}>
      <div className="sv-oven-plak" data-stap={i}>
        <h2>{titel}</h2>
        <div className="sv-oven-beeld" aria-hidden="true">
          <svg viewBox="0 0 600 420">
            <g className="sv-rook">{[0, 1, 2, 3].map((k) => <circle key={k} cx={432} cy={60} r={20} style={{ animationDelay: `${k * -1.1}s` }} />)}</g>
            <rect x="404" y="70" width="56" height="150" fill="#A9AFBA" /><rect x="404" y="92" width="56" height="16" fill="#E23D5B" /><rect x="404" y="128" width="56" height="16" fill="#E23D5B" />
            <path d="M120 140 h210 l24 50 h150 v170 H120 Z" fill="#2B2833" />
            <path d="M120 140 l-34 -34 h110 l24 34 Z" fill="#4A4653" />
            <rect x="170" y="212" width="190" height="116" rx="12" fill="#16141B" />
            <g className="sv-vlam">{[0, 1, 2, 3, 4].map((k) => <path key={k} style={{ animationDelay: `${k * -0.23}s` }} d={`M${188 + k * 32} 328 q-16 -44 6 -84 q4 26 18 34 q18 24 4 50 Z`} fill={k % 2 ? "#FFD21E" : "#FF6B1A"} />)}</g>
            <g className="sv-stroom"><path d="M504 240 h80" stroke="#FFD21E" strokeWidth="7" strokeDasharray="14 10" fill="none" /><path d="M556 168 l-26 42 h20 l-12 34 l34 -46 h-20 l16 -30 Z" fill="#FFD21E" /></g>
            <g className="sv-as">{Array.from({ length: 26 }, (_, k) => <rect key={k} x={392 + ((k * 29) % 96)} y={346 - Math.abs(((k * 17) % 30) - 8)} width="13" height="10" rx="2" transform={`rotate(${k * 31} ${398 + ((k * 29) % 96)} 342)`} fill={k % 7 === 0 ? "#FFD21E" : k % 4 === 0 ? "#A9AFBA" : "#8C8791"} />)}</g>
            <g className="sv-weg"><rect y="362" width="600" height="58" fill="#4A4653" /><path d="M10 391 H600" stroke="#fff" strokeWidth="5" strokeDasharray="34 24" /><g className="sv-auto"><path d="M0 378 q2 -16 20 -17 l12 -16 h40 l16 16 q20 1 22 17 Z" fill="#FF6B1A" /><circle cx="26" cy="379" r="10" fill="#16141B" /><circle cx="86" cy="379" r="10" fill="#16141B" /></g></g>
          </svg>
          <Zak kleur="#FFD21E" className="sv-oven-zak" style={{ transform: `translate(${inval * 60}%, ${inval * 190}%) scale(${1 - inval * 0.55}) rotate(${inval * 50}deg)`, opacity: inval > 0.85 ? 0 : 1 }} />
        </div>
        <ol>{stappen.map((s, k) => <li key={s.kop} data-aan={k === i || undefined}><h3>{s.kop}</h3><p>{s.tekst}</p></li>)}</ol>
      </div>
    </section>
  );
}
