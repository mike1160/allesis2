"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";

const euro = (n: number) => "€ " + Math.round(n).toLocaleString("nl-NL");

function Schuif({ label, waarde, zet, min, max, stap, toon, uitleg }: { label: string; waarde: number; zet: (n: number) => void; min: number; max: number; stap: number; toon: string; uitleg?: string }) {
  return (
    <label className="block">
      <span className="font-lato flex items-baseline justify-between gap-3 text-sm font-bold">{label}<span className="font-sora text-lg text-primary">{toon}</span></span>
      <input type="range" min={min} max={max} step={stap} value={waarde} onChange={(e) => zet(Number(e.target.value))} className="mt-2 w-full accent-[#0B4FD0]" />
      {uitleg && <span className="font-lato block text-xs text-slate-500">{uitleg}</span>}
    </label>
  );
}

export default function TariefCheck() {
  const [netto, setNetto] = useState(2800);
  const [kosten, setKosten] = useState(6000);
  const [uren, setUren] = useState(24);
  const [weken, setWeken] = useState(44);
  const [apart, setApart] = useState(35);

  const winst = (netto * 12) / (1 - apart / 100);
  const omzet = winst + kosten;
  const tarief = omzet / (uren * weken);
  const delen = [
    { naam: "Voor uzelf", bedrag: netto * 12, kleur: "#0B4FD0" },
    { naam: "Apart voor belasting en verzekering", bedrag: winst - netto * 12, kleur: "#ff8a1f" },
    { naam: "Zakelijke kosten", bedrag: kosten, kleur: "#94a3b8" },
  ];

  return (
    <div className="mx-auto grid max-w-5xl gap-8 px-4 py-12 md:grid-cols-2 md:px-8">
      <div className="space-y-6 rounded-2xl bg-white p-6 shadow-lg">
        <Schuif label="Netto per maand voor uzelf" waarde={netto} zet={setNetto} min={1500} max={7000} stap={100} toon={euro(netto)} />
        <Schuif label="Zakelijke kosten per jaar" waarde={kosten} zet={setKosten} min={0} max={30000} stap={500} toon={euro(kosten)} />
        <Schuif label="Uren die u kunt factureren, per week" waarde={uren} zet={setUren} min={8} max={40} stap={1} toon={`${uren} uur`} uitleg="Offertes, reistijd en administratie tellen niet mee." />
        <Schuif label="Werkweken per jaar" waarde={weken} zet={setWeken} min={30} max={50} stap={1} toon={String(weken)} />
        <Schuif label="Apart zetten" waarde={apart} zet={setApart} min={20} max={55} stap={1} toon={`${apart}%`} uitleg="Schatting voor belasting, arbeidsongeschiktheid en pensioen. Pas aan op uw situatie." />
      </div>
      <div className="self-start rounded-2xl bg-[#0b1220] p-7 text-white md:sticky md:top-[calc(var(--kop)+1rem)]">
        <p className="font-lato text-sm text-slate-300">Uw minimale uurtarief</p>
        <p className="font-sora text-6xl font-extrabold" aria-live="polite">{euro(tarief)}</p>
        <p className="font-lato text-sm text-slate-300">exclusief btw · omzet {euro(omzet)} per jaar</p>
        <div className="mt-6 flex h-4 overflow-hidden rounded-full" aria-hidden>
          {delen.map((d) => <span key={d.naam} style={{ width: `${(d.bedrag / omzet) * 100}%`, background: d.kleur }} className="transition-all" />)}
        </div>
        <ul className="font-lato mt-4 space-y-1.5 text-sm">
          {delen.map((d) => <li key={d.naam} className="flex justify-between gap-3"><span><i className="mr-2 inline-block h-2.5 w-2.5 rounded-full" style={{ background: d.kleur }} />{d.naam}</span><span>{euro(d.bedrag)}</span></li>)}
        </ul>
        <p className="font-lato mt-5 rounded-xl bg-white/10 p-4 text-sm">Eén klantuur minder per week? Dan hebt u {euro(omzet / (Math.max(uren - 1, 1) * weken))} per uur nodig.</p>
        <Link href="/website-bouwer" className="font-lato mt-6 inline-flex items-center gap-2 rounded-xl bg-[#ff8a1f] px-5 py-3 font-bold text-[#0b1220]">
          Meer klanten? Schets uw website <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>
    </div>
  );
}
