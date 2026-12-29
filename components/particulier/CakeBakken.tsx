"use client";

import { useEffect, useState } from "react";
import { RECEPTEN, RECEPT_TALEN, reken, type ReceptTaal } from "@/lib/cake-recept";
import { KomScene, MAX_PLAKKEN, OvenScene, SnijScene } from "@/components/particulier/BakScenes";

const INGREDIENTEN = [
  { e: "🧈", n: "boter" }, { e: "🍚", n: "suiker" }, { e: "🥚", n: "eieren" },
  { e: "🍌", n: "banaan" }, { e: "🌾", n: "bloem" }, { e: "🍫", n: "chocola" },
];
const KNOP = "font-lato min-h-[52px] rounded-full bg-gradient-to-b from-[#ffc85e] to-[#f2921d] shadow-lg shadow-orange-900/20 px-8 font-bold text-[#1a0f0a] transition hover:brightness-110 active:scale-95";

/** Het spel: vullen, roeren, bakken, aansnijden. */
export function BakZelf() {
  const [erin, setErin] = useState<string[]>([]);
  const [roer, setRoer] = useState(0);
  const [oven, setOven] = useState(0);
  const [aan, setAan] = useState(false);
  const [plakken, setPlakken] = useState(0);
  const [snijdt, setSnijdt] = useState(false);
  const stap = erin.length < INGREDIENTEN.length ? 0 : roer < 8 ? 1 : oven < 100 ? 2 : 3;

  useEffect(() => {
    if (!aan || oven >= 100) return;
    const t = setTimeout(() => setOven((o) => Math.min(100, o + 2)), 120);
    return () => clearTimeout(t);
  }, [aan, oven]);

  useEffect(() => {
    if (!snijdt) return;
    const rustig = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = setTimeout(() => { setSnijdt(false); setPlakken((p) => p + 1); }, rustig ? 50 : 1400);
    return () => clearTimeout(t);
  }, [snijdt]);

  const snij = () => {
    if (snijdt || plakken >= MAX_PLAKKEN) return;
    document.getElementById("bk-snij")?.scrollIntoView({ block: "center", behavior: "smooth" });
    setSnijdt(true);
  };
  const opnieuw = () => { setErin([]); setRoer(0); setOven(0); setAan(false); setPlakken(0); setSnijdt(false); };
  const kop = ["1. Alles in de kom", "2. Roeren maar", "3. In de oven", "4. Snijd hem aan"][stap];

  return (
    <section id="bak" className="scroll-mt-40 bg-[#fff6e9] px-6 py-20 text-[#1a0f0a]">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="font-sora text-4xl font-bold" aria-live="polite">{kop}</h2>
        <ol className="mx-auto mt-6 flex max-w-xs gap-2" aria-hidden>
          {[0, 1, 2, 3].map((i) => <li key={i} className={`h-2 flex-1 rounded-full ${i <= stap ? "bg-[#d9721a]" : "bg-[#1a0f0a]/15"}`} />)}
        </ol>

        {stap < 2 && <KomScene erin={erin} roer={roer} />}

        {stap === 0 && (
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {INGREDIENTEN.map((i) => (
              <button key={i.n} type="button" disabled={erin.includes(i.n)} onClick={() => setErin((x) => [...x, i.n])} className="font-lato flex h-20 w-20 flex-col items-center justify-center rounded-2xl bg-gradient-to-b from-white to-[#ffe9c2] text-sm font-bold shadow-md transition hover:-translate-y-1 disabled:opacity-30">
                <span className="text-3xl" aria-hidden>{i.e}</span>{i.n}
              </button>
            ))}
          </div>
        )}

        {stap === 1 && <button type="button" className={`${KNOP} mt-8`} onClick={() => setRoer((r) => r + 1)}>Roer! ({roer}/8)</button>}

        {stap >= 2 && stap < 3 && (
          <div className="mt-10">
            <OvenScene oven={oven} aan={aan} />
            <p className="font-sora mt-4 text-2xl font-bold text-[#a85410]" role="timer">{Math.round(35 - oven * 0.35)} min</p>
            {!aan && <button type="button" className={`${KNOP} mt-8`} onClick={() => setAan(true)}>Oven aan</button>}
          </div>
        )}

        {stap === 3 && (
          <div className="mt-10">
            <p className="font-lato text-lg" aria-live="polite">{plakken === 0 ? "Ting! Pak het mes en snijd een plak." : plakken < MAX_PLAKKEN ? "Mmm, kijk dat kruim. Nog een plak?" : "Drie plakken. Smakelijk eten!"}</p>
            <SnijScene plakken={plakken} snijdt={snijdt} onSnij={snij} />
            {plakken < MAX_PLAKKEN && <div><button type="button" className={`${KNOP} mt-4`} onClick={snij} disabled={snijdt}>🔪 Snijd een plak</button></div>}
            <div><button type="button" className={`${KNOP} mt-6`} onClick={opnieuw}>Nog een cake</button></div>
          </div>
        )}
      </div>
    </section>
  );
}

const RIJP = [
  { naam: "Geel", kleur: "#f7d038", tekst: "Nog niet rijp genoeg voor dit recept. Wacht een paar dagen." },
  { naam: "Spikkels", kleur: "#e3b02f", tekst: "Bijna. Nog een dag of twee." },
  { naam: "Bruin", kleur: "#9a6423", tekst: "Precies goed: dit recept vraagt heel rijpe bananen." },
  { naam: "Bijna zwart", kleur: "#4a2c12", tekst: "Heel rijp. Ruiken en proeven ze nog fris, dan kunnen ze erin." },
];

export function BananenRecept() {
  return (
    <>
      <Bananenklok />
      <Recept />
    </>
  );
}

/** Zijn uw bananen rijp genoeg? */
function Bananenklok() {
  const [i, setI] = useState(2);
  const r = RIJP[i];
  return (
    <section className="px-6 py-20 text-center transition-colors duration-500" style={{ background: `color-mix(in srgb, ${r.kleur} 28%, #1a0f0a)` }}>
      <h2 className="font-sora text-4xl font-bold">De bananenmeter</h2>
      <p className="font-lato mt-3 text-[#fff6e9]/80">Hoe zien uw bananen eruit?</p>
      <svg viewBox="0 0 200 110" className="mx-auto mt-8 w-72" aria-hidden>
        <path d="M18 30 C40 100 130 118 188 48 C190 40 180 36 176 42 C128 82 70 78 34 22 C30 14 14 20 18 30Z" fill={r.kleur} stroke="#2a1a0c" strokeWidth="3" className="transition-all duration-500" />
        {i > 0 && [[60, 70], [95, 82], [125, 78], [80, 66], [150, 66], [110, 72]].slice(0, i * 2).map(([x, y]) => <circle key={x} cx={x} cy={y} r={2 + i} fill="#3b220d" />)}
      </svg>
      <input type="range" min={0} max={3} value={i} onChange={(e) => setI(Number(e.target.value))} aria-label="Rijpheid van de bananen" aria-valuetext={r.naam} className="mt-6 w-full max-w-sm accent-[#ffb23e]" />
      <p className="font-sora mt-4 text-2xl font-bold">{r.naam}</p>
      <p className="font-lato mt-2" aria-live="polite">{r.tekst}</p>
    </section>
  );
}

const BAKTIJD = 35 * 60;

/** Het eigen recept in vijf talen, met afvinken en een kookwekker. */
function Recept() {
  const [taal, setTaal] = useState<ReceptTaal>("nl");
  const [aantal, setAantal] = useState(1);
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("taal");
    const gevonden = RECEPT_TALEN.find((t) => t.code === q);
    if (gevonden) setTaal(gevonden.code);
  }, []);
  const [eind, setEind] = useState<number | null>(null);
  const [nu, setNu] = useState(0);
  useEffect(() => {
    if (!eind) return;
    const t = setInterval(() => setNu(Date.now()), 500);
    return () => clearInterval(t);
  }, [eind]);
  const rest = eind ? Math.max(0, Math.round((eind - nu) / 1000)) : BAKTIJD;
  const r = RECEPTEN[taal];
  return (
    <section id="recept" className="scroll-mt-40 bg-[#fff6e9] px-6 py-20 text-[#1a0f0a]">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Taal van het recept">
          {RECEPT_TALEN.map((t) => (
            <button key={t.code} type="button" lang={t.code} aria-pressed={taal === t.code} onClick={() => setTaal(t.code)} className={`font-lato min-h-[44px] rounded-full px-4 font-bold ${taal === t.code ? "bg-[#d9721a] text-white" : "bg-white"}`}>{t.naam}</button>
          ))}
        </div>
        <div lang={taal} className="mt-8 grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="font-sora text-3xl font-bold">{r.titel}</h2>
            <p className="font-lato mt-2 text-slate-600">{r.sub}</p>
            <div className="mt-5 flex gap-2" role="group" aria-label={r.aantal}>
              {[1, 2, 3].map((n) => (
                <button key={n} type="button" aria-pressed={aantal === n} onClick={() => setAantal(n)} className={`font-lato min-h-[44px] rounded-full px-5 font-bold ${aantal === n ? "bg-[#1a0f0a] text-white" : "bg-white"}`}>{n}×</button>
              ))}
            </div>
            <ul className="font-lato mt-5 space-y-2">
              {r.ingredienten.map((regel) => (
                <li key={regel}><label className="flex cursor-pointer gap-3 has-[:checked]:line-through has-[:checked]:opacity-50"><input type="checkbox" className="accent-[#d9721a]" /><span>{reken(regel, aantal)}</span></label></li>
              ))}
            </ul>
          </div>
          <div>
            <ol className="font-lato list-decimal space-y-3 pl-5">{r.stappen.map((x) => <li key={x}>{x}</li>)}</ol>
            <h3 className="font-sora mt-6 text-xl font-bold">{r.bakTitel}</h3>
            <ul className="font-lato mt-2 list-disc space-y-2 pl-5">{r.bak.map((x) => <li key={x}>{x}</li>)}</ul>
            <p className="font-sora mt-4 text-lg font-bold text-[#a85410]">{r.slot}</p>
            <div className="mt-8 rounded-3xl bg-[#1a0f0a] p-6 text-center text-white">
              <p className="font-sora text-5xl font-bold tabular-nums" role="timer">{Math.floor(rest / 60)}:{String(rest % 60).padStart(2, "0")}</p>
              <p className="font-lato mt-2 text-sm text-white/70" aria-live="polite" lang="nl">{rest === 0 ? "Tijd! Prik even in de cake." : eind && rest <= 300 ? "Bestrijk nu de bovenkant met boter." : "Kookwekker. Laat deze pagina open staan."}</p>
              <button type="button" className={`${KNOP} mt-4`} onClick={() => { setNu(Date.now()); setEind(eind ? null : Date.now() + BAKTIJD * 1000); }}>{eind ? "Stop" : "Start 35 minuten"}</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
