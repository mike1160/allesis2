"use client";

import { useEffect, useState } from "react";

const INGREDIENTEN = [
  { e: "🧈", n: "boter" }, { e: "🍚", n: "suiker" }, { e: "🥚", n: "eieren" },
  { e: "🍌", n: "banaan" }, { e: "🌾", n: "bloem" }, { e: "🍫", n: "chocola" },
];
const KNOP = "font-lato min-h-[52px] rounded-full bg-[#ffb23e] px-8 font-bold text-[#1a0f0a] transition hover:brightness-110 active:scale-95";

/** Het spel: vullen, roeren, bakken, aansnijden. */
export function BakZelf() {
  const [erin, setErin] = useState<string[]>([]);
  const [roer, setRoer] = useState(0);
  const [oven, setOven] = useState(0);
  const [aan, setAan] = useState(false);
  const [snede, setSnede] = useState(50);
  const stap = erin.length < INGREDIENTEN.length ? 0 : roer < 8 ? 1 : oven < 100 ? 2 : 3;

  useEffect(() => {
    if (!aan || oven >= 100) return;
    const t = setTimeout(() => setOven((o) => Math.min(100, o + 2)), 120);
    return () => clearTimeout(t);
  }, [aan, oven]);

  const opnieuw = () => { setErin([]); setRoer(0); setOven(0); setAan(false); setSnede(50); };
  const kop = ["1. Alles in de kom", "2. Roeren maar", "3. In de oven", "4. Snijd hem aan"][stap];

  return (
    <section id="bak" className="scroll-mt-40 bg-[#fff6e9] px-6 py-20 text-[#1a0f0a]">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="font-sora text-4xl font-bold" aria-live="polite">{kop}</h2>
        <ol className="mx-auto mt-6 flex max-w-xs gap-2" aria-hidden>
          {[0, 1, 2, 3].map((i) => <li key={i} className={`h-2 flex-1 rounded-full ${i <= stap ? "bg-[#d9721a]" : "bg-[#1a0f0a]/15"}`} />)}
        </ol>

        {stap < 2 && (
          <div className="relative mx-auto mt-10 h-64 w-72">
            <div aria-hidden className="absolute bottom-0 h-44 w-full overflow-hidden rounded-b-[50%] rounded-t-lg border-4 border-[#1a0f0a] bg-white">
              <div className="absolute bottom-0 w-full transition-all duration-500" style={{ height: `${erin.length * 14}%`, background: roer ? "#e0a84e" : "repeating-linear-gradient(#f7d27a 0 14px,#fbeabc 14px 28px)" }} />
              <span className="absolute inset-x-0 bottom-8 text-3xl" style={{ transform: `rotate(${roer * 45}deg)` }}>{erin.map((n) => INGREDIENTEN.find((i) => i.n === n)!.e).join("")}</span>
            </div>
            <span aria-hidden className="absolute left-1/2 top-0 text-7xl transition-transform duration-300" style={{ transform: `translateX(-50%) rotate(${roer % 2 ? 35 : -35}deg)`, opacity: stap === 1 ? 1 : 0 }}>🥄</span>
          </div>
        )}

        {stap === 0 && (
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {INGREDIENTEN.map((i) => (
              <button key={i.n} type="button" disabled={erin.includes(i.n)} onClick={() => setErin((x) => [...x, i.n])} className="font-lato flex h-20 w-20 flex-col items-center justify-center rounded-2xl bg-white text-sm font-bold shadow-md transition hover:-translate-y-1 disabled:opacity-30">
                <span className="text-3xl" aria-hidden>{i.e}</span>{i.n}
              </button>
            ))}
          </div>
        )}

        {stap === 1 && <button type="button" className={`${KNOP} mt-8`} onClick={() => setRoer((r) => r + 1)}>Roer! ({roer}/8)</button>}

        {stap >= 2 && stap < 3 && (
          <div className="mt-10">
            <div className="mx-auto w-80 max-w-full rounded-3xl bg-[#2b2b2f] p-5 shadow-2xl">
              <div className="relative flex h-52 items-end justify-center overflow-hidden rounded-xl border-4 border-[#555] transition-colors duration-700" style={{ background: aan ? "radial-gradient(circle at 50% 100%,#ff9a2e,#5a2405 75%)" : "#141416" }}>
                <div aria-hidden className="mb-3 w-56 transition-all duration-150" style={{ height: 30 + oven * 0.9, borderRadius: `${oven * 0.6}px ${oven * 0.6}px 6px 6px`, background: `hsl(${44 - oven * 0.22} 75% ${72 - oven * 0.38}%)` }} />
                <div aria-hidden className="absolute bottom-0 h-8 w-64 rounded-b-lg bg-[#8a8f99]" />
              </div>
              <p className="font-sora mt-3 text-2xl font-bold text-[#ffb23e]" role="timer">170 °C · {Math.round(60 - oven * 0.6)} min</p>
            </div>
            {!aan && <button type="button" className={`${KNOP} mt-8`} onClick={() => setAan(true)}>Oven aan</button>}
          </div>
        )}

        {stap === 3 && (
          <div className="mt-10">
            <p className="font-lato text-lg">Ting! Schuif het mes heen en weer en kijk binnenin.</p>
            <div className="relative mx-auto mt-6 aspect-square w-full max-w-md overflow-hidden rounded-3xl shadow-2xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/cake/cake-van-binnen.webp" alt="Luchtige binnenkant van de cake" className="absolute inset-0 h-full w-full object-cover" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/cake/cake-chocoladedruppels.webp" alt="De cake van buiten" className="absolute inset-0 h-full w-full object-cover" style={{ clipPath: `inset(0 ${100 - snede}% 0 0)` }} />
              <div aria-hidden className="absolute inset-y-0 w-1 bg-white shadow-lg" style={{ left: `${snede}%` }} />
            </div>
            <input type="range" min={0} max={100} value={snede} onChange={(e) => setSnede(Number(e.target.value))} aria-label="Snijd de cake aan" className="mt-5 w-full max-w-md accent-[#d9721a]" />
            <div><button type="button" className={`${KNOP} mt-6`} onClick={opnieuw}>Nog een cake</button></div>
          </div>
        )}
      </div>
    </section>
  );
}

const RIJP = [
  { naam: "Geel", kleur: "#f7d038", suiker: 200, tekst: "Stevig en niet zo zoet. Doe er wat meer suiker bij." },
  { naam: "Spikkels", kleur: "#e3b02f", suiker: 175, tekst: "Lekker zoet en goed te prakken." },
  { naam: "Bruin", kleur: "#9a6423", suiker: 150, tekst: "Ideaal: veel smaak, een smeuïge cake." },
  { naam: "Bijna zwart", kleur: "#4a2c12", suiker: 125, tekst: "Superzoet. Ruikt en proeft hij nog fris, dan kan hij erin." },
];

/** Bananenmeter en recept delen dezelfde rijpheid. */
export function BananenRecept() {
  const [i, setI] = useState(2);
  return (
    <>
      <Bananenklok i={i} setI={setI} />
      <Recept suiker={RIJP[i].suiker} />
    </>
  );
}

/** Hoe rijp zijn uw bananen? Het recept rekent mee. */
function Bananenklok({ i, setI }: { i: number; setI: (n: number) => void }) {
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
      <p className="font-sora mt-4 text-2xl font-bold">{r.naam}: {r.suiker} g suiker</p>
      <p className="font-lato mt-2" aria-live="polite">{r.tekst}</p>
    </section>
  );
}

const RECEPT: [number, string][] = [[250, "g bloem"], [150, "g suiker (volgens de bananenmeter)"], [150, "g gesmolten roomboter"], [3, "eieren"], [3, "rijpe bananen"], [2, "tl bakpoeder"], [1, "tl vanille"], [100, "g chocoladedruppels"]];
const STAPPEN = ["Verwarm de oven voor op 170 °C.", "Klop de boter, suiker en eieren los.", "Prak de bananen en roer ze erdoor met de vanille.", "Spatel de bloem en het bakpoeder erdoor, niet te lang.", "Vul het blik en strooi de chocolade erop.", "Bak ongeveer 60 minuten. Komt een prikker er schoon uit, dan is hij klaar."];

/** Voorbeeldrecept dat meerekent, met afvinken en een echte kookwekker. */
function Recept({ suiker }: { suiker: number }) {
  const [aantal, setAantal] = useState(1);
  const [eind, setEind] = useState<number | null>(null);
  const [nu, setNu] = useState(0);
  useEffect(() => {
    if (!eind) return;
    const t = setInterval(() => setNu(Date.now()), 500);
    return () => clearInterval(t);
  }, [eind]);
  const rest = eind ? Math.max(0, Math.round((eind - nu) / 1000)) : 3600;
  return (
    <section className="bg-[#fff6e9] px-6 py-20 text-[#1a0f0a]">
      <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-2">
        <div>
          <h2 className="font-sora text-3xl font-bold">Nu in het echt</h2>
          <p className="font-lato mt-2 text-sm text-slate-600">Voorbeeldrecept bananencake.</p>
          <div className="mt-5 flex gap-2" role="group" aria-label="Aantal cakes">
            {[1, 2, 3].map((n) => (
              <button key={n} type="button" aria-pressed={aantal === n} onClick={() => setAantal(n)} className={`font-lato min-h-[44px] rounded-full px-5 font-bold ${aantal === n ? "bg-[#1a0f0a] text-white" : "bg-white"}`}>{n} {n === 1 ? "cake" : "cakes"}</button>
            ))}
          </div>
          <ul className="font-lato mt-5 space-y-2">
            {RECEPT.map(([basis, wat]) => { const h = wat.startsWith("g suiker") ? suiker : basis; return (
              <li key={wat}><label className="flex cursor-pointer gap-3 has-[:checked]:line-through has-[:checked]:opacity-50"><input type="checkbox" className="accent-[#d9721a]" /><span><strong>{h * aantal}</strong> {wat}</span></label></li>
            ); })}
          </ul>
        </div>
        <div>
          <ol className="font-lato list-decimal space-y-3 pl-5">{STAPPEN.map((s) => <li key={s}>{s}</li>)}</ol>
          <div className="mt-8 rounded-3xl bg-[#1a0f0a] p-6 text-center text-white">
            <p className="font-sora text-5xl font-bold tabular-nums" role="timer">{Math.floor(rest / 60)}:{String(rest % 60).padStart(2, "0")}</p>
            <p className="font-lato mt-2 text-sm text-white/70" aria-live="polite">{rest === 0 ? "Tijd! Prik even in de cake." : "Kookwekker. Laat deze pagina open staan."}</p>
            <button type="button" className={`${KNOP} mt-4`} onClick={() => { setNu(Date.now()); setEind(eind ? null : Date.now() + 3600_000); }}>{eind ? "Stop" : "Start 60 minuten"}</button>
          </div>
        </div>
      </div>
    </section>
  );
}
