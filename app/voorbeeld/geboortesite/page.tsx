import type { Metadata } from "next";
import { Lock, Mail } from "lucide-react";
import FotoAchtergrond from "@/components/FotoAchtergrond";
import DemoBalk, { DEMO_METADATA } from "@/components/particulier/DemoBalk";
import { Tijdlijn } from "@/components/particulier/DemoOnderdelen";
import { FOTOS } from "@/lib/fotos";

export const metadata: Metadata = {
  title: "Voorbeeld: geboorte- en opgroeisite",
  description: "Voorbeeld van een eigen website voor een kind, van geboorte tot 21 jaar.",
  ...DEMO_METADATA,
};

const WEKEN = [
  { wanneer: "Week 1", titel: "Welkom thuis", tekst: "De eerste nachten samen. Opa en oma kwamen met soep en een gebreide deken." },
  { wanneer: "Week 2", titel: "Eerste wandeling", tekst: "Een rondje door het park, Noor sliep de hele weg." },
  { wanneer: "Week 3", titel: "Hoi broer!", tekst: "Grote broer Mats mocht haar voor het eerst vasthouden." },
  { wanneer: "Week 6", titel: "Eerste echte lachje", tekst: "Om 7.12 uur, naar papa. We hebben het op video!" },
  { wanneer: "Week 8", titel: "Consultatiebureau", tekst: "4,9 kg en 57 cm. Precies zoals het hoort." },
  { wanneer: "Week 9" },
];
const MAANDEN = [
  { wanneer: "4 maanden", titel: "Omrollen", tekst: "Van rug naar buik, en meteen heel trots." },
  { wanneer: "6 maanden", titel: "Eerste hapjes", tekst: "Pompoen: een succes. Broccoli: nog even niet." },
  { wanneer: "9 maanden", titel: "Kruipen", tekst: "Nu is geen kastje meer veilig." },
  { wanneer: "12 maanden", titel: "Eerste verjaardag", tekst: "Taart met de handjes, natuurlijk." },
  { wanneer: "15 maanden" },
  { wanneer: "18 maanden" },
];
const JAREN = [
  { wanneer: "2 jaar" },
  { wanneer: "4 jaar", titel: "Naar school" },
  { wanneer: "6 jaar", titel: "Zwemdiploma A" },
  { wanneer: "12 jaar", titel: "Naar de middelbare school" },
  { wanneer: "18 jaar", titel: "Volwassen" },
  { wanneer: "21 jaar", titel: "De site wordt van jou, Noor" },
];

/** Groeicurve (lengte in cm) voor de grafiek. */
const GROEI = [50, 54, 57, 61, 64, 67, 70, 72, 74];

export default function GeboortesiteDemo() {
  const max = 80;
  const min = 45;
  const punten = GROEI.map((v, i) => `${(i / (GROEI.length - 1)) * 300},${120 - ((v - min) / (max - min)) * 120}`).join(" ");
  return (
    <div className="bg-[#f6f1ea] pt-[4.25rem] text-[#293241]">
      <DemoBalk thema="Geboortesite" themaHref="/particulier/geboortesite-kind-0-tot-21" />

      <header className="relative overflow-hidden bg-[#293241] px-6 py-24 text-center text-white md:py-32">
        <FotoAchtergrond foto={FOTOS.baby} prioriteit sterkte="midden" />
        <div className="relative mx-auto max-w-2xl">
          <p className="font-lato inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-bold">
            <Lock className="h-3.5 w-3.5" aria-hidden /> Afgeschermd voor familie en vrienden
          </p>
          <h1 className="font-sora mt-6 text-[clamp(3rem,10vw,6rem)] font-bold leading-none">Noor</h1>
          <p className="font-lato mt-4 text-lg text-white/85">Geboren op 3 maart 2026 om 04.17 uur</p>
          <div className="font-lato mx-auto mt-8 grid max-w-md grid-cols-3 gap-3 text-sm">
            {[["3.420", "gram"], ["51", "cm"], ["♡", "welkom"]].map(([a, b]) => (
              <div key={b} className="rounded-2xl bg-white/12 px-3 py-4 backdrop-blur">
                <p className="font-sora text-2xl font-bold">{a}</p>
                <p className="text-white/75">{b}</p>
              </div>
            ))}
          </div>
        </div>
      </header>

      <section className="px-6 py-16 md:px-10">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-sora text-3xl font-bold">Noor groeit op</h2>
          <p className="font-lato mt-2 text-slate-600">Het eerste jaar per week, daarna per maand en vanaf 2 jaar per jaar. Tot haar 21e.</p>
          <div className="mt-8">
            <Tijdlijn
              groepen={[
                { id: "weken", label: "Weken", items: WEKEN },
                { id: "maanden", label: "Maanden", items: MAANDEN },
                { id: "jaren", label: "Jaren 2-21", items: JAREN },
              ]}
            />
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-16 md:px-10">
        <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-2 md:items-center">
          <div>
            <h2 className="font-sora text-3xl font-bold">Groeicurve</h2>
            <p className="font-lato mt-2 text-slate-600">Lengte in centimeters, het eerste jaar. Gewicht kan er ook bij.</p>
          </div>
          <figure className="rounded-2xl bg-[#f6f1ea] p-6">
            <svg viewBox="-10 -10 320 140" className="w-full" role="img" aria-label="Groeicurve van 50 naar 74 centimeter in het eerste jaar">
              <polyline points={punten} fill="none" stroke="#e07a5f" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              {GROEI.map((v, i) => (
                <circle key={i} cx={(i / (GROEI.length - 1)) * 300} cy={120 - ((v - min) / (max - min)) * 120} r="4" fill="#3d5a80" />
              ))}
            </svg>
            <figcaption className="font-lato mt-2 flex justify-between text-xs text-slate-500"><span>geboorte · 50 cm</span><span>1 jaar · 74 cm</span></figcaption>
          </figure>
        </div>
      </section>

      <section className="px-6 py-16 md:px-10">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-sora text-3xl font-bold">Brieven voor later</h2>
          <p className="font-lato mt-2 text-slate-600">Berichten die Noor pas leest als ze groot is.</p>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {[
              ["Van oma Ria", "Lieve Noor, toen ik je voor het eerst vasthield, kneep je in mijn vinger en liet je niet meer los…", "Te openen op je 18e verjaardag"],
              ["Van papa en mama", "Je bent nu drie weken oud en het huis is nog nooit zo stil en zo vol tegelijk geweest…", "Te openen op je 21e verjaardag"],
            ].map(([van, tekst, wanneer]) => (
              <article key={van} className="rounded-2xl border border-[#3d5a80]/15 bg-white p-6">
                <p className="font-lato flex items-center gap-2 text-sm font-bold text-[#3d5a80]"><Mail className="h-4 w-4" aria-hidden /> {van}</p>
                <p className="font-lato mt-3 italic leading-relaxed text-slate-600">“{tekst}”</p>
                <p className="font-lato mt-3 text-xs text-[#e07a5f]">{wanneer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
