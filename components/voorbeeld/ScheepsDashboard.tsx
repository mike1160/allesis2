"use client";

import { useRef, useState } from "react";
import { Anchor, CalendarClock, Check, FileText, LifeBuoy, ShieldCheck } from "lucide-react";

/*
 * Voorbeeld: klantomgeving van een verzonnen scheepsverzekeraar. Alles staat in dit bestand en niets verlaat de browser.
 * Kleuren uit de vaart: petrol water, en rood en groen van de boeien voor "actie nodig" en "in orde".
 */

type Schip = {
  id: string; naam: string; soort: string; vorm: "vracht" | "rondvaart" | "motorjacht"; lengte: number; haven: string;
  waarde: number; premie: number; eigenRisico: number;
  dekking: { naam: string; aan: boolean }[];
  keuringen: { naam: string; tot: string; actie?: boolean }[];
};
type Schade = { nr: string; schip: string; wat: string; datum: string; stap: number };

const SCHEPEN: Schip[] = [
  {
    id: "noorderzon", naam: "Noorderzon", soort: "Vrachtschip", vorm: "vracht", lengte: 86, haven: "Dordrecht", waarde: 1850000, premie: 1240, eigenRisico: 5000,
    dekking: [{ naam: "Schade aan het schip", aan: true }, { naam: "Aansprakelijkheid", aan: true }, { naam: "Ongevallen aan boord", aan: true }, { naam: "Inkomen bij stilliggen", aan: false }],
    keuringen: [{ naam: "Scheepscertificaat", tot: "14 mei 2029" }, { naam: "Brandblussers", tot: "20 januari 2027", actie: true }, { naam: "Gasinstallatie", tot: "3 september 2028" }],
  },
  {
    id: "zilvermeeuw", naam: "Zilvermeeuw", soort: "Rondvaartboot", vorm: "rondvaart", lengte: 28, haven: "Haarlem", waarde: 420000, premie: 385, eigenRisico: 2500,
    dekking: [{ naam: "Schade aan het schip", aan: true }, { naam: "Aansprakelijkheid", aan: true }, { naam: "Ongevallen passagiers", aan: true }, { naam: "Inkomen bij stilliggen", aan: true }],
    keuringen: [{ naam: "Scheepscertificaat", tot: "1 april 2028" }, { naam: "Reddingsmiddelen", tot: "12 juni 2027" }, { naam: "Brandblussers", tot: "12 juni 2027" }],
  },
  {
    id: "pimpernel", naam: "Pimpernel", soort: "Motorjacht", vorm: "motorjacht", lengte: 12, haven: "Sneek", waarde: 145000, premie: 62, eigenRisico: 250,
    dekking: [{ naam: "Schade aan het schip", aan: true }, { naam: "Aansprakelijkheid", aan: true }, { naam: "Hulp onderweg", aan: true }, { naam: "Inboedel aan boord", aan: false }],
    keuringen: [{ naam: "Brandblussers", tot: "8 maart 2028" }, { naam: "Gasinstallatie", tot: "8 maart 2028" }],
  },
];
const STAPPEN = ["Gemeld", "Expert kijkt", "Herstel", "Uitbetaald"];
const BEGIN: Schade[] = [
  { nr: "S-1042", schip: "noorderzon", wat: "Boegschroef geraakt in sluis", datum: "2 december 2026", stap: 1 },
  { nr: "S-0988", schip: "zilvermeeuw", wat: "Gebarsten ruit stuurboord", datum: "19 augustus 2026", stap: 3 },
];
const SOORTEN = ["Aanvaring", "Brand", "Storm", "Motor", "Diefstal", "Iets anders"];
const euro = (n: number) => `€ ${n.toLocaleString("nl-NL")}`;

/** Silhouet met de waterlijn op y = 0. De breedte volgt (gedempt) de lengte van het schip. */
function Silhouet({ vorm }: { vorm: Schip["vorm"] }) {
  if (vorm === "vracht") return (
    <g><path d="M-150 -20 L146 -20 Q156 -8 142 14 L-140 14 Q-150 4 -150 -20Z" /><path d="M-138 -20 v-36 h44 v36z M-130 -56 v-10 h28 v10z" /><path d="M-82 -20 v-11 h202 v11z" opacity=".72" /><path d="M-116 -66 v-20" stroke="currentColor" strokeWidth="3" /><path d="M-131 -49 h30 v10 h-30z" fill="#fff" opacity=".75" /></g>
  );
  if (vorm === "rondvaart") return (
    <g><path d="M-82 -14 L80 -14 Q88 -4 76 12 L-74 12 Q-82 4 -82 -14Z" /><path d="M-68 -14 v-24 h116 l14 24z" /><path d="M-60 -32 h22 v12 h-22z M-32 -32 h22 v12 h-22z M-4 -32 h22 v12 h-22z M24 -32 h18 l7 12 h-25z" fill="#fff" opacity=".75" /></g>
  );
  return (
    <g><path d="M-44 -12 L50 -16 Q40 8 28 10 L-40 10 Q-45 0 -44 -12Z" /><path d="M-30 -13 v-16 h28 l20 15z M-24 -29 v-9 h20 v9z" /><path d="M-24 -25 h20 l10 9 h-30z" fill="#fff" opacity=".75" /></g>
  );
}

const PLEK = { noorderzon: 235, zilvermeeuw: 560, pimpernel: 800 } as Record<string, number>;

export default function ScheepsDashboard() {
  const [id, zetId] = useState("noorderzon");
  const [schades, zetSchades] = useState(BEGIN);
  const [geregeld, zetGeregeld] = useState<string[]>([]);
  const [soort, zetSoort] = useState("");
  const [tekst, zetTekst] = useState("");
  const [klaar, zetKlaar] = useState("");
  const venster = useRef<HTMLDialogElement>(null);

  const s = SCHEPEN.find((x) => x.id === id)!;
  const eigenSchades = schades.filter((x) => x.schip === id);
  const open = schades.filter((x) => x.stap < 3).length;
  const actieVan = (x: Schip) => x.keuringen.filter((k) => k.actie && !geregeld.includes(x.id + k.naam)).length;
  const acties = SCHEPEN.reduce((n, x) => n + actieVan(x), 0);
  const totaal = SCHEPEN.reduce((n, x) => n + x.premie, 0);

  const meld = () => {
    if (!soort) return;
    const nr = `S-${1043 + schades.length - BEGIN.length}`;
    zetSchades([{ nr, schip: id, wat: tekst.trim() ? `${soort}: ${tekst.trim()}` : soort, datum: "Vandaag", stap: 0 }, ...schades]);
    zetKlaar(nr);
  };
  const openMelding = () => { zetSoort(""); zetTekst(""); zetKlaar(""); venster.current?.showModal(); };

  return (
    <div className="bg-[#E8F1F0] pb-20 text-[#0A2A33]">
      <div className="bg-[#0B3B46] text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-4 md:px-8">
          <p className="font-sora flex items-center gap-2.5 text-lg font-bold"><Anchor className="h-5 w-5" aria-hidden />Uw logo</p>
          <p className="font-lato text-[15px] text-white/80">Ingelogd als familie Van Voorbeeld</p>
        </div>
      </div>

      <section className="overflow-hidden bg-gradient-to-b from-[#CFE3E4] to-[#F2E6CF]" aria-labelledby="vloot">
        <div className="mx-auto max-w-6xl px-5 pt-10 md:px-8 md:pt-14">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <h1 id="vloot" className="font-sora text-[clamp(2rem,5vw,3.4rem)] font-extrabold leading-[1.05] tracking-[-0.03em]">Goedemorgen. Uw vloot is verzekerd.</h1>
              <p className="font-lato mt-3 text-lg">{SCHEPEN.length} schepen, samen {euro(totaal)} premie per maand. {open === 1 ? "Er loopt 1 schade." : `Er lopen ${open} schades.`} {acties ? `${acties} keuring verloopt binnenkort.` : "Alle keuringen zijn geregeld."}</p>
            </div>
            <button type="button" onClick={openMelding} className="font-lato inline-flex min-h-[56px] items-center gap-2.5 rounded-xl bg-[#C8321F] px-7 text-lg font-bold text-white hover:bg-[#A92716]"><LifeBuoy className="h-5 w-5" aria-hidden />Schade melden</button>
          </div>
        </div>
        {/* De vloot op het water. Op een smal scherm staan dezelfde schepen als knoppen eronder. */}
        <svg viewBox="0 0 960 190" className="mt-4 block w-full" aria-hidden="true">
          <path d="M0 128 Q60 118 120 128 T240 128 T360 128 T480 128 T600 128 T720 128 T840 128 T960 128 V190 H0Z" fill="#7FB0B4" />
          {SCHEPEN.map((x) => (
            <g key={x.id} transform={`translate(${PLEK[x.id]} 130)`} onClick={() => zetId(x.id)} className="cursor-pointer transition-colors" fill="currentColor" style={{ color: x.id === id ? "#0B3B46" : "#5B858C" }}>
              <rect x={x.vorm === "vracht" ? -165 : -95} y="-100" width={x.vorm === "vracht" ? 330 : 190} height="130" fill="transparent" />
              <Silhouet vorm={x.vorm} />
              {actieVan(x) > 0 && <circle cx={x.vorm === "vracht" ? -116 : 0} cy={x.vorm === "vracht" ? -92 : -58} r="9" fill="#C8321F" stroke="#fff" strokeWidth="3" />}
            </g>
          ))}
          <path d="M0 142 Q60 132 120 142 T240 142 T360 142 T480 142 T600 142 T720 142 T840 142 T960 142 V190 H0Z" fill="#0B3B46" opacity=".88" />
        </svg>
      </section>

      <div className="bg-[#1F4B56] text-white">
        <div className="mx-auto grid max-w-6xl gap-2 px-5 py-4 sm:grid-cols-3 md:px-8" role="group" aria-label="Kies een schip">
          {SCHEPEN.map((x) => (
            <button key={x.id} type="button" aria-pressed={x.id === id} onClick={() => zetId(x.id)} className="flex min-h-[64px] items-center justify-between gap-3 rounded-xl px-5 py-3 text-left hover:bg-white/10 aria-pressed:bg-white aria-pressed:text-[#0A2A33]">
              <span><span className="font-sora block text-lg font-bold">{x.naam}</span><span className="font-lato block text-[15px] opacity-85">{x.soort}, {x.lengte} meter</span></span>
              {actieVan(x) > 0 && <span className="font-lato rounded-full bg-[#C8321F] px-3 py-1 text-sm font-bold text-white">Actie</span>}
            </button>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-8 grid max-w-6xl gap-6 px-5 md:px-8 lg:grid-cols-[1.25fr_1fr]">
        <section className="rounded-2xl bg-white p-6 md:p-8" aria-labelledby="polis">
          <h2 id="polis" className="font-sora flex items-center gap-2.5 text-2xl font-bold"><ShieldCheck className="h-6 w-6 text-[#15724A]" aria-hidden />Polis van de {s.naam}</h2>
          <dl className="font-lato mt-6 grid grid-cols-2 gap-x-6 gap-y-5">
            {[["Verzekerd voor", euro(s.waarde)], ["Premie per maand", euro(s.premie)], ["Eigen risico", euro(s.eigenRisico)], ["Thuishaven", s.haven]].map(([k, w]) => <div key={k}><dt className="text-[15px] text-[#48656C]">{k}</dt><dd className="font-sora mt-0.5 text-xl font-bold tabular-nums md:text-2xl">{w}</dd></div>)}
          </dl>
          <h3 className="font-sora mt-8 text-lg font-bold">Wat is verzekerd?</h3>
          <ul className="font-lato mt-2 divide-y divide-[#D8E5E4]">
            {s.dekking.map((d) => <li key={d.naam} className="flex items-center justify-between gap-4 py-3 text-[17px]"><span>{d.naam}</span>{d.aan ? <span className="flex items-center gap-1.5 font-bold text-[#15724A]"><Check className="h-5 w-5" aria-hidden />Verzekerd</span> : <span className="text-[#48656C]">Niet verzekerd</span>}</li>)}
          </ul>
        </section>

        <section className="rounded-2xl bg-white p-6 md:p-8" aria-labelledby="keuring">
          <h2 id="keuring" className="font-sora flex items-center gap-2.5 text-2xl font-bold"><CalendarClock className="h-6 w-6" aria-hidden />Keuringen</h2>
          <ul className="mt-4 space-y-3">
            {s.keuringen.map((k) => {
              const sleutel = s.id + k.naam, nodig = k.actie && !geregeld.includes(sleutel);
              return (
                <li key={k.naam} className={`font-lato rounded-xl p-4 ${nodig ? "bg-[#FBE9E6]" : "bg-[#EEF5F4]"}`}>
                  <p className="text-[17px] font-bold">{k.naam}</p>
                  <p>{k.actie && !nodig ? "Afspraak aangevraagd" : `Geldig tot ${k.tot}`}</p>
                  {nodig && <button type="button" onClick={() => zetGeregeld([...geregeld, sleutel])} className="mt-3 min-h-[44px] rounded-lg bg-[#0B3B46] px-5 font-bold text-white hover:bg-[#155362]">Keuring aanvragen</button>}
                </li>
              );
            })}
          </ul>
        </section>

        <section className="rounded-2xl bg-white p-6 md:p-8 lg:col-span-2" aria-labelledby="schade">
          <h2 id="schade" className="font-sora flex items-center gap-2.5 text-2xl font-bold"><FileText className="h-6 w-6" aria-hidden />Schade aan de {s.naam}</h2>
          {eigenSchades.length === 0 && <p className="font-lato mt-4 text-[17px]">Geen schade gemeld. Behouden vaart.</p>}
          <ul className="divide-y divide-[#D8E5E4]">
            {eigenSchades.map((x) => (
              <li key={x.nr} className="py-6 last:pb-0">
                <div className="font-lato flex flex-wrap items-baseline justify-between gap-x-6"><p className="text-lg font-bold">{x.wat}</p><p className="text-[#48656C]">{x.nr}, {x.datum.toLowerCase()}</p></div>
                <ol className="mt-5 grid grid-cols-4">
                  {STAPPEN.map((st, i) => (
                    <li key={st} aria-current={i === x.stap ? "step" : undefined} className="font-lato relative text-center text-[14px] md:text-base">
                      {i > 0 && <span className={`absolute right-1/2 top-[13px] h-1 w-full ${i <= x.stap ? "bg-[#15724A]" : "bg-[#D8E5E4]"}`} aria-hidden />}
                      <span className={`relative z-10 mx-auto flex h-[30px] w-[30px] items-center justify-center rounded-full border-4 border-white ${i <= x.stap ? "bg-[#15724A] text-white" : "bg-[#C4D6D5]"}`} aria-hidden>{i <= x.stap && <Check className="h-3.5 w-3.5" />}</span>
                      <span className={`mt-1 block ${i === x.stap ? "font-bold" : "text-[#48656C]"}`}>{st}</span>
                    </li>
                  ))}
                </ol>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <dialog ref={venster} aria-labelledby="meld-kop" className="m-auto w-[min(560px,calc(100vw-32px))] rounded-2xl bg-white p-6 text-[#0A2A33] backdrop:bg-[#0A2A33]/70 md:p-8">
        {klaar ? (
          <div role="status">
            <h2 id="meld-kop" className="font-sora text-2xl font-bold">Uw melding staat erin</h2>
            <p className="font-lato mt-3 text-[17px]">Nummer {klaar}, voor de {s.naam}. U volgt de schade stap voor stap in uw overzicht. Dit is een voorbeeld, dus er is niets verstuurd.</p>
            <button type="button" onClick={() => venster.current?.close()} className="font-lato mt-6 min-h-[52px] w-full rounded-xl bg-[#0B3B46] font-bold text-white hover:bg-[#155362]">Bekijk de melding</button>
          </div>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); meld(); }}>
            <h2 id="meld-kop" className="font-sora text-2xl font-bold">Schade melden voor de {s.naam}</h2>
            <fieldset className="font-lato mt-5"><legend className="mb-2 font-bold">Wat is er gebeurd?</legend>
              <div className="grid grid-cols-2 gap-2">{SOORTEN.map((x) => <label key={x} className="flex min-h-[52px] cursor-pointer items-center gap-2.5 rounded-xl border-2 border-[#C4D6D5] px-4 font-semibold has-checked:border-[#0B3B46] has-checked:bg-[#E8F1F0]"><input type="radio" name="soort" required checked={soort === x} onChange={() => zetSoort(x)} className="h-5 w-5 accent-[#0B3B46]" />{x}</label>)}</div>
            </fieldset>
            <label className="font-lato mt-5 block"><span className="mb-1.5 block font-bold">Korte uitleg (mag leeg blijven)</span><textarea value={tekst} onChange={(e) => zetTekst(e.target.value)} maxLength={90} rows={2} className="w-full rounded-xl border-2 border-[#C4D6D5] p-3 text-[17px]" /></label>
            <div className="font-lato mt-6 grid gap-2 sm:grid-cols-2"><button type="button" onClick={() => venster.current?.close()} className="min-h-[52px] rounded-xl border-2 border-[#C4D6D5] font-bold hover:bg-[#E8F1F0]">Annuleren</button><button type="submit" className="min-h-[52px] rounded-xl bg-[#C8321F] font-bold text-white hover:bg-[#A92716]">Melden</button></div>
          </form>
        )}
      </dialog>
    </div>
  );
}
