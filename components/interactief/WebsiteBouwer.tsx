"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Monitor, Smartphone } from "lucide-react";

const VAKKEN = [
  { id: "kapper", fotos: ["1560066984-138dadb4c035", "1522337360788-8b13dee7a37e", "1487412947147-5cebf100d293"], naam: "Kapper", e: "💇", kop: "Fris geknipt de deur uit", diensten: ["Knippen", "Kleuren", "Baard trimmen"], knop: "Maak een afspraak" },
  { id: "restaurant", fotos: ["1414235077428-338989a2e8c0", "1466978913421-dad2ebd01d17", "1555396273-367ea4eb4db5"], naam: "Restaurant", e: "🍜", kop: "Vanavond samen aan tafel", diensten: ["Menukaart", "Afhalen", "Groepen"], knop: "Reserveer een tafel" },
  { id: "schilder", fotos: ["1562259949-e8e7689d7828", "1595814433015-e6f5ce69614e", "1503387762-592deb58ef4e"], naam: "Schilder", e: "🎨", kop: "Strak geschilderd, netjes achtergelaten", diensten: ["Binnenwerk", "Buitenwerk", "Kleuradvies"], knop: "Vraag een offerte" },
  { id: "hovenier", fotos: ["1416879595882-3373a0480b5b", "1466692476866-aef1dfb1e735"], naam: "Hovenier", e: "🌿", kop: "Een tuin waar u graag zit", diensten: ["Aanleg", "Onderhoud", "Snoeien"], knop: "Plan een tuinbezoek" },
  { id: "schoonheidssalon", fotos: ["1487412947147-5cebf100d293", "1604654894610-df63bc536371", "1560066984-138dadb4c035"], naam: "Schoonheidssalon", e: "✨", kop: "Even helemaal tijd voor uzelf", diensten: ["Gezicht", "Nagels", "Massage"], knop: "Boek online" },
  { id: "klusbedrijf", fotos: ["1504307651254-35680f356dfd", "1503387762-592deb58ef4e", "1600585154340-be6161a56a0c"], naam: "Klusbedrijf", e: "🔧", kop: "Die klus is zo geregeld", diensten: ["Badkamer", "Keuken", "Kleine klussen"], knop: "Stuur uw klus" },
];
const KLEUREN = [
  { naam: "Blauw", hoofd: "#0B4FD0", zacht: "#eaf1ff" },
  { naam: "Groen", hoofd: "#1c6b48", zacht: "#e8f5ee" },
  { naam: "Terracotta", hoofd: "#b4532a", zacht: "#fbede6" },
  { naam: "Paars", hoofd: "#6b3fa0", zacht: "#f2ecfa" },
  { naam: "Zwart", hoofd: "#14161c", zacht: "#eef0f3" },
];
/* vaste Unsplash-foto's (gratis licentie), geen API-aanroepen dus geen kosten */
const foto_ = (id: string, w: number) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=65`;
const MAX = 4;
const SLEUTEL = "allesis-bouwer";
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
  const [aantal, setAantal] = useState(1);
  const [variant, setVariant] = useState(0);
  const [melding, setMelding] = useState(false);

  useEffect(() => {
    try {
      const o = JSON.parse(localStorage.getItem(SLEUTEL) ?? "null");
      if (o && Date.now() - o.t < 86400000) setAantal(Math.min(MAX, o.n));
    } catch {}
  }, []);

  /* een ander vak of "ander voorbeeld" telt als nieuw voorbeeld; na MAX komt de melding */
  const nieuwVoorbeeld = (doe: () => void) => {
    if (aantal >= MAX) return setMelding(true);
    doe();
    const n = aantal + 1;
    setAantal(n);
    try { localStorage.setItem(SLEUTEL, JSON.stringify({ n, t: Date.now() })); } catch {}
    if (n >= MAX) setTimeout(() => setMelding(true), 2500);
  };

  const toon = naam.trim() || `Uw ${vak.naam.toLowerCase()}`;
  const adres = (naam.trim().toLowerCase().normalize("NFD").replace(/[^a-z0-9]+/g, "") || "uwbedrijf") + ".nl";
  const bestel = `/hosting?pakket=zorgeloos&branche=${encodeURIComponent(`${vak.naam} ${naam}`.trim().slice(0, 40))}#hosting-bestellen`;
  const hero = foto ?? foto_(vak.fotos[variant % vak.fotos.length], 1200);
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
            {VAKKEN.map((v) => <button key={v.id} type="button" aria-pressed={v === vak} className={keuze(v === vak)} onClick={() => { if (v !== vak) nieuwVoorbeeld(() => { setVak(v); setVariant(0); }); }}>{v.e} {v.naam}</button>)}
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
        <div className="mb-3 flex flex-wrap items-center justify-end gap-2">
          <span className="font-lato mr-auto text-sm font-bold text-slate-500">Voorbeeld {aantal} van {MAX}</span>
          <button type="button" className={keuze(false)} onClick={() => nieuwVoorbeeld(() => setVariant((n) => n + 1))}>🔀 Ander voorbeeld</button>
          <button type="button" className={keuze(!mobiel)} aria-pressed={!mobiel} onClick={() => setMobiel(false)} aria-label="Computer"><Monitor className="h-4 w-4" /></button>
          <button type="button" className={keuze(mobiel)} aria-pressed={mobiel} onClick={() => setMobiel(true)} aria-label="Telefoon"><Smartphone className="h-4 w-4" /></button>
        </div>
        <div className={`mx-auto overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-2xl transition-all duration-500 ${mobiel ? "max-w-[320px]" : "max-w-full"}`}>
          <div className="flex items-center gap-1.5 bg-slate-100 px-3 py-2">
            <i className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" /><i className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" /><i className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
            <span className="font-lato ml-2 truncate rounded bg-white px-3 py-0.5 text-xs text-slate-500">{adres}</span>
          </div>
          <div key={`${vak.id}-${variant}`} className="animate-[actie-in_0.5s_ease-out]" style={{ fontFamily: stijl.letter }}>
            <div className="relative flex min-h-[340px] flex-col text-white" style={{ background: kleur.hoofd }}>
              {/* eslint-disable-next-line @next/next/no-img-element -- Unsplash of eigen lokale foto */}
              <img src={hero} alt="" className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0" style={{ background: `linear-gradient(100deg, ${kleur.hoofd}e6 0%, ${kleur.hoofd}80 45%, rgba(0,0,0,0.15) 100%)` }} />
              <div className="relative flex items-center justify-between gap-2 px-5 py-4">
                <strong className="truncate text-lg">{vak.e} {toon}</strong>
                {!mobiel && <span className="ml-auto mr-3 hidden gap-4 text-xs font-bold opacity-90 sm:flex"><span>Home</span><span>Diensten</span><span>Werk</span><span>Contact</span></span>}
                <span className="shrink-0 bg-white px-3 py-1.5 text-xs font-bold" style={{ color: kleur.hoofd, borderRadius: stijl.hoek }}>Bel ons</span>
              </div>
              <div className="relative my-auto px-6 py-10 drop-shadow">
                <p className="text-xs font-bold uppercase tracking-widest">{vak.naam}{plaats.trim() && ` in ${plaats.trim()}`}</p>
                <p className={`mt-3 max-w-md font-bold leading-tight ${mobiel ? "text-3xl" : "text-5xl"}`}>{vak.kop}</p>
                <span className="mt-6 inline-block bg-white px-6 py-3 text-sm font-bold shadow-lg" style={{ color: kleur.hoofd, borderRadius: stijl.hoek }}>{vak.knop} →</span>
              </div>
            </div>
            <div className={`grid gap-3 p-5 ${mobiel ? "" : "sm:grid-cols-3"}`}>
              {vak.diensten.map((d, n) => (
                <div key={d} className="overflow-hidden text-sm font-bold shadow-md" style={{ background: kleur.zacht, borderRadius: stijl.hoek }}>
                  {/* eslint-disable-next-line @next/next/no-img-element -- Unsplash */}
                  <img src={foto_(vak.fotos[(variant + n + 1) % vak.fotos.length], 500)} alt="" loading="lazy" className="h-28 w-full object-cover" />
                  <p className="p-3" style={{ color: kleur.hoofd }}>{d}</p>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-4 text-sm font-bold text-white" style={{ background: kleur.hoofd }}>
              <span>Vandaag bereikbaar van 9 tot 17 uur</span><span>{adres}</span>
            </div>
          </div>
        </div>
        <p className="font-lato mt-2 text-right text-xs text-slate-500">Foto&apos;s: <a className="underline" href="https://unsplash.com/?utm_source=allesis&utm_medium=referral" target="_blank" rel="noopener">Unsplash</a></p>
        <div className="mt-6 text-center">
          <Link href={bestel} className="font-lato inline-flex items-center gap-2 rounded-xl bg-[#ff8a1f] px-7 py-4 text-lg font-bold text-[#0b1220] transition hover:scale-105">
            Zo wil ik hem, laat hem bouwen <ArrowRight className="h-5 w-5" aria-hidden />
          </Link>
          <p className="font-lato mt-3 text-sm text-slate-600">Dit is een schets. Wij bouwen de echte site gratis bij hosting Zorgeloos, €20 per maand ex btw, minimaal 12 maanden. <Link href="/voorwaarden#gratis-website-bij-hosting" className="underline">Voorwaarden</Link></p>
        </div>
      </div>

      {melding && (
        <div role="dialog" aria-modal="true" aria-labelledby="bouwer-melding" className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0b1220]/75 p-4">
          <div className="w-full max-w-md animate-[actie-in_0.4s_ease-out] rounded-3xl bg-white p-7 text-center shadow-2xl">
            <p aria-hidden className="text-5xl">🎉</p>
            <h2 id="bouwer-melding" className="font-sora mt-3 text-2xl font-bold">U hebt smaak. Nu de echte!</h2>
            <p className="font-lato mt-3 text-slate-600">U hebt {MAX} voorbeelden gemaakt. Meer schetsen brengt geen klanten binnen, een echte site wel. Kies nu uw favoriet, dan bouwen wij hem gratis bij uw hosting.</p>
            <Link href={bestel} className="font-lato mt-5 flex items-center justify-center gap-2 rounded-xl bg-[#ff8a1f] px-6 py-4 text-lg font-bold text-[#0b1220]">Ja, bouw mijn website <ArrowRight className="h-5 w-5" aria-hidden /></Link>
            <Link href="/contact" className="font-lato mt-3 block rounded-xl border-2 border-slate-200 px-6 py-3 font-bold text-slate-700">Eerst even iets vragen</Link>
            <button type="button" autoFocus onClick={() => setMelding(false)} className="font-lato mt-4 text-sm text-slate-500 underline">Terug naar mijn laatste voorbeeld</button>
          </div>
        </div>
      )}
    </div>
  );
}
