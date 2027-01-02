"use client";

import { useEffect, useRef, useState } from "react";
import { useVoortgang } from "./gebruik";

export type Halte = { kop: string; tekst: React.ReactNode };
// Zes haltes op één lange tekening; x-plek van elke halte.
const PAD = "M210 205 V330 Q210 400 280 400 H760 C840 400 820 470 900 470 H1180 C1290 470 1260 330 1370 330 H1560 C1660 330 1640 450 1740 450 H2020 C2120 450 2090 300 2190 300 H2420 C2520 300 2500 420 2600 420 H2790";
const HALTES = [0, 0.2, 0.4, 0.59, 0.79, 1];

/** De reis van je grote boodschap, van pot tot oven. */
export default function Reis({ haltes, titel }: { haltes: Halte[]; titel: string }) {
  const ref = useRef<HTMLElement>(null), pad = useRef<SVGPathElement>(null), v = useVoortgang(ref);
  const [p, zetP] = useState({ x: 210, y: 205, h: 0 });
  const n = haltes.length, ruw = v * (n - 1), i = Math.min(n - 1, Math.round(ruw));
  // Bij elke halte even blijven hangen.
  const vak = Math.min(n - 2, Math.floor(ruw)), f = ruw - vak, zacht = f < 0.25 ? 0 : f > 0.75 ? 1 : (1 - Math.cos(((f - 0.25) / 0.5) * Math.PI)) / 2;
  const deel = HALTES[vak] + (HALTES[vak + 1] - HALTES[vak]) * zacht;
  useEffect(() => {
    const el = pad.current;
    if (!el) return;
    const l = el.getTotalLength(), a = el.getPointAtLength(deel * l), b = el.getPointAtLength(Math.min(l, deel * l + 4));
    const id = requestAnimationFrame(() => zetP({ x: a.x, y: a.y, h: (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI }));
    return () => cancelAnimationFrame(id);
  }, [deel]);
  const cam = p.x - 300;
  return (
    <section className="sv-reis" ref={ref} style={{ height: `${n * 85 + 40}vh` }}>
      <div className="sv-reis-plak">
        <h2>{titel}</h2>
        <svg viewBox={`${cam} 90 600 440`} preserveAspectRatio="xMidYMid meet" aria-hidden="true">
          <rect x="-3000" y="270" width="9000" height="2500" fill="#5B3A21" /><rect x="-3000" y="270" width="9000" height="10" fill="#8A5A34" />
          <path d={PAD} fill="none" stroke="#16141B" strokeWidth="92" strokeLinecap="round" /><path d={PAD} fill="none" stroke="#F3F4F7" strokeWidth="78" strokeLinecap="round" /><path d={PAD} fill="none" stroke="#5FB9D6" strokeWidth="78" strokeLinecap="round" opacity=".55" />
          <path ref={pad} d={PAD} fill="none" stroke="none" />
          {/* wc */}
          <g stroke="#16141B" strokeWidth="5" strokeLinejoin="round"><rect x="250" y="106" width="62" height="88" rx="8" fill="#fff" /><path d="M150 178 h112 q0 62 -36 70 v26 h-36 v-26 q-40 -8 -40 -70 Z" fill="#fff" /><rect x="140" y="166" width="126" height="16" rx="8" fill="#FF8FB3" /></g>
          {/* doekjes en vet */}
          <g stroke="#16141B" strokeWidth="4" strokeLinejoin="round"><path d="M600 372 q40 -26 78 0 q34 4 22 34 q-50 26 -96 6 q-26 -16 -4 -40 Z" fill="#FFE58A" /><path d="M560 418 q20 -22 46 -8 l10 24 q-32 14 -56 2 Z" fill="#fff" /><path d="M690 420 q22 -16 44 0 l-4 16 q-24 8 -40 0 Z" fill="#fff" /></g>
          {/* zuivering */}
          <g stroke="#16141B" strokeWidth="5"><path d="M1060 420 V240 M1090 420 V240 M1120 420 V240" /><path d="M1210 180 h230 l-26 90 h-178 Z" fill="#A9AFBA" /><path d="M1222 200 h206 l-4 18 h-198 Z" fill="#5FB9D6" /><path d="M1326 150 v66 M1260 158 h132" strokeWidth="8" /></g>
          {/* vergister */}
          <g stroke="#16141B" strokeWidth="5"><path d="M1740 270 v-60 q0 -90 90 -90 q90 0 90 90 v60 Z" fill="#FF6B1A" /><path d="M1920 190 h70 v80" fill="none" strokeWidth="10" /></g>
          <g className="sv-bel">{[0, 1, 2, 3, 4].map((k) => <circle key={k} cx={1776 + k * 27} cy={258} r={6 + (k % 3) * 3} fill="#FFD21E" style={{ animationDelay: `${k * -0.7}s` }} />)}</g>
          {/* fosfaat */}
          <g stroke="#16141B" strokeWidth="4">{Array.from({ length: 13 }, (_, k) => <path key={k} d={`M${2210 + ((k * 43) % 190)} ${262 - ((k * 19) % 46)} l11 -13 l11 13 l-11 13 Z`} fill="#fff" />)}</g>
          {/* slibverbranding */}
          <g stroke="#16141B" strokeWidth="5" strokeLinejoin="round"><path d="M2660 270 V150 h60 v-46 h40 v46 h130 v120 Z" fill="#4A4653" /><rect x="2700" y="196" width="120" height="62" rx="8" fill="#16141B" /></g>
          <g className="sv-vlam">{[0, 1, 2].map((k) => <path key={k} style={{ animationDelay: `${k * -0.3}s` }} d={`M${2716 + k * 32} 258 q-14 -26 4 -52 q4 18 16 22 q14 14 2 30 Z`} fill={k % 2 ? "#FFD21E" : "#FF6B1A"} />)}</g>
          {/* de hoofdpersoon */}
          <g transform={`translate(${p.x} ${p.y}) rotate(${p.h * 0.5})`} stroke="#16141B" strokeWidth="4" strokeLinejoin="round">
            <path d="M-34 24 q-14 -20 8 -26 q-8 -20 14 -22 q-2 -16 18 -20 q-2 12 8 18 q16 6 8 22 q20 6 12 28 q-34 12 -68 0 Z" fill="#8A5A34" />
            <circle cx="-8" cy="2" r="7" fill="#fff" /><circle cx="12" cy="2" r="7" fill="#fff" /><circle cx="-6" cy="3" r="2.5" fill="#16141B" /><circle cx="14" cy="3" r="2.5" fill="#16141B" />
            <path d={i === 1 ? "M-6 18 q8 -7 16 0" : "M-6 15 q8 8 16 0"} fill="none" />
          </g>
        </svg>
        <ol>{haltes.map((h, k) => <li key={h.kop} data-aan={k === i || undefined}><h3>{h.kop}</h3><p>{h.tekst}</p></li>)}</ol>
      </div>
    </section>
  );
}
