import Link from "next/link";
import { ArrowRight, Check, X } from "lucide-react";
import FotoAchtergrond from "@/components/FotoAchtergrond";
import Sterren from "@/components/particulier/Sterren";
import ThemaProef from "@/components/particulier/ThemaProef";
import JsonLd from "@/components/seo/JsonLd";
import { buildFaqPageSchema } from "@/lib/json-ld";
import { DIEREN, PARTICULIER_BESTEL, PARTICULIER_KLEINE_LETTERTJES, RUSTIGE_THEMAS, type Thema } from "@/lib/particulier";
import { PARTICULIER_PRIJS_INCL } from "@/lib/hosting-pakketten";
import { SITE_URL } from "@/lib/seo-config";

/** Landingspagina voor één particulier thema (optioneel toegespitst op een diersoort). */
export default function ThemaPagina({ thema, titel, intro, pad }: { thema: Thema; titel?: string; intro?: string; pad: string }) {
  const dienst = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: titel ?? thema.naam,
    description: thema.omschrijving,
    url: `${SITE_URL}${pad}`,
    provider: { "@type": "Organization", name: "Allesis", url: SITE_URL },
    areaServed: { "@type": "Country", name: "Nederland" },
    offers: {
      "@type": "Offer",
      price: PARTICULIER_PRIJS_INCL.toFixed(2),
      priceCurrency: "EUR",
      priceSpecification: { "@type": "UnitPriceSpecification", price: PARTICULIER_PRIJS_INCL.toFixed(2), priceCurrency: "EUR", unitCode: "MON", valueAddedTaxIncluded: true },
      eligibleDuration: { "@type": "QuantitativeValue", value: 12, unitCode: "MON" },
    },
  };

  return (
    <div className="bg-white">
      <JsonLd data={[dienst, buildFaqPageSchema(thema.faq)]} />

      <section className="relative overflow-hidden bg-[#0b1220] px-6 pb-20 pt-32 text-white md:px-10 md:pt-40">
        {!thema.media && <FotoAchtergrond foto={thema.foto} prioriteit sterkte="midden" />}
        {!RUSTIGE_THEMAS.includes(thema.slug) && <Sterren />}
        <div className={`relative mx-auto max-w-5xl ${thema.media ? "grid items-center gap-10 md:grid-cols-[1fr_300px]" : ""}`}>
          <div>
          <nav className="font-lato text-xs text-white/60" aria-label="Kruimelpad">
            <Link href="/particulier" className="hover:text-white">Voor particulieren</Link>
            {titel && (
              <>
                {" / "}
                <Link href={`/particulier/${thema.slug}`} className="hover:text-white">{thema.naam}</Link>
              </>
            )}
          </nav>
          <p className="mt-5 text-4xl" aria-hidden>{thema.emoji}</p>
          <h1 className="font-sora mt-3 max-w-3xl text-[clamp(2.1rem,5vw,3.6rem)] font-bold leading-[1.05] tracking-tight">{titel ?? thema.naam}</h1>
          <p className="font-lato mt-5 max-w-2xl text-lg leading-relaxed text-slate-200">{intro ?? thema.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={PARTICULIER_BESTEL(thema.naam)} className="font-lato inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-bold text-[#0b1220] transition hover:bg-slate-100">
              Gratis laten maken <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link href={thema.voorbeeld} className="font-lato inline-flex items-center rounded-xl border border-white/30 px-6 py-3.5 font-bold text-white transition hover:bg-white/10">
              {thema.voorbeeld.startsWith("#") ? "Probeer het uit" : "Bekijk de voorbeeldsite"}
            </Link>
          </div>
          <p className="font-lato mt-4 text-sm text-slate-300">Gratis gemaakt. €5,99 per maand incl. btw, €71,88 in één keer voor 12 maanden.</p>
          </div>
          {thema.media && (
            <video
              className="mx-auto aspect-[9/16] w-full max-w-[300px] rounded-2xl bg-black object-cover shadow-2xl"
              src={thema.media.video}
              poster={thema.media.poster}
              aria-label={thema.media.videoTekst}
              autoPlay
              muted
              loop
              playsInline
              controls
            />
          )}
        </div>
        {thema.media && (
          <ul className="relative mx-auto mt-10 grid max-w-5xl grid-cols-2 gap-3 md:grid-cols-5">
            {thema.media.fotos.map((f, i) => (
              <li key={f.src} className={i === 0 ? "col-span-2 md:col-span-1" : ""}>
                {/* eslint-disable-next-line @next/next/no-img-element -- eigen, al verkleinde webp */}
                <img src={f.src} alt={f.alt} className="aspect-[4/3] w-full rounded-xl object-cover md:aspect-square" />
              </li>
            ))}
          </ul>
        )}
      </section>

      <ThemaProef vast={thema.slug} />

      <section className="px-6 py-16 md:px-10 md:py-20">
        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 p-7">
            <h2 className="font-sora text-xl font-bold text-[#0b1220]">Wat er nu is</h2>
            <ul className="mt-4 space-y-3">
              {thema.markt.map((m) => (
                <li key={m} className="font-lato flex gap-3 text-[15px] leading-relaxed text-slate-600">
                  <X className="mt-1 h-4 w-4 shrink-0 text-slate-400" aria-hidden />{m}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border-2 border-primary bg-[#EFF5FF] p-7">
            <h2 className="font-sora text-xl font-bold text-[#0b1220]">Wat wij anders doen</h2>
            <ul className="mt-4 space-y-3">
              {thema.anders.map((m) => (
                <li key={m} className="font-lato flex gap-3 text-[15px] leading-relaxed text-slate-700">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden />{m}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-50 px-6 py-16 md:px-10 md:py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-sora text-3xl font-bold tracking-tight text-[#0b1220]">Wat erin zit</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {thema.onderdelen.map((o) => (
              <div key={o.titel} className="rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="font-sora font-bold text-[#0b1220]">{o.titel}</h3>
                <p className="font-lato mt-2 text-[15px] leading-relaxed text-slate-600">{o.tekst}</p>
              </div>
            ))}
          </div>
          <Link href={thema.voorbeeld} className="font-lato mt-8 inline-flex items-center gap-2 font-bold text-primary">
            {thema.voorbeeld.startsWith("#") ? "Probeer het met uw eigen naam" : "Zie het in de voorbeeldsite"} <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </section>

      {thema.slug === "huisdier-in-memoriam" && !titel && (
        <section className="px-6 pt-16 md:px-10">
          <div className="mx-auto max-w-5xl">
            <h2 className="font-sora text-2xl font-bold text-[#0b1220]">Voor elk dier</h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {DIEREN.map((d) => (
                <li key={d.slug}>
                  <Link href={`/particulier/huisdier-in-memoriam/${d.slug}`} className="font-lato inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-[15px] text-[#0b1220] transition hover:border-slate-400">
                    <span aria-hidden>{d.emoji}</span> In memoriam {d.naam}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="px-6 py-16 md:px-10 md:py-20">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-sora text-3xl font-bold tracking-tight text-[#0b1220]">Veelgestelde vragen</h2>
          <div className="mt-6 divide-y divide-slate-200 border-y border-slate-200">
            {thema.faq.map((f) => (
              <details key={f.question} className="py-4">
                <summary className="font-sora cursor-pointer font-bold text-[#0b1220]">{f.question}</summary>
                <p className="font-lato mt-3 leading-relaxed text-slate-600">{f.answer}</p>
              </details>
            ))}
          </div>

          <div className="mt-12 rounded-2xl bg-[#0b1220] p-8 text-white">
            <p className="font-sora text-2xl font-bold">Gratis gemaakt. €71,88 voor 12 maanden, incl. btw.</p>
            <p className="font-lato mt-2 text-slate-300">Inclusief hosting bij Vercel en één update per maand. Actieprijs voor 12 maanden. Domeinnaam koppelen in overleg.</p>
            <Link href={PARTICULIER_BESTEL(thema.naam)} className="font-lato mt-5 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-bold text-[#0b1220] transition hover:bg-slate-100">
              Bestel met iDEAL <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
          <ul className="font-lato mt-6 list-disc space-y-1 pl-5 text-xs leading-relaxed text-slate-500">
            {PARTICULIER_KLEINE_LETTERTJES.map((k) => <li key={k}>{k}</li>)}
          </ul>
        </div>
      </section>
    </div>
  );
}
