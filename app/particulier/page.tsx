import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import FotoAchtergrond from "@/components/FotoAchtergrond";
import JsonLd from "@/components/seo/JsonLd";
import { buildFaqPageSchema } from "@/lib/json-ld";
import { FOTOS, fotoUrl } from "@/lib/fotos";
import { MEER_THEMAS, PARTICULIER_KLEINE_LETTERTJES, THEMAS } from "@/lib/particulier";
import { pageAlternates, SITE_URL } from "@/lib/seo-config";

const PAD = "/particulier";
const OMSCHRIJVING =
  "Gratis een eigen website voor bijzondere momenten: huis te koop, geboorte en opgroeien tot 21 jaar, in memoriam voor mens en huisdier, of een loterijpot. Wij maken hem gratis, u betaalt alleen €15 per maand hosting.";

export const metadata: Metadata = {
  title: "Gratis website voor particulieren: geboorte, in memoriam, huis te koop",
  description: OMSCHRIJVING,
  alternates: pageAlternates(PAD),
  openGraph: { title: "Een eigen website voor de momenten die ertoe doen | Allesis", description: OMSCHRIJVING, url: `${SITE_URL}${PAD}`, locale: "nl_NL" },
};

const FAQ = [
  { question: "Wat kost een thema-site voor particulieren?", answer: "Het maken is gratis. U betaalt alleen de hosting: €15 per maand inclusief btw, met een minimale looptijd van 12 maanden. Een eigen .nl-domeinnaam en één update per maand zijn inbegrepen." },
  { question: "Moet ik zelf iets technisch doen?", answer: "Nee. U stuurt foto's en tekst per mail of WhatsApp, wij zetten alles netjes online." },
  { question: "Kan iedereen mijn site zien?", answer: "Dat bepaalt u. Een huis te koop-site is juist openbaar; een geboortesite of in memoriam-site kunnen we afschermen met een wachtwoord en uit Google houden." },
  { question: "Bouwen jullie elke site?", answer: "Alles gebeurt op basis van acceptatie. Wij kunnen een aanvraag zonder opgave van reden weigeren en bouwen geen sites met haat, discriminatie of illegale inhoud." },
];

export default function ParticulierPage() {
  const dienst = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Thema-websites voor particulieren",
    provider: { "@type": "Organization", name: "Allesis", url: SITE_URL },
    areaServed: { "@type": "Country", name: "Nederland" },
    description: OMSCHRIJVING,
    url: `${SITE_URL}${PAD}`,
    offers: {
      "@type": "Offer",
      price: "15.00",
      priceCurrency: "EUR",
      priceSpecification: { "@type": "UnitPriceSpecification", price: "15.00", priceCurrency: "EUR", unitCode: "MON", valueAddedTaxIncluded: true },
      eligibleDuration: { "@type": "QuantitativeValue", value: 12, unitCode: "MON" },
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Thema's",
      itemListElement: THEMAS.map((t) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: t.naam, url: `${SITE_URL}${PAD}/${t.slug}` } })),
    },
  };

  return (
    <div className="bg-white">
      <JsonLd data={[dienst, buildFaqPageSchema(FAQ)]} />

      <section className="relative overflow-hidden bg-[#0b1220] px-6 pb-20 pt-32 text-white md:px-10 md:pb-24 md:pt-40">
        <FotoAchtergrond foto={FOTOS.woonkamer} prioriteit sterkte="midden" />
        <div className="relative mx-auto max-w-6xl">
          <p className="font-lato text-xs font-bold uppercase tracking-[0.16em] text-slate-300">Voor particulieren</p>
          <h1 className="font-sora mt-3 max-w-3xl text-[clamp(2.2rem,5.4vw,4rem)] font-bold leading-[1.04] tracking-tight">
            Een eigen website voor de momenten die ertoe doen.
          </h1>
          <p className="font-lato mt-6 max-w-2xl text-lg leading-relaxed text-slate-200">
            Een huis dat u verkoopt. Een kind dat opgroeit. Iemand die u mist, mens of dier. Wij maken er gratis een eigen
            website van, onder een eigen domeinnaam. U betaalt alleen de hosting.
          </p>
          <div className="mt-8 flex flex-wrap items-end gap-6">
            <div>
              <p className="font-sora text-5xl font-bold">€15</p>
              <p className="font-lato text-sm text-slate-300">per maand incl. btw · minimaal 1 jaar</p>
            </div>
            <a href="#themas" className="font-lato inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-bold text-[#0b1220] transition hover:bg-slate-100">
              Kies uw thema <ArrowRight className="h-4 w-4" aria-hidden />
            </a>
          </div>
        </div>
      </section>

      <section id="themas" className="scroll-mt-20 px-6 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-sora text-3xl font-bold tracking-tight text-[#0b1220]">Kies een thema</h2>
          <p className="font-lato mt-3 max-w-2xl text-slate-600">Elk thema heeft een voorbeeldsite, zodat u precies ziet wat u krijgt.</p>
          <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {THEMAS.map((t) => (
              <li key={t.slug} className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:border-slate-400 hover:shadow-lg">
                <Link href={`${PAD}/${t.slug}`} className="block aspect-[16/9] overflow-hidden bg-slate-100">
                  {/* eslint-disable-next-line @next/next/no-img-element -- Unsplash hotlink */}
                  <img src={fotoUrl(t.foto, 800)} alt={t.foto.alt} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                </Link>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-2xl" aria-hidden>{t.emoji}</p>
                  <h3 className="font-sora mt-2 text-lg font-bold text-[#0b1220]">
                    <Link href={`${PAD}/${t.slug}`} className="hover:underline">{t.naam}</Link>
                  </h3>
                  <p className="font-lato mt-1.5 flex-1 text-[15px] leading-relaxed text-slate-600">{t.kort}</p>
                  <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                    <Link href={`${PAD}/${t.slug}`} className="font-lato inline-flex items-center gap-1 font-bold text-primary">
                      Meer info <ArrowRight className="h-4 w-4" aria-hidden />
                    </Link>
                    <Link href={t.voorbeeld} className="font-lato font-bold text-slate-600 underline underline-offset-4 hover:text-[#0b1220]">
                      Bekijk voorbeeld
                    </Link>
                  </div>
                </div>
              </li>
            ))}
            <li className="flex flex-col rounded-2xl border border-dashed border-slate-300 p-6">
              <p className="text-2xl" aria-hidden>✨</p>
              <h3 className="font-sora mt-2 text-lg font-bold text-[#0b1220]">Iets anders in gedachten?</h3>
              <ul className="font-lato mt-3 flex-1 space-y-1.5 text-[15px] text-slate-600">
                {MEER_THEMAS.map((m) => (
                  <li key={m} className="flex gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden />{m}</li>
                ))}
              </ul>
              <Link href="/contact" className="font-lato mt-5 inline-flex items-center gap-1 text-sm font-bold text-primary">
                Vraag het ons <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </li>
          </ul>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-50 px-6 py-16 md:px-10 md:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-3">
          {[
            ["1. Kies een thema", "Bekijk de voorbeelden en kies wat bij u past."],
            ["2. Stuur foto's en tekst", "Per mail of WhatsApp. Wij helpen met de tekst als u dat wilt."],
            ["3. Online, met eigen domein", "Binnen enkele werkdagen staat uw site live. Daarna één update per maand inbegrepen."],
          ].map(([t, x]) => (
            <div key={t}>
              <p className="font-sora text-lg font-bold text-[#0b1220]">{t}</p>
              <p className="font-lato mt-2 text-slate-600">{x}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-16 md:px-10 md:py-20">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-sora text-3xl font-bold tracking-tight text-[#0b1220]">Veelgestelde vragen</h2>
          <div className="mt-6 divide-y divide-slate-200 border-y border-slate-200">
            {FAQ.map((f) => (
              <details key={f.question} className="py-4">
                <summary className="font-sora cursor-pointer font-bold text-[#0b1220]">{f.question}</summary>
                <p className="font-lato mt-3 leading-relaxed text-slate-600">{f.answer}</p>
              </details>
            ))}
          </div>
          <div className="mt-10 rounded-2xl bg-slate-50 p-6">
            <p className="font-sora text-sm font-bold text-[#0b1220]">De kleine lettertjes</p>
            <ul className="font-lato mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-slate-600">
              {PARTICULIER_KLEINE_LETTERTJES.map((k) => <li key={k}>{k}</li>)}
            </ul>
            <p className="font-lato mt-3 text-sm text-slate-600">
              Zie ook de <Link href="/voorwaarden#particulier" className="underline">algemene voorwaarden</Link>.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
