"use client";

import { useEffect, useState } from "react";

const DAG = new Date("2027-06-12T14:00:00+02:00").getTime();

export default function Bruiloft() {
  const [nu, setNu] = useState<number | null>(null);
  const [gasten, setGasten] = useState<{ naam: string; aantal: number; dieet: string }[]>([]);
  const [naam, setNaam] = useState("");
  const [aantal, setAantal] = useState(2);
  const [dieet, setDieet] = useState("Geen");
  const [nummers, setNummers] = useState([{ titel: "Iets om op te dansen", stemmen: 4 }, { titel: "Een langzaam nummer", stemmen: 2 }]);
  const [nummer, setNummer] = useState("");
  const [fotos, setFotos] = useState<string[]>([]);

  useEffect(() => {
    const tik = () => setNu(Date.now());
    tik();
    const id = setInterval(tik, 1000);
    return () => clearInterval(id);
  }, []);

  const rest = nu === null ? 0 : Math.max(0, DAG - nu);
  const klok = [
    { n: Math.floor(rest / 86400000), w: "dagen" },
    { n: Math.floor(rest / 3600000) % 24, w: "uur" },
    { n: Math.floor(rest / 60000) % 60, w: "min" },
    { n: Math.floor(rest / 1000) % 60, w: "sec" },
  ];
  const kaart = "rounded-3xl bg-white p-6 shadow-lg md:p-8";
  const invoer = "font-lato w-full rounded-xl border border-slate-300 px-4 py-3";
  const knop = "font-lato rounded-xl bg-[#8a4b5e] px-6 py-3 font-bold text-white";

  return (
    <div className="mx-auto max-w-3xl space-y-8 px-4 py-12">
      <div className="grid grid-cols-4 gap-3 text-center">
        {klok.map((k) => <div key={k.w} className="rounded-2xl bg-[#8a4b5e] py-4 text-white"><span className="font-sora block text-3xl font-bold tabular-nums md:text-5xl">{nu === null ? "–" : k.n}</span><span className="font-lato text-xs">{k.w}</span></div>)}
      </div>

      <section className={kaart}>
        <h2 className="font-sora text-2xl font-bold">Kom je ook?</h2>
        <form className="mt-4 grid gap-3 sm:grid-cols-[1fr_110px]" onSubmit={(e) => { e.preventDefault(); if (!naam.trim()) return; setGasten((g) => [...g, { naam: naam.trim(), aantal, dieet }]); setNaam(""); }}>
          <input className={invoer} value={naam} maxLength={40} required onChange={(e) => setNaam(e.target.value)} placeholder="Je naam" aria-label="Je naam" />
          <select className={invoer} value={aantal} onChange={(e) => setAantal(Number(e.target.value))} aria-label="Aantal personen">{[1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>{n} pers.</option>)}</select>
          <select className={invoer} value={dieet} onChange={(e) => setDieet(e.target.value)} aria-label="Dieetwens">{["Geen", "Vegetarisch", "Veganistisch", "Glutenvrij", "Halal", "Notenallergie"].map((d) => <option key={d}>{d}</option>)}</select>
          <button type="submit" className={knop}>Ik kom!</button>
        </form>
        {gasten.length > 0 && (
          <div className="font-lato mt-5" aria-live="polite">
            <p className="font-bold">🎉 Aangemeld: {gasten.reduce((s, g) => s + g.aantal, 0)} personen</p>
            <ul className="mt-2 text-sm text-slate-600">{gasten.map((g, i) => <li key={i}>{g.naam} · {g.aantal} pers. · dieet: {g.dieet.toLowerCase()}</li>)}</ul>
          </div>
        )}
      </section>

      <section className={kaart}>
        <h2 className="font-sora text-2xl font-bold">Jouw verzoeknummer</h2>
        <ul className="mt-4 space-y-2">
          {[...nummers].sort((a, b) => b.stemmen - a.stemmen).map((n) => (
            <li key={n.titel} className="font-lato flex items-center justify-between gap-3 rounded-xl bg-[#faf1f3] px-4 py-3">
              <span>🎵 {n.titel}</span>
              <button type="button" className="shrink-0 rounded-full bg-white px-4 py-1.5 font-bold text-[#8a4b5e] shadow" onClick={() => setNummers((l) => l.map((x) => (x.titel === n.titel ? { ...x, stemmen: x.stemmen + 1 } : x)))} aria-label={`Stem op ${n.titel}`}>♥ {n.stemmen}</button>
            </li>
          ))}
        </ul>
        <form className="mt-4 flex gap-3" onSubmit={(e) => { e.preventDefault(); const t = nummer.trim(); if (!t || nummers.some((n) => n.titel === t)) return; setNummers((l) => [...l, { titel: t, stemmen: 1 }]); setNummer(""); }}>
          <input className={invoer} value={nummer} maxLength={60} onChange={(e) => setNummer(e.target.value)} placeholder="Artiest en titel" aria-label="Artiest en titel" />
          <button type="submit" className={knop}>Voeg toe</button>
        </form>
      </section>

      <section className={kaart}>
        <h2 className="font-sora text-2xl font-bold">Deel je foto&apos;s</h2>
        <input type="file" accept="image/*" multiple className="font-lato mt-4 block w-full text-sm" aria-label="Kies foto's" onChange={(e) => setFotos((f) => [...f, ...Array.from(e.target.files ?? []).slice(0, 12).map((x) => URL.createObjectURL(x))])} />
        <div className="mt-4 grid grid-cols-3 gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element -- lokale voorvertoning */}
          {fotos.map((src) => <img key={src} src={src} alt="Gekozen foto" className="aspect-square w-full rounded-xl object-cover" />)}
        </div>
      </section>

      <p className="font-lato text-center text-sm text-slate-500">Dit is een voorbeeld: aanmeldingen, stemmen en foto&apos;s worden niet verstuurd of bewaard.</p>
    </div>
  );
}
