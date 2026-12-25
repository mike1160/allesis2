"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { Check, Pause, Play } from "lucide-react";
import { weinigBeweging } from "./gebruik";
import { TONEEL, type ToneelTaal } from "@/lib/toneel-teksten";

/* `van` tot de volgende dienst; de laatste loopt door tot na middernacht. Lonen zijn voorbeelden. */
const DIENSTEN = [
  { van: 1, foto: "deeg", loon: "€ 20,30", plek: "50% 40%" },
  { van: 5, foto: "kas", loon: "€ 16,80", plek: "50% 50%" },
  { van: 9, foto: "magazijn", loon: "€ 17,40", plek: "36% 50%" },
  { van: 13, foto: "techniek", loon: "€ 21,50", plek: "82% 50%" },
  { van: 17, foto: "heftruck", loon: "€ 19,10", plek: "22% 50%" },
  { van: 21, foto: "truck", loon: "€ 19,80", plek: "45% 50%" },
];
const bij = (u: number) => { for (let i = DIENSTEN.length - 1; i >= 0; i--) if (u >= DIENSTEN[i].van) return i; return DIENSTEN.length - 1; };
const klok = (u: number) => `${String(Math.floor(u)).padStart(2, "0")}:${u % 1 ? "30" : "00"}`;
/** Hoogte op de boog, 0 is boven en 1 is onder. */
const boog = (t: number) => (2 * t - 1) ** 2;
const licht = (u: number) => (u < 5 || u >= 21 ? "#8c98d6" : u < 8 ? "#ffd3a6" : u >= 17 ? "#ffc79a" : "#ffffff");

/** De dag trekt voorbij. Bij elke nieuwe dienst groeit vanuit de zon het licht over de volgende werkplek. */
export default function DienstSchuif({ taal = "nl" }: { taal?: ToneelTaal }) {
  const s = TONEEL[taal].scene;
  const [uur, setUur] = useState(6);
  const [beeld, setBeeld] = useState({ nu: 1, vorig: 1, x: 0, y: 0 });
  const [loopt, setLoopt] = useState(false);
  const [gepakt, setGepakt] = useState<number | null>(null);
  const hoofd = useRef<HTMLDivElement>(null);
  const baan = useRef<HTMLDivElement>(null);
  const stand = useRef(6);

  const ga = useCallback((u: number) => {
    const oud = bij(stand.current), nu = bij(u);
    stand.current = u;
    setUur(u);
    if (oud === nu || !hoofd.current || !baan.current) return;
    const h = hoofd.current.getBoundingClientRect(), b = baan.current.getBoundingClientRect(), t = u / 23.5;
    setGepakt(null);
    setBeeld({ nu, vorig: oud, x: b.left - h.left + t * b.width, y: b.top - h.top + boog(t) * b.height });
  }, []);

  useEffect(() => {
    if (weinigBeweging()) return;
    const id = setTimeout(() => setLoopt(true), 1200);
    return () => clearTimeout(id);
  }, []);
  useEffect(() => {
    if (!loopt) return;
    const id = setInterval(() => {
      const r = hoofd.current?.getBoundingClientRect();
      if (document.hidden || !r || r.bottom < 0 || r.top > innerHeight) return;
      ga((stand.current + 0.5) % 24);
    }, 420);
    return () => clearInterval(id);
  }, [loopt, ga]);

  const nr = beeld.nu, d = DIENSTEN[nr], t = uur / 23.5, nacht = uur < 5 || uur >= 21, klaar = gepakt === nr;
  return (
    <div ref={hoofd} className="absolute inset-0 isolate overflow-hidden bg-[#0b1220]">
      {DIENSTEN.map((x, i) => (
        <div
          key={x.foto}
          className={`absolute inset-0 ${i === nr ? "z-[2] toneel-licht" : i === beeld.vorig ? "z-[1]" : "z-0"}`}
          style={i === nr ? ({ "--x": `${beeld.x}px`, "--y": `${beeld.y}px` } as React.CSSProperties) : undefined}
        >
          {/* de foto laat ruimte vrij voor de tekst: boven op een telefoon, links op een groot scherm */}
          <div className="absolute inset-0 bg-[#0b1220]" />
          <div className="absolute inset-x-0 bottom-0 top-[110px] md:left-[24%] md:top-0">
            <Image src={`/branches/${x.foto}.webp`} alt={i === nr ? s.diensten[i][2] : ""} fill sizes="(min-width:768px) 76vw, 170vw" className="object-cover" style={{ objectPosition: x.plek }} />
            <div className="absolute -inset-px bg-gradient-to-b from-[#0b1220] via-[#0b1220]/45 via-25% to-transparent to-45% md:bg-gradient-to-r md:via-[#0b1220]/40 md:via-20%" />
          </div>
        </div>
      ))}
      <div aria-hidden className="absolute inset-0 z-[3] mix-blend-multiply transition-colors duration-1000" style={{ backgroundColor: licht(uur) }} />
      <div aria-hidden className="absolute inset-x-0 bottom-0 z-[4] h-1/3 bg-gradient-to-t from-[#0b1220]/90 to-transparent" />

      <div className="absolute inset-x-0 top-0 z-[6] mx-auto max-w-6xl px-6 pt-5 text-white md:px-10 md:pt-10">
        <p className="font-sora text-[clamp(3.4rem,9vw,7.5rem)] font-extrabold leading-none tracking-tight tabular-nums">{klok(uur)}</p>
        <div key={nr} className="proef-in">
          <p className="font-sora mt-2 text-[clamp(1.5rem,3.2vw,2.4rem)] font-extrabold leading-tight">{s.diensten[nr][0]}</p>
          <p className="font-lato mt-1 text-lg text-white/90">{s.diensten[nr][1]}. <strong className="whitespace-nowrap">{d.loon} {s.perUur}</strong></p>
        </div>
        <button
          type="button"
          onClick={() => { setLoopt(false); setGepakt(klaar ? null : nr); }}
          aria-pressed={klaar}
          className={`font-lato mt-4 inline-flex min-h-[48px] items-center gap-2 rounded-xl px-6 text-lg font-bold transition ${klaar ? "toneel-stempel bg-white text-[#0b1220]" : "bg-actie text-[#0b1220] hover:bg-actie-donker"}`}
        >
          {klaar ? <><Check className="h-5 w-5" strokeWidth={3} aria-hidden /> {s.geregeld}</> : s.pak}
        </button>
      </div>

      <button type="button" onClick={() => setLoopt((x) => !x)} aria-label={loopt ? s.stil : s.loop} className="absolute right-4 top-4 z-[7] flex h-11 w-11 items-center justify-center rounded-full bg-[#0b1220]/70 text-white transition hover:bg-[#0b1220]">
        {loopt ? <Pause className="h-5 w-5" aria-hidden /> : <Play className="h-5 w-5" aria-hidden />}
      </button>

      <div className="absolute inset-x-0 bottom-0 z-[5] px-9 pb-9 md:px-16 md:pb-12">
        <div ref={baan} className="relative mx-auto h-[72px] max-w-5xl md:h-[110px]">
          <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible">
            <path d="M0 100Q50 -100 100 100" fill="none" stroke="#fff" strokeOpacity=".6" strokeDasharray="3 6" vectorEffect="non-scaling-stroke" strokeWidth="2" />
          </svg>
          <span
            aria-hidden
            className={`absolute h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full ${uur > 0 && loopt ? "transition-[left,top] duration-[420ms] ease-linear" : ""}`}
            style={{ left: `${t * 100}%`, top: `${boog(t) * 100}%`, background: nacht ? "radial-gradient(circle at 38% 36%,#fff,#c9d3f5 70%)" : "radial-gradient(circle,#fff3c4,#ffc02e 65%)", boxShadow: nacht ? "0 0 50px 12px rgba(190,205,255,.55)" : "0 0 90px 40px rgba(255,190,70,.6)" }}
          />
          <input
            type="range" min={0} max={23.5} step={0.5} value={uur}
            aria-label={s.tijd} aria-valuetext={`${klok(uur)}, ${s.diensten[nr][0]}`}
            onPointerDown={() => setLoopt(false)}
            onChange={(e) => { setLoopt(false); ga(+e.target.value); }}
            className="toneel-schuif absolute -inset-x-6 -inset-y-6 w-[calc(100%+3rem)] cursor-grab active:cursor-grabbing"
          />
        </div>
      </div>
    </div>
  );
}
