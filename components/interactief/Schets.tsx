"use client";

import { useEffect, useRef, useState } from "react";

/** De klikbare voorbeeldsite in de websitebouwer. Niets wordt verstuurd of bewaard. */
export type SchetsVak = { naam: string; e: string; kop: string; diensten: string[]; knop: string };
type Props = { vak: SchetsVak; kleur: { hoofd: string; zacht: string }; stijl: { hoek: string; letter: string }; toon: string; plaats: string; adres: string; hero: string; fotos: string[]; mobiel: boolean };
type Paneel = null | "boek" | "bel" | "chat" | "werk" | "contact" | { dienst: number };

const TIJDEN = ["09:00", "10:30", "13:00", "15:30"];
const dagen = () => Array.from({ length: 5 }, (_, i) => new Date(Date.now() + (i + 1) * 86400000).toLocaleDateString("nl-NL", { weekday: "short", day: "numeric", month: "short" }));
const SNIPPERS = Array.from({ length: 36 }, (_, i) => ({ links: (i * 29) % 100, wacht: (i % 9) * 0.08, kleur: ["#ff8a1f", "#f4c430", "#2bb673", "#4f8cff", "#e5487a"][i % 5] }));

export default function Schets({ vak, kleur, stijl, toon, plaats, adres, hero, fotos, mobiel }: Props) {
  const [paneel, setPaneel] = useState<Paneel>(null);
  const [dag, setDag] = useState<string | null>(null);
  const [tijd, setTijd] = useState<string | null>(null);
  const [naam, setNaam] = useState("");
  const [klaar, setKlaar] = useState(false);
  const [sec, setSec] = useState(0);
  const [maat, setMaat] = useState(3);
  const [foto, setFoto] = useState(0);
  const [chat, setChat] = useState<{ van: "klant" | "site"; tekst: string }[]>([]);
  const [typt, setTypt] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  useEffect(() => {
    if (paneel !== "bel") return;
    setSec(0);
    const id = setInterval(() => setSec((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [paneel]);

  const open = (p: Paneel) => { setPaneel(p); setKlaar(false); setDag(null); setTijd(null); };
  const hoek = { borderRadius: stijl.hoek };
  const vol = { background: kleur.hoofd, borderRadius: stijl.hoek };
  const antwoorden: [string, string][] = [
    ["Wat kost het?", `Voor ${vak.diensten[0].toLowerCase()} beginnen we rond € 35. Tik op een dienst voor een richtprijs.`],
    ["Wanneer kunt u?", "Deze week is er nog plek. Zal ik direct een afspraak voor u vastleggen?"],
    ["Waar werkt u?", `In ${plaats.trim() || "uw regio"} en omgeving.`],
  ];
  const vraag = (v: string, a: string) => {
    if (typt) return;
    setChat((c) => [...c, { van: "klant", tekst: v }]);
    setTypt(true);
    timer.current = setTimeout(() => { setChat((c) => [...c, { van: "site", tekst: a }]); setTypt(false); }, 900);
  };

  return (
    <div className="relative min-h-[640px] overflow-hidden text-slate-900" style={{ fontFamily: stijl.letter }}>
      <div className="relative flex min-h-[340px] flex-col text-white" style={{ background: kleur.hoofd }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- Unsplash of eigen lokale foto */}
        <img src={hero} alt="" className="absolute inset-0 h-full w-full animate-[schets-zoom_14s_ease-in-out_infinite_alternate] object-cover" />
        <div className="absolute inset-0" style={{ background: `linear-gradient(100deg, ${kleur.hoofd}e6 0%, ${kleur.hoofd}80 45%, rgba(0,0,0,0.15) 100%)` }} />
        <div className="relative flex items-center justify-between gap-2 px-5 py-4">
          <strong className="truncate text-lg">{vak.e} {toon}</strong>
          {!mobiel && (
            <span className="ml-auto mr-3 hidden gap-4 text-xs font-bold sm:flex">
              <button type="button" onClick={() => open(null)} className="hover:underline">Home</button>
              <button type="button" onClick={() => open({ dienst: 0 })} className="hover:underline">Prijzen</button>
              <button type="button" onClick={() => open("werk")} className="hover:underline">Werk</button>
              <button type="button" onClick={() => open("contact")} className="hover:underline">Contact</button>
            </span>
          )}
          <button type="button" onClick={() => open("bel")} className="shrink-0 bg-white px-3 py-1.5 text-xs font-bold transition hover:scale-110" style={{ color: kleur.hoofd, ...hoek }}>📞 Bel ons</button>
        </div>
        <div className="relative my-auto px-6 py-10 drop-shadow">
          <p className="text-xs font-bold uppercase tracking-widest">{vak.naam}{plaats.trim() && ` in ${plaats.trim()}`}</p>
          <p className={`mt-3 max-w-md font-bold leading-tight ${mobiel ? "text-3xl" : "text-5xl"}`}>{vak.kop}</p>
          <button type="button" onClick={() => open("boek")} className="mt-6 animate-[actie-puls_2s_ease-in-out_infinite] bg-white px-6 py-3 text-sm font-bold shadow-lg" style={{ color: kleur.hoofd, ...hoek }}>{vak.knop} →</button>
        </div>
      </div>

      <div className={`grid gap-3 p-5 ${mobiel ? "" : "sm:grid-cols-3"}`}>
        {vak.diensten.map((d, n) => (
          <button type="button" key={d} onClick={() => { setMaat(3); open({ dienst: n }); }} className="group overflow-hidden text-left text-sm font-bold shadow-md transition hover:-translate-y-1 hover:shadow-xl" style={{ background: kleur.zacht, ...hoek }}>
            <span className="block overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element -- Unsplash */}
              <img src={fotos[n % fotos.length]} alt="" loading="lazy" className="h-28 w-full object-cover transition duration-500 group-hover:scale-110" />
            </span>
            <span className="block p-3" style={{ color: kleur.hoofd }}>{d} · bereken prijs →</span>
          </button>
        ))}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-4 text-sm font-bold text-white" style={{ background: kleur.hoofd }}>
        <button type="button" onClick={() => open("contact")} className="hover:underline">Vandaag bereikbaar van 9 tot 17 uur</button><span>{adres}</span>
      </div>

      <button type="button" onClick={() => open(paneel === "chat" ? null : "chat")} className="absolute bottom-16 right-4 z-20 px-4 py-3 text-sm font-bold text-white shadow-2xl ring-4 ring-white transition hover:scale-110" style={{ background: kleur.hoofd, borderRadius: 999 }}>
        💬 Vraag het ons
      </button>

      {paneel !== null && (
        <div className={`absolute inset-0 z-30 flex justify-center bg-black/55 p-4 ${paneel === "chat" ? "items-end sm:justify-end" : "items-start pt-10"}`}>
          <div className="relative w-full max-w-sm animate-[actie-in_0.35s_ease-out] bg-white p-5 shadow-2xl" style={hoek}>
            <button type="button" onClick={() => open(null)} aria-label="Sluiten" className="absolute right-3 top-2 text-xl text-slate-400">✕</button>

            {paneel === "boek" && !klaar && (
              <form onSubmit={(e) => { e.preventDefault(); if (dag && tijd) setKlaar(true); }}>
                <p className="text-lg font-bold">{vak.knop}</p>
                <p className="mt-3 text-xs font-bold text-slate-500">Kies een dag</p>
                <div className="mt-1 flex flex-wrap gap-2">{dagen().map((d) => <button key={d} type="button" aria-pressed={dag === d} onClick={() => setDag(d)} className="border-2 px-2.5 py-1.5 text-xs font-bold" style={dag === d ? { ...vol, color: "#fff", borderColor: kleur.hoofd } : { ...hoek, borderColor: "#e2e8f0" }}>{d}</button>)}</div>
                <p className="mt-3 text-xs font-bold text-slate-500">Kies een tijd</p>
                <div className="mt-1 flex gap-2">{TIJDEN.map((t) => <button key={t} type="button" aria-pressed={tijd === t} onClick={() => setTijd(t)} className="border-2 px-2.5 py-1.5 text-xs font-bold" style={tijd === t ? { ...vol, color: "#fff", borderColor: kleur.hoofd } : { ...hoek, borderColor: "#e2e8f0" }}>{t}</button>)}</div>
                <input value={naam} onChange={(e) => setNaam(e.target.value)} maxLength={30} placeholder="Uw naam" aria-label="Uw naam" className="mt-3 w-full border border-slate-300 px-3 py-2 text-sm" style={hoek} />
                <button type="submit" disabled={!dag || !tijd} className="mt-3 w-full py-2.5 text-sm font-bold text-white disabled:opacity-40" style={vol}>Bevestigen</button>
              </form>
            )}
            {paneel === "boek" && klaar && (
              <div className="text-center" aria-live="polite">
                <p className="text-4xl">✅</p>
                <p className="mt-2 text-lg font-bold">Geboekt: {dag}, {tijd}</p>
                <div className="mt-4 animate-[actie-regel_0.6s_ease-out_0.5s_both] rounded-2xl bg-[#0b1220] p-4 text-left text-white">
                  <p className="text-xs text-slate-400">📱 Uw telefoon · nu</p>
                  <p className="mt-1 text-sm font-bold">Nieuwe klant! {naam.trim() || "Iemand"} komt {dag} om {tijd}.</p>
                </div>
                <p className="mt-3 text-xs text-slate-500">Zo komt een boeking binnen, ook als u slaapt.</p>
              </div>
            )}
            {paneel === "bel" && (
              <div className="text-center">
                <p className="animate-[schets-bel_0.6s_ease-in-out_infinite] text-6xl">📞</p>
                <p className="mt-3 text-lg font-bold">{toon}</p>
                <p className="text-sm text-slate-500" aria-live="polite">{sec < 3 ? "Gaat over…" : `Verbonden · 0:${String(sec - 3).padStart(2, "0")}`}</p>
                <button type="button" onClick={() => open(null)} className="mt-4 rounded-full bg-red-600 px-8 py-2.5 text-sm font-bold text-white">Ophangen</button>
              </div>
            )}
            {typeof paneel === "object" && (
              <div>
                <p className="text-lg font-bold">Richtprijs: {vak.diensten[paneel.dienst]}</p>
                <label className="mt-3 block text-sm">Hoe groot is de klus?
                  <input type="range" min={1} max={10} value={maat} onChange={(e) => setMaat(Number(e.target.value))} className="mt-2 w-full" style={{ accentColor: kleur.hoofd }} />
                </label>
                <p className="mt-2 text-4xl font-bold" style={{ color: kleur.hoofd }} aria-live="polite">€ {35 + maat * (25 + paneel.dienst * 10)}</p>
                <p className="text-xs text-slate-500">Voorbeeldprijs. Uw eigen prijzen komen hier.</p>
                <button type="button" onClick={() => open("boek")} className="mt-3 w-full py-2.5 text-sm font-bold text-white" style={vol}>{vak.knop}</button>
              </div>
            )}
            {paneel === "werk" && (
              <div>
                <p className="text-lg font-bold">Ons werk</p>
                {/* eslint-disable-next-line @next/next/no-img-element -- Unsplash */}
                <img key={foto} src={fotos[foto % fotos.length]} alt="" className="mt-3 h-56 w-full animate-[actie-regel_0.4s_ease-out] object-cover" style={hoek} />
                <div className="mt-3 flex justify-between"><button type="button" onClick={() => setFoto((f) => f + fotos.length - 1)} className="px-4 py-2 font-bold text-white" style={vol} aria-label="Vorige foto">←</button><button type="button" onClick={() => setFoto((f) => f + 1)} className="px-4 py-2 font-bold text-white" style={vol} aria-label="Volgende foto">→</button></div>
              </div>
            )}
            {paneel === "contact" && (
              <div>
                <p className="text-lg font-bold">Zo vindt u ons</p>
                <div aria-hidden className="relative mt-3 h-36 overflow-hidden" style={{ ...hoek, background: `repeating-linear-gradient(35deg, ${kleur.zacht} 0 28px, #fff 28px 34px)` }}><span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-full animate-bounce text-4xl">📍</span></div>
                <p className="mt-3 text-sm">{toon}{plaats.trim() && `, ${plaats.trim()}`}<br />Ma t/m vr van 9 tot 17 uur</p>
                <button type="button" onClick={() => open("boek")} className="mt-3 w-full py-2.5 text-sm font-bold text-white" style={vol}>{vak.knop}</button>
              </div>
            )}
            {paneel === "chat" && (
              <div>
                <p className="font-bold">💬 Assistent van {toon}</p>
                <div className="mt-3 flex max-h-52 flex-col gap-2 overflow-y-auto text-sm" aria-live="polite">
                  <p className="self-start px-3 py-2" style={{ background: kleur.zacht, ...hoek }}>Hallo! Waar kan ik u mee helpen?</p>
                  {chat.map((c, i) => <p key={i} className={`max-w-[85%] px-3 py-2 ${c.van === "klant" ? "self-end text-white" : "self-start"}`} style={{ background: c.van === "klant" ? kleur.hoofd : kleur.zacht, ...hoek }}>{c.tekst}</p>)}
                  {typt && <p className="self-start animate-pulse px-3 py-2 text-slate-400">• • •</p>}
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {antwoorden.map(([v, a]) => <button key={v} type="button" onClick={() => vraag(v, a)} className="border-2 px-3 py-1.5 text-xs font-bold" style={{ borderColor: kleur.hoofd, color: kleur.hoofd, ...hoek }}>{v}</button>)}
                  <button type="button" onClick={() => open("boek")} className="px-3 py-1.5 text-xs font-bold text-white" style={vol}>Afspraak maken</button>
                </div>
                <p className="mt-2 text-xs text-slate-400">Voorbeeld met vaste antwoorden.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {klaar && (
        <div aria-hidden className="pointer-events-none absolute inset-0 z-40 overflow-hidden">
          {SNIPPERS.map((s, i) => <i key={i} className="absolute -top-3 h-3 w-2 animate-[schets-val_2.2s_ease-in_both]" style={{ left: `${s.links}%`, background: s.kleur, animationDelay: `${s.wacht}s` }} />)}
        </div>
      )}
    </div>
  );
}
