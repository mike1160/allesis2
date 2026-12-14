import type { Metadata } from "next";
import { Check, Clock } from "lucide-react";
import FotoAchtergrond from "@/components/FotoAchtergrond";
import DemoBalk, { DEMO_METADATA } from "@/components/particulier/DemoBalk";
import { FOTOS } from "@/lib/fotos";

export const metadata: Metadata = {
  title: "Voorbeeld: loterijpot-pagina",
  description: "Voorbeeld van een pagina voor een loterijpot met collega's: deelnemers, inleg, trekkingen en winst.",
  ...DEMO_METADATA,
};

const INLEG_PP = 10;
const DEELNEMERS = [
  { naam: "Anouk", betaald: true },
  { naam: "Bas", betaald: true },
  { naam: "Chantal", betaald: true },
  { naam: "Dennis", betaald: false },
  { naam: "Esra", betaald: true },
  { naam: "Frank", betaald: true },
  { naam: "Gwen", betaald: true },
  { naam: "Hakim", betaald: true },
];

/** Inleg en winst per maand (hele pot). */
const MAANDEN = [
  { maand: "jul", inleg: 80, winst: 0 },
  { maand: "aug", inleg: 80, winst: 15 },
  { maand: "sep", inleg: 80, winst: 0 },
  { maand: "okt", inleg: 80, winst: 120 },
  { maand: "nov", inleg: 80, winst: 10 },
  { maand: "dec", inleg: 70, winst: 0 },
];

const TREKKINGEN = [
  { datum: "10 dec", uitslag: "Geen prijs", bedrag: 0 },
  { datum: "10 nov", uitslag: "1 lot: kleine prijs", bedrag: 10 },
  { datum: "10 okt", uitslag: "2 loten: prijs", bedrag: 120 },
  { datum: "10 sep", uitslag: "Geen prijs", bedrag: 0 },
];

const euro = (n: number) => `€ ${n.toLocaleString("nl-NL")}`;

export default function LoterijpotDemo() {
  const totaalInleg = MAANDEN.reduce((s, m) => s + m.inleg, 0);
  const totaalWinst = MAANDEN.reduce((s, m) => s + m.winst, 0);
  const trekkingen = MAANDEN.length;
  const metPrijs = MAANDEN.filter((m) => m.winst > 0).length;
  const max = Math.max(...MAANDEN.flatMap((m) => [m.inleg, m.winst]));

  return (
    <div className="bg-[#f3f5fb] pt-[4.25rem] text-[#1d2340]">
      <DemoBalk thema="Loterijpot-pagina" themaHref="/particulier/loterijpot-pagina" />

      <header className="relative overflow-hidden bg-[#1d2340] px-6 py-20 text-white md:px-10 md:py-24">
        <FotoAchtergrond foto={FOTOS.loterij} prioriteit />
        <div className="relative mx-auto max-w-5xl">
          <p className="font-lato text-sm uppercase tracking-[0.25em] text-white/65">Loterijpot</p>
          <h1 className="font-sora mt-3 text-[clamp(2.4rem,6vw,4.2rem)] font-bold leading-tight">Afdeling Inkoop speelt mee</h1>
          <p className="font-lato mt-3 text-lg text-white/80">8 collega&apos;s · {euro(INLEG_PP)} per persoon per maand · 1 trekking per maand</p>
        </div>
      </header>

      <section className="px-6 py-12 md:px-10">
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-4 md:grid-cols-4">
          {[
            ["Gespeeld", `${trekkingen} trekkingen`],
            ["Prijs gevallen", `${metPrijs} van ${trekkingen} keer`],
            ["Totale inleg", euro(totaalInleg)],
            ["Totale winst", euro(totaalWinst)],
          ].map(([l, w]) => (
            <div key={l} className="rounded-2xl bg-white p-5 shadow-sm">
              <p className="font-lato text-xs font-bold uppercase tracking-wider text-[#6b7393]">{l}</p>
              <p className="font-sora mt-1 text-2xl font-bold">{w}</p>
            </div>
          ))}
        </div>
        <p className="font-lato mx-auto mt-4 max-w-5xl text-sm text-[#6b7393]">
          Eerlijk overzicht: in zes maanden {euro(totaalInleg)} ingelegd en {euro(totaalWinst)} gewonnen ({Math.round((totaalWinst / totaalInleg) * 100)}% terug). Gezellig, maar geen manier om geld te verdienen.
        </p>
      </section>

      <section className="px-6 pb-12 md:px-10">
        <div className="mx-auto max-w-5xl rounded-3xl bg-white p-6 shadow-sm md:p-8">
          <h2 className="font-sora text-xl font-bold">Inleg en winst per maand</h2>
          <div className="mt-6 flex h-48 items-end gap-3 md:gap-6" role="img" aria-label="Staafdiagram van inleg en winst per maand">
            {MAANDEN.map((m) => (
              <div key={m.maand} className="flex flex-1 flex-col items-center gap-2">
                <div className="flex h-40 w-full items-end justify-center gap-1">
                  <div className="w-1/2 max-w-6 rounded-t bg-[#6b7393]/40" style={{ height: `${(m.inleg / max) * 100}%` }} title={`Inleg ${euro(m.inleg)}`} />
                  <div className="w-1/2 max-w-6 rounded-t bg-[#f4a259]" style={{ height: `${Math.max(2, (m.winst / max) * 100)}%` }} title={`Winst ${euro(m.winst)}`} />
                </div>
                <span className="font-lato text-xs text-[#6b7393]">{m.maand}</span>
              </div>
            ))}
          </div>
          <p className="font-lato mt-4 flex gap-5 text-xs text-[#6b7393]">
            <span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded-sm bg-[#6b7393]/40" /> Inleg</span>
            <span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded-sm bg-[#f4a259]" /> Winst</span>
          </p>
        </div>
      </section>

      <section className="px-6 pb-16 md:px-10">
        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
          <div className="rounded-3xl bg-white p-6 shadow-sm md:p-8">
            <h2 className="font-sora text-xl font-bold">Deelnemers december</h2>
            <ul className="mt-4 divide-y divide-slate-100">
              {DEELNEMERS.map((d) => (
                <li key={d.naam} className="font-lato flex items-center justify-between py-2.5">
                  {d.naam}
                  {d.betaald ? (
                    <span className="inline-flex items-center gap-1 text-sm text-emerald-700"><Check className="h-4 w-4" aria-hidden /> betaald</span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-sm text-amber-700"><Clock className="h-4 w-4" aria-hidden /> nog niet</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl bg-white p-6 shadow-sm md:p-8">
            <h2 className="font-sora text-xl font-bold">Laatste trekkingen</h2>
            <ul className="mt-4 divide-y divide-slate-100">
              {TREKKINGEN.map((t) => (
                <li key={t.datum} className="font-lato flex items-center justify-between py-2.5">
                  <span><span className="text-[#6b7393]">{t.datum}</span> · {t.uitslag}</span>
                  <span className={t.bedrag ? "font-bold text-[#c46a1d]" : "text-[#6b7393]"}>{euro(t.bedrag)}</span>
                </li>
              ))}
            </ul>
            <p className="font-lato mt-5 rounded-xl bg-[#f3f5fb] p-4 text-sm">
              <strong>Verdeling oktober:</strong> {euro(120)} gedeeld door 8 = {euro(15)} per deelnemer.
            </p>
          </div>
        </div>
        <div className="mx-auto mt-6 max-w-5xl rounded-3xl bg-[#1d2340] p-6 text-white md:p-8">
          <h2 className="font-sora text-xl font-bold">Speelreglement van de pot</h2>
          <ul className="font-lato mt-3 list-disc space-y-1 pl-5 text-white/80">
            <li>Inleg vóór de 5e van de maand; wie niet betaald heeft, speelt die maand niet mee.</li>
            <li>Prijzen worden gelijk verdeeld onder de deelnemers van die maand.</li>
            <li>Prijzen boven € 500 storten we binnen een week door, kleinere prijzen gaan naar de volgende inleg.</li>
          </ul>
        </div>
        <p className="font-lato mx-auto mt-6 max-w-5xl text-xs text-[#6b7393]">
          Deze pagina is een administratie, geen kansspel. Loten koopt u bij een vergunde loterij. Speel bewust, 18+. Hulp of advies: loketkansspel.nl.
        </p>
      </section>
    </div>
  );
}
