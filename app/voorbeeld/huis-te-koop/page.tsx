import type { Metadata } from "next";
import { Bath, BedDouble, Calendar, ExternalLink, Leaf, MapPin, QrCode, Ruler, Trees } from "lucide-react";
import FotoAchtergrond from "@/components/FotoAchtergrond";
import FotoMetBron from "@/components/FotoMetBron";
import DemoBalk, { DEMO_METADATA } from "@/components/particulier/DemoBalk";
import { DemoFormulier } from "@/components/particulier/DemoOnderdelen";
import { FOTOS } from "@/lib/fotos";

export const metadata: Metadata = {
  title: "Voorbeeld: huis te koop-website",
  description: "Voorbeeld van een eigen website voor een woning die te koop staat, naast Funda.",
  ...DEMO_METADATA,
};

const KENMERKEN = [
  { icon: Ruler, label: "Woonoppervlak", waarde: "132 m²" },
  { icon: Trees, label: "Perceel", waarde: "210 m²" },
  { icon: BedDouble, label: "Slaapkamers", waarde: "4" },
  { icon: Bath, label: "Badkamers", waarde: "2" },
  { icon: Leaf, label: "Energielabel", waarde: "A" },
  { icon: Calendar, label: "Bouwjaar", waarde: "1934" },
];

const BUURT = [
  ["Basisschool", "4 min lopen"],
  ["Supermarkt", "6 min lopen"],
  ["Station", "8 min fietsen"],
  ["Strand", "20 min fietsen"],
  ["Park", "2 min lopen"],
  ["Sportclub", "5 min fietsen"],
];

export default function HuisTeKoopDemo() {
  return (
    <div className="bg-[#faf7f2] pt-(--kop) text-[#2b2118]">
      <DemoBalk thema="Huis te koop-website" themaHref="/particulier/huis-te-koop-website" />

      <header className="relative flex min-h-[70vh] items-end overflow-hidden bg-[#2b2118] px-6 pb-14 text-white md:px-10">
        <FotoAchtergrond foto={FOTOS.huis} prioriteit sterkte="midden" />
        <div className="relative mx-auto w-full max-w-6xl">
          <p className="font-lato text-sm uppercase tracking-[0.3em] text-white/70">voorbeeldstraat12.vercel.app</p>
          <h1 className="mt-3 font-serif text-[clamp(2.6rem,7vw,5.5rem)] leading-none">Voorbeeldstraat 12</h1>
          <p className="font-lato mt-3 flex items-center gap-2 text-lg text-white/85">
            <MapPin className="h-5 w-5" aria-hidden /> Voorbeeldstad · jaren-30 woning met zonnige achtertuin
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <p className="rounded-full bg-white px-5 py-2 font-serif text-2xl text-[#2b2118]">€ 485.000 k.k.</p>
            <a href="#bezichtiging" className="font-lato rounded-full border border-white/60 px-5 py-2.5 font-bold hover:bg-white/10">Plan een bezichtiging</a>
          </div>
        </div>
      </header>

      <section className="px-6 py-14 md:px-10">
        <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {KENMERKEN.map(({ icon: Icon, label, waarde }) => (
            <li key={label} className="rounded-2xl bg-white p-5 text-center shadow-sm">
              <Icon className="mx-auto h-5 w-5 text-[#a0522d]" aria-hidden />
              <p className="mt-2 font-serif text-2xl">{waarde}</p>
              <p className="font-lato text-xs uppercase tracking-wider text-[#7a6a5a]">{label}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="px-6 pb-16 md:px-10">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div>
            <h2 className="font-serif text-4xl">Waarom we hier zo graag woonden</h2>
            <p className="font-lato mt-5 text-lg leading-relaxed text-[#4a3d31]">
              Twaalf jaar lang begon elke ochtend met zon in de keuken. De kinderen leerden fietsen in de straat, de buren
              werden vrienden en de achtertuin op het zuiden was van april tot oktober onze tweede woonkamer.
            </p>
            <p className="font-lato mt-4 text-lg leading-relaxed text-[#4a3d31]">
              Het huis is in 2021 verduurzaamd: nieuwe isolatie, HR++-glas, 12 zonnepanelen en een warmtepomp. De originele
              details uit 1934, zoals de glas-in-loodramen en de eikenhouten trap, zijn bewaard gebleven.
            </p>
            <p className="font-lato mt-5 text-sm italic text-[#7a6a5a]">— Sanne en Joris, de huidige bewoners</p>
          </div>
          <FotoMetBron foto={FOTOS.woonkamer} imgClassName="aspect-[4/3] rounded-3xl" />
        </div>
      </section>

      <section className="bg-white px-6 py-16 md:px-10">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-serif text-4xl">Rondleiding</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <FotoMetBron foto={FOTOS.woonkamer2} breedte={800} imgClassName="aspect-[4/3] rounded-2xl" />
            <FotoMetBron foto={FOTOS.interieur} breedte={800} imgClassName="aspect-[4/3] rounded-2xl" />
            <FotoMetBron foto={FOTOS.woonkamer} breedte={800} imgClassName="aspect-[4/3] rounded-2xl" />
          </div>
          <p className="font-lato mt-4 text-sm text-[#7a6a5a]">In de echte site: alle ruimtes, de plattegrond en eventueel een video of 360°-tour.</p>
        </div>
      </section>

      <section className="px-6 py-16 md:px-10">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2">
          <div>
            <h2 className="font-serif text-4xl">De buurt</h2>
            <ul className="mt-6 divide-y divide-[#e7ddd0] rounded-2xl bg-white px-5">
              {BUURT.map(([w, t]) => (
                <li key={w} className="font-lato flex justify-between py-3.5"><span>{w}</span><span className="text-[#7a6a5a]">{t}</span></li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-4">
              <span className="font-lato inline-flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-sm shadow-sm">
                <ExternalLink className="h-4 w-4" aria-hidden /> Ook op Funda (link naar uw advertentie)
              </span>
              <span className="font-lato inline-flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-sm shadow-sm">
                <QrCode className="h-4 w-4" aria-hidden /> QR-code voor het te-koopbord
              </span>
            </div>
          </div>
          <div id="bezichtiging" className="scroll-mt-32 rounded-3xl bg-[#2b2118] p-7 text-white md:p-9">
            <h2 className="font-serif text-3xl">Bezichtiging aanvragen</h2>
            <p className="font-lato mt-2 text-white/75">Uw aanvraag komt direct bij de verkopers of de makelaar binnen.</p>
            <div className="mt-6 rounded-2xl bg-[#faf7f2] p-5 text-[#2b2118]">
              <DemoFormulier
                accent="#a0522d"
                knop="Verstuur aanvraag"
                bedankt="Dank u wel! Wij nemen binnen een dag contact op om een moment te plannen."
                velden={[
                  { naam: "naam", label: "Naam" },
                  { naam: "email", label: "E-mailadres", type: "email" },
                  { naam: "voorkeur", label: "Voorkeur", opties: ["Doordeweeks overdag", "Doordeweeks 's avonds", "Zaterdag"] },
                ]}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
