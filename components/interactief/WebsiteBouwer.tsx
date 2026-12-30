"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Monitor, Smartphone } from "lucide-react";

const VAKKEN = [
  { id: "kapper", naam: "Kapper", e: "💇", kop: "Fris geknipt de deur uit", diensten: ["Knippen", "Kleuren", "Baard trimmen"], knop: "Maak een afspraak" },
  { id: "restaurant", naam: "Restaurant", e: "🍜", kop: "Vanavond samen aan tafel", diensten: ["Menukaart", "Afhalen", "Groepen"], knop: "Reserveer een tafel" },
  { id: "schilder", naam: "Schilder", e: "🎨", kop: "Strak geschilderd, netjes achtergelaten", diensten: ["Binnenwerk", "Buitenwerk", "Kleuradvies"], knop: "Vraag een offerte" },
  { id: "hovenier", naam: "Hovenier", e: "🌿", kop: "Een tuin waar u graag zit", diensten: ["Aanleg", "Onderhoud", "Snoeien"], knop: "Plan een tuinbezoek" },
  { id: "schoonheidssalon", naam: "Schoonheidssalon", e: "✨", kop: "Even helemaal tijd voor uzelf", diensten: ["Gezicht", "Nagels", "Massage"], knop: "Boek online" },
  { id: "klusbedrijf", naam: "Klusbedrijf", e: "🔧", kop: "Die klus is zo geregeld", diensten: ["Badkamer", "Keuken", "Kleine klussen"], knop: "Stuur uw klus" },
];
const KLEUREN = [
  { naam: "Blauw", hoofd: "#0B4FD0", zacht: "#eaf1ff" },
  { naam: "Groen", hoofd: "#1c6b48", zacht: "#e8f5ee" },
  { naam: "Terracotta", hoofd: "#b4532a", zacht: "#fbede6" },
  { naam: "Paars", hoofd: "#6b3fa0", zacht: "#f2ecfa" },
  { naam: "Zwart", hoofd: "#14161c", zacht: "#eef0f3" },
];
const STIJLEN = [
  { naam: "Strak", hoek: "4px", letter: "var(--font-lato), sans-serif" },
  { naam: "Rond", hoek: "24px", letter: "var(--font-sora), sans-serif" },
  { naam: "Klassiek", hoek: "0px", letter: "Georgia, serif" },
];
const keuze = (aan: boolean) => `font-lato rounded-xl border-2 px-3 py-2 text-sm font-bold transition ${aan ? "border-[#0b1220] bg-[#0b1220] text-white" : "border-slate-200 bg-white text-slate-700 hover:border-slate-400"}`;

export default function WebsiteBouwer() {
  const [naam, setNaam] = useState("");
  const [plaats, setPlaats] = useState("");
  const [vak, setVak] = useState(VAKKEN[0]);
  const [kleur, setKleur] = useState(KLEUREN[0]);
  const [stijl, setStijl] = useState(STIJLEN[1]);
  const [foto, setFoto] = useState<string | null>(null);
  const [mobiel, setMobiel] = useState(false);

  const toon = naam.trim() || `Uw ${vak.naam.toLowerCase()}`;
  const adres = (naam.trim().toLowerCase().normalize("NFD").replace(/[^a-z0-9]+/g, "") || "uwbedrijf") + ".nl";
  const bestel = `/hosting?pakket=zorgeloos&branche=${encodeURIComponent(`${vak.naam} ${naam}`.trim().slice(0, 40))}#hosting-bestellen`;
  const invoer = "font-lato w-full rounded-xl border border-slate-300 px-4 py-3 text-base";

  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:px-8 lg:grid-cols-[360px_1fr]">
      <div className="space-y-6">
        <label className="block">
          <span className="font-sora text-sm font-bold">1. Naam van uw bedrijf</span>
          <input className={`${invoer} mt-2`} value={naam} maxLength={28} onChange={(e) => setNaam(e.target.value)} placeholder="Bijv. Studio Noor" />
          <input className={`${invoer} mt-2`} value={plaats} maxLength={24} onChange={(e) => setPlaats(e.target.value)} placeholder="Plaats" aria-label="Plaats" />
        </label>
        <fieldset>
          <legend className="font-sora text-sm font-bold">2. Uw vak</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {VAKKEN.map((v) => <button key={v.id} type="button" aria-pressed={v === vak} className={keuze(v === vak)} onClick={() => setVak(v)}>{v.e} {v.naam}</button>)}
          </div>
        </fieldset>
        <fieldset>
          <legend className="font-sora text-sm font-bold">3. Kleur</legend>
          <div className="mt-2 flex gap-3">
            {KLEUREN.map((k) => <button key={k.naam} type="button" aria-label={k.naam} aria-pressed={k === kleur} onClick={() => setKleur(k)} className={`h-10 w-10 rounded-full ${k === kleur ? "ring-4 ring-slate-400 ring-offset-2" : ""}`} style={{ background: k.hoofd }} />)}
          </div>
        </fieldset>
        <fieldset>
          <legend className="font-sora text-sm font-bold">4. Stijl</legend>
          <div className="mt-2 flex gap-2">
            {STIJLEN.map((s) => <button key={s.naam} type="button" aria-pressed={s === stijl} className={keuze(s === stijl)} onClick={() => setStijl(s)}>{s.naam}</button>)}
          </div>
        </fieldset>
        <label className="block">
          <span className="font-sora text-sm font-bold">5. Eigen foto (mag)</span>
          <input type="file" accept="image/*" className="font-lato mt-2 block w-full text-sm" onChange={(e) => { const f = e.target.files?.[0]; if (f) setFoto(URL.createObjectURL(f)); }} />
          <span className="font-lato mt-1 block text-xs text-slate-500">De foto blijft op uw eigen toestel en wordt niet verstuurd.</span>
        </label>
      </div>

      <div className="lg:sticky lg:top-[calc(var(--kop)+1rem)] lg:self-start">
        <div className="mb-3 flex justify-end gap-2">
          <button type="button" className={keuze(!mobiel)} aria-pressed={!mobiel} onClick={() => setMobiel(false)} aria-label="Computer"><Monitor className="h-4 w-4" /></button>
          <button type="button" className={keuze(mobiel)} aria-pressed={mobiel} onClick={() => setMobiel(true)} aria-label="Telefoon"><Smartphone className="h-4 w-4" /></button>
        </div>
        <div className={`mx-auto overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-2xl transition-all duration-500 ${mobiel ? "max-w-[320px]" : "max-w-full"}`}>
          <div className="flex items-center gap-1.5 bg-slate-100 px-3 py-2">
            <i className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" /><i className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" /><i className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
            <span className="font-lato ml-2 truncate rounded bg-white px-3 py-0.5 text-xs text-slate-500">{adres}</span>
          </div>
          <div style={{ fontFamily: stijl.letter }}>
            <div className="flex items-center justify-between gap-2 px-5 py-4">
              <strong className="truncate">{vak.e} {toon}</strong>
              <span className="shrink-0 px-3 py-1.5 text-xs font-bold text-white" style={{ background: kleur.hoofd, borderRadius: stijl.hoek }}>Bel ons</span>
            </div>
            <div className="relative px-6 py-12 text-white" style={{ background: kleur.hoofd }}>
              {/* eslint-disable-next-line @next/next/no-img-element -- lokale voorvertoning van een eigen bestand */}
              {foto && <img src={foto} alt="" className="absolute inset-0 h-full w-full object-cover opacity-40" />}
              <div className="relative">
                <p className="text-xs font-bold uppercase tracking-widest opacity-80">{vak.naam}{plaats.trim() && ` in ${plaats.trim()}`}</p>
                <p className={`mt-3 font-bold leading-tight ${mobiel ? "text-2xl" : "text-4xl"}`}>{vak.kop}</p>
                <span className="mt-5 inline-block bg-white px-5 py-2.5 text-sm font-bold" style={{ color: kleur.hoofd, borderRadius: stijl.hoek }}>{vak.knop}</span>
              </div>
            </div>
            <div className={`grid gap-3 p-5 ${mobiel ? "" : "sm:grid-cols-3"}`}>
              {vak.diensten.map((d) => <div key={d} className="p-4 text-sm font-bold" style={{ background: kleur.zacht, borderRadius: stijl.hoek }}>{d}</div>)}
            </div>
          </div>
        </div>
        <div className="mt-6 text-center">
          <Link href={bestel} className="font-lato inline-flex items-center gap-2 rounded-xl bg-[#ff8a1f] px-7 py-4 text-lg font-bold text-[#0b1220] transition hover:scale-105">
            Zo wil ik hem, laat hem bouwen <ArrowRight className="h-5 w-5" aria-hidden />
          </Link>
          <p className="font-lato mt-3 text-sm text-slate-600">Dit is een schets. Wij bouwen de echte site gratis bij hosting Zorgeloos, €20 per maand ex btw, minimaal 12 maanden. <Link href="/voorwaarden#gratis-website-bij-hosting" className="underline">Voorwaarden</Link></p>
        </div>
      </div>
    </div>
  );
}
