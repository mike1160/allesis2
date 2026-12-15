import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/seo/JsonLd";
import FaqSection from "@/components/seo/FaqSection";
import { buildFaqPageSchema, LOCAL_BUSINESS_ID, type FaqItem } from "@/lib/json-ld";
import { SITE_URL } from "@/lib/seo-config";

const url = `${SITE_URL}/prive`;
const title = "Allesis Privé: exclusieve websites op maat";
const description =
  "Een website zoals een maatpak: voor uw landgoed, jacht, collectie, familie of family office. Volledig op maat, discreet en met één vast aanspreekpunt.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { images: ["/opengraph-image"], title, description, url, locale: "nl_NL", type: "website" },
};

const GOUD = "#c8a96a";

const WERELDEN = [
  { titel: "Uw huis of landgoed", tekst: "Te koop, te huur of gewoon vastgelegd zoals het is. Een site die alleen de juiste mensen te zien krijgen, met een persoonlijke toegangscode." },
  { titel: "Uw jacht of charter", tekst: "Ligplaats, bemanning, beschikbaarheid en beeld dat de zee laat ruiken. In de talen van uw gasten." },
  { titel: "Uw collectie", tekst: "Kunst, klassiekers, horloges of wijn. Een besloten catalogus met herkomst, documenten en fotografie." },
  { titel: "Uw familie", tekst: "Een digitaal familiearchief voor de volgende generaties: verhalen, foto's en films, alleen voor wie u uitnodigt." },
  { titel: "Uw family office of fonds", tekst: "Ingetogen aanwezig: genoeg om serieus genomen te worden, niet meer dan u kwijt wilt." },
  { titel: "Uw naam", tekst: "Wie u opzoekt, vindt uw eigen verhaal. Uw domeinnaam, uw woorden en uw beeld." },
];

const BELOFTEN = [
  { titel: "Eén aanspreekpunt", tekst: "Geen ticketnummers. U, of uw assistent, spreekt steeds dezelfde persoon." },
  { titel: "Discretie", tekst: "Uw project verschijnt niet in ons portfolio, tenzij u dat zelf wilt. Geheimhouding leggen we op verzoek vooraf vast." },
  { titel: "Geen sjablonen", tekst: "We beginnen met een leeg vel. Wat wij voor u ontwerpen, gebruiken we niet voor een ander." },
  { titel: "U hoeft niets te doen", tekst: "Fotografie, teksten, vertaling en domeinnamen: wij regelen het, u keurt goed." },
];

const FAQ: FaqItem[] = [
  { question: "Wat kost een website van Allesis Privé?", answer: "Dat hangt af van uw wensen. Nadat u uw wensen heeft doorgegeven, ontvangt u één voorstel met een vaste prijs. Allesis Privé is maatwerk en valt buiten de gratis website bij hosting." },
  { question: "Kan mijn website onzichtbaar blijven voor Google?", answer: "Ja. We kunnen de site afschermen met persoonlijke toegang en zoekmachines buiten de deur houden. Alleen wie u uitnodigt, kan dan naar binnen." },
  { question: "Wie ziet mijn gegevens?", answer: "Alleen de mensen die aan uw project werken. We slaan zo min mogelijk op, gebruiken versleutelde verbindingen en leggen geheimhouding op verzoek vooraf schriftelijk vast." },
];

const KNOP = "font-lato inline-flex min-h-[54px] items-center justify-center px-9 text-sm uppercase tracking-[0.18em] transition";

export default function PrivePage() {
  return (
    <div className="bg-[#0d0c0a] text-[#f3eee4]">
      <JsonLd
        data={[
          { "@context": "https://schema.org", "@type": "Service", "@id": `${url}#service`, name: "Allesis Privé", serviceType: "Exclusief webdesign op maat", description, url, provider: { "@id": LOCAL_BUSINESS_ID }, areaServed: { "@type": "Country", name: "Nederland" } },
          buildFaqPageSchema(FAQ),
        ]}
      />

      <header className="flex min-h-[92vh] items-center px-6 pt-32 pb-20 md:px-10" style={{ background: "radial-gradient(90% 70% at 75% 20%, #2b2418 0%, #0d0c0a 70%)" }}>
        <div className="mx-auto w-full max-w-5xl">
          <p className="font-lato text-sm uppercase tracking-[0.35em]" style={{ color: GOUD }}>Allesis Privé</p>
          <h1 className="mt-8 font-serif text-[clamp(2.7rem,7.5vw,6rem)] font-normal leading-[1.05]">
            U heeft alles al.<br /><em style={{ color: GOUD }}>Behalve dit.</em>
          </h1>
          <p className="font-lato mt-8 max-w-xl text-lg leading-relaxed text-[#f3eee4]/80">
            Een plek op internet die net zo zorgvuldig is gemaakt als uw huis, uw horloge en uw maatpak. Volledig op maat, in alle rust en zonder dat iemand het hoeft te weten.
          </p>
          <Link href="/contact?pakket=prive#offerte" className={`${KNOP} mt-12 text-[#0d0c0a] hover:opacity-90`} style={{ backgroundColor: GOUD }}>
            Vertel ons uw wens
          </Link>
        </div>
      </header>

      <section className="px-6 py-24 md:px-10">
        <div className="mx-auto max-w-5xl">
          <h2 className="max-w-2xl font-serif text-4xl leading-tight md:text-5xl">Voor wat u heeft opgebouwd</h2>
          <div className="mt-14 grid gap-x-14 gap-y-12 sm:grid-cols-2">
            {WERELDEN.map((w) => (
              <div key={w.titel} className="border-t border-[#c8a96a]/35 pt-6">
                <h3 className="font-serif text-2xl">{w.titel}</h3>
                <p className="font-lato mt-3 leading-relaxed text-[#f3eee4]/75">{w.tekst}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f3eee4] px-6 py-24 text-[#1b1813] md:px-10">
        <div className="mx-auto max-w-5xl">
          <h2 className="max-w-2xl font-serif text-4xl leading-tight md:text-5xl">Ware luxe is dat u er geen omkijken naar heeft</h2>
          <dl className="mt-14 grid gap-x-14 gap-y-10 sm:grid-cols-2">
            {BELOFTEN.map((b) => (
              <div key={b.titel}>
                <dt className="font-serif text-2xl">{b.titel}</dt>
                <dd className="font-lato mt-2 leading-relaxed text-[#1b1813]/75">{b.tekst}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <FaqSection items={FAQ} title="Goed om te weten" className="bg-white px-6 py-20 md:px-10" />

      <section className="px-6 py-28 text-center md:px-10">
        <h2 className="mx-auto max-w-3xl font-serif text-4xl leading-tight md:text-5xl">Het begint met één bericht. Discreet, en alleen gelezen door wie het bouwt.</h2>
        <Link href="/contact?pakket=prive#offerte" className={`${KNOP} mt-12 border text-[#f3eee4] hover:bg-[#c8a96a] hover:text-[#0d0c0a]`} style={{ borderColor: GOUD }}>
          Neem discreet contact op
        </Link>
      </section>
    </div>
  );
}
