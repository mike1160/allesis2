import type { Metadata } from "next";
import { Clock, MapPin, Users } from "lucide-react";
import FotoAchtergrond from "@/components/FotoAchtergrond";
import FotoMetBron from "@/components/FotoMetBron";
import DemoBalk, { DEMO_METADATA } from "@/components/particulier/DemoBalk";
import { AgendaKnop, DemoFormulier } from "@/components/particulier/DemoOnderdelen";
import { FOTOS } from "@/lib/fotos";

export const metadata: Metadata = {
  title: "Voorbeeld: in memoriam-website",
  description: "Voorbeeld van een herinneringswebsite na een overlijden, met uitvaartgegevens, aanmeldlijst en herinneringskalender.",
  ...DEMO_METADATA,
};

const KALENDER = [
  { titel: "Verjaardag van Jo", datum: "1941-05-14", label: "14 mei", tekst: "Ze zou dan altijd appeltaart bakken." },
  { titel: "Sterfdag van Jo", datum: "2026-11-28", label: "28 november", tekst: "Een moment om samen aan haar te denken." },
  { titel: "Trouwdag Jo en Henk", datum: "1964-08-22", label: "22 augustus", tekst: "60 jaar getrouwd geweest." },
];

const HOOFDSTUKKEN = [
  ["1941 – 1960", "Jeugd aan de rivier", "Jo groeide op als oudste van vijf in een dorp aan de Lek. Ze leerde zwemmen in de uiterwaarden en fietste elke dag twaalf kilometer naar school."],
  ["1960 – 1990", "Henk, de kinderen en de winkel", "Op een dansavond ontmoette ze Henk. Samen runden ze dertig jaar de bloemenwinkel in de Dorpsstraat. Geen bruiloft in het dorp zonder Jo's boeketten."],
  ["1990 – 2026", "Oma Jo", "Zeven kleinkinderen, drie achterkleinkinderen. Haar keukentafel was het middelpunt van de familie, en haar tuin het mooiste van de straat."],
];

const CONDOLEANCES = [
  ["Familie Bakker, buren", "Wat zullen we uw zwaai vanaf het tuinhek missen. Veel sterkte allemaal."],
  ["Marieke (kleindochter)", "Oma, dank je voor alle woensdagmiddagen. Ik bak je appeltaart verder."],
  ["Oud-klanten bloemenwinkel", "Ons bruidsboeket was van Jo. Na 40 jaar hangt het nog gedroogd aan de muur."],
];

export default function InMemoriamDemo() {
  return (
    <div className="bg-[#f7f5f2] pt-[4.25rem] text-[#2d2a26]">
      <DemoBalk thema="In memoriam-website" themaHref="/particulier/in-memoriam-website" />

      <header className="relative overflow-hidden bg-[#1f1d1a] px-6 py-24 text-center text-white md:py-32">
        <FotoAchtergrond foto={FOTOS.kaars} prioriteit sterkte="midden" />
        <div className="relative mx-auto max-w-2xl">
          <p className="font-lato text-sm uppercase tracking-[0.3em] text-white/60">In liefdevolle herinnering</p>
          <h1 className="mt-5 font-serif text-[clamp(2.6rem,7vw,4.8rem)] leading-tight">Johanna (Jo) de Vries</h1>
          <p className="mt-4 font-serif text-xl text-white/80">14 mei 1941 · 28 november 2026</p>
          <p className="font-lato mx-auto mt-6 max-w-lg text-lg italic leading-relaxed text-white/75">
            “Zolang er bloemen bloeien, ben je bij ons.”
          </p>
        </div>
      </header>

      <section className="px-6 py-16 md:px-10">
        <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[1fr_1.1fr]">
          <div className="rounded-3xl bg-white p-7 shadow-sm md:p-9">
            <h2 className="font-serif text-3xl">Afscheid</h2>
            <ul className="font-lato mt-6 space-y-4 text-[16px]">
              <li className="flex gap-3"><Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#8a7560]" aria-hidden /><span><strong>Vrijdag 4 december 2026</strong><br />Afscheidsdienst om 13.30 uur, condoleren vanaf 13.00 uur</span></li>
              <li className="flex gap-3"><MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#8a7560]" aria-hidden /><span><strong>Aula De Stilte</strong><br />Voorbeeldweg 1, Voorbeeldstad · <span className="underline">route</span></span></li>
              <li className="flex gap-3"><Users className="mt-0.5 h-5 w-5 shrink-0 text-[#8a7560]" aria-hidden /><span>Na afloop koffie en een broodje in de ontvangstruimte</span></li>
            </ul>
            <p className="font-lato mt-6 text-sm text-[#6b6157]">In plaats van bloemen: een gift aan het hospice is welkom.</p>
          </div>
          <div className="rounded-3xl bg-[#ece7e0] p-7 md:p-9">
            <h2 className="font-serif text-3xl">Aanwezig zijn</h2>
            <p className="font-lato mt-2 text-[#6b6157]">Zo weet de familie op hoeveel mensen ze kan rekenen. Aanmeldingen zijn alleen zichtbaar voor de familie.</p>
            <div className="mt-6">
              <DemoFormulier
                accent="#5c4b3b"
                knop="Ik ben erbij"
                bedankt="Dank u wel voor uw aanmelding. De familie stelt het zeer op prijs."
                velden={[
                  { naam: "naam", label: "Naam" },
                  { naam: "aantal", label: "Aantal personen", opties: ["1", "2", "3", "4", "5 of meer"] },
                  { naam: "koffie", label: "Blijft u voor de koffie?", opties: ["Ja", "Nee"] },
                ]}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-16 md:px-10">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-center font-serif text-4xl">Het leven van Jo</h2>
          <ol className="mt-10 space-y-10 border-l-2 border-[#d9cfc3] pl-8">
            {HOOFDSTUKKEN.map(([jaren, titel, tekst]) => (
              <li key={titel} className="relative">
                <span className="absolute -left-[41px] top-1.5 h-4 w-4 rounded-full border-4 border-white bg-[#8a7560]" aria-hidden />
                <p className="font-lato text-sm font-bold uppercase tracking-wider text-[#8a7560]">{jaren}</p>
                <h3 className="mt-1 font-serif text-2xl">{titel}</h3>
                <p className="font-lato mt-2 text-lg leading-relaxed text-[#4a443d]">{tekst}</p>
              </li>
            ))}
          </ol>
          <FotoMetBron foto={FOTOS.bloemen} className="mt-12" imgClassName="aspect-[16/8] rounded-3xl" />
        </div>
      </section>

      <section className="px-6 py-16 md:px-10">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-serif text-4xl">Herinneringskalender</h2>
          <p className="font-lato mt-2 text-[#6b6157]">Dagen om samen aan Jo te denken. Zet ze met één klik in uw eigen agenda; u krijgt elk jaar een herinnering.</p>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {KALENDER.map((k) => (
              <li key={k.titel} className="rounded-2xl bg-white p-6 shadow-sm">
                <p className="font-serif text-3xl text-[#5c4b3b]">{k.label}</p>
                <p className="font-lato mt-1 font-bold">{k.titel}</p>
                <p className="font-lato mt-1 text-sm text-[#6b6157]">{k.tekst}</p>
                <AgendaKnop titel={k.titel} datum={k.datum} omschrijving={k.tekst} className="mt-4 text-[#5c4b3b]" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white px-6 py-16 md:px-10">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-serif text-4xl">Condoleances</h2>
          <ul className="mt-8 space-y-4">
            {CONDOLEANCES.map(([van, tekst]) => (
              <li key={van} className="rounded-2xl bg-[#f7f5f2] p-6">
                <p className="font-lato leading-relaxed text-[#4a443d]">{tekst}</p>
                <p className="font-lato mt-2 text-sm font-bold text-[#8a7560]">— {van}</p>
              </li>
            ))}
          </ul>
          <div className="mt-8 rounded-2xl border border-[#d9cfc3] p-6">
            <p className="font-serif text-xl">Schrijf een bericht</p>
            <p className="font-lato mt-1 text-sm text-[#6b6157]">Berichten verschijnen nadat de familie ze heeft gelezen.</p>
            <div className="mt-4">
              <DemoFormulier
                accent="#5c4b3b"
                knop="Plaats bericht"
                bedankt="Dank u wel. Uw bericht verschijnt zodra de familie het heeft gelezen."
                velden={[
                  { naam: "naam", label: "Uw naam" },
                  { naam: "bericht", label: "Uw bericht" },
                ]}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
