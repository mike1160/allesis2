import FotoAchtergrond from "@/components/FotoAchtergrond";
import { FOTOS } from "@/lib/fotos";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import { buildFaqPageSchema, ORGANIZATION_ID, type FaqItem } from "@/lib/json-ld";
import { datumsVan } from "@/lib/pagina-datums";
import { SITE_URL } from "@/lib/seo-config";

/*
 * Opmaak voor kennis- en beveiligingspagina's: rustige leesbare kolom, inhoudsopgave,
 * FAQ en Article + FAQPage JSON-LD zodat Google en AI-assistenten de inhoud goed kunnen citeren.
 */

export type Blok =
  | { soort: "tekst"; tekst: string }
  | { soort: "lijst"; items: string[] }
  | { soort: "stappen"; items: string[] }
  | { soort: "kader"; titel: string; tekst: string }
  | { soort: "tabel"; bijschrift: string; koppen: string[]; rijen: string[][] };

export type Sectie = { id: string; titel: string; blokken: Blok[] };

export type KennisArtikelProps = {
  pad: string;
  label: string;
  titel: string;
  intro: string;
  /** Korte samenvatting bovenaan (TL;DR), vaak geciteerd door AI. */
  samenvatting: string[];
  secties: Sectie[];
  faq?: FaqItem[];
  gerelateerd?: { titel: string; href: string }[];
  cta?: { titel: string; tekst: string; href: string; knop: string; tweede?: { tekst: string; href: string } };
};

export default function KennisArtikel({
  pad,
  label,
  titel,
  intro,
  samenvatting,
  secties,
  faq = [],
  gerelateerd = [],
  cta = {
    titel: "Laat uw website veilig bouwen en beheren",
    tekst: "Bij hosting Zorgeloos bouwen wij elke website gratis, met deze beveiliging standaard ingebouwd.",
    href: "/hosting?pakket=zorgeloos#hosting-bestellen",
    knop: "Bekijk hosting met gratis website",
  },
}: KennisArtikelProps) {
  const url = `${SITE_URL}${pad}`;
  const datums = datumsVan(pad);
  const artikel = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#artikel`,
    headline: titel,
    description: intro,
    url,
    inLanguage: "nl-NL",
    ...(datums ? { datePublished: datums.gepubliceerd, dateModified: datums.gewijzigd } : {}),
    image: `${SITE_URL}/opengraph-image`,
    author: { "@type": "Organization", "@id": ORGANIZATION_ID, name: "Allesis", url: SITE_URL },
    publisher: { "@id": ORGANIZATION_ID },
    mainEntityOfPage: url,
    about: label,
  };

  return (
    <article className="bg-white pt-[4.25rem]">
      <JsonLd data={faq.length ? [artikel, buildFaqPageSchema(faq)] : artikel} />

      <header className="border-b border-slate-200 bg-slate-50 px-6 py-16 md:px-10 md:py-20">
        <div className="mx-auto max-w-3xl">
          <p className="font-lato text-xs font-bold uppercase tracking-[0.16em] text-primary">{label}</p>
          <h1 className="font-sora mt-3 text-[clamp(2rem,4.5vw,3.2rem)] font-bold leading-[1.1] tracking-tight text-[#0b1220]">
            {titel}
          </h1>
          <p className="font-lato mt-5 text-lg leading-relaxed text-slate-600">{intro}</p>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-6 py-14 md:px-10 md:py-16">
        <aside className="rounded-2xl border border-slate-200 bg-white p-6">
          <p className="font-sora font-bold text-[#0b1220]">In het kort</p>
          <ul className="font-lato mt-3 list-disc space-y-1.5 pl-5 text-[16px] leading-relaxed text-slate-700">
            {samenvatting.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          {secties.length > 2 && (
            <nav aria-label="Inhoud" className="mt-5 border-t border-slate-100 pt-4">
              <p className="font-lato text-xs font-bold uppercase tracking-wider text-slate-500">Inhoud</p>
              <ol className="font-lato mt-2 space-y-1 text-[15px]">
                {secties.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className="text-[#0b1220] underline decoration-slate-300 underline-offset-4 hover:decoration-slate-600">
                      {s.titel}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}
        </aside>

        {secties.map((s) => (
          <section key={s.id} id={s.id} className="mt-12 scroll-mt-24">
            <h2 className="font-sora text-2xl font-bold tracking-tight text-[#0b1220]">{s.titel}</h2>
            {s.blokken.map((b, i) => {
              if (b.soort === "tekst")
                return (
                  <p key={i} className="font-lato mt-4 text-[17px] leading-relaxed text-slate-700">
                    {b.tekst}
                  </p>
                );
              if (b.soort === "lijst")
                return (
                  <ul key={i} className="font-lato mt-4 list-disc space-y-2 pl-6 text-[17px] leading-relaxed text-slate-700">
                    {b.items.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                );
              if (b.soort === "stappen")
                return (
                  <ol key={i} className="font-lato mt-4 list-decimal space-y-2 pl-6 text-[17px] leading-relaxed text-slate-700">
                    {b.items.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ol>
                );
              if (b.soort === "tabel")
                return (
                  <div key={i} className="mt-5 overflow-x-auto rounded-xl border border-slate-200">
                    <table className={`font-lato w-full text-left text-[14px] leading-relaxed text-slate-700 md:text-[15px] ${b.koppen.length > 3 ? "min-w-[34rem]" : ""}`}>
                      <caption className="sr-only">{b.bijschrift}</caption>
                      <thead className="bg-slate-50 text-[#0b1220]">
                        <tr>{b.koppen.map((k) => <th key={k} scope="col" className="px-3 py-3 font-bold md:px-4">{k}</th>)}</tr>
                      </thead>
                      <tbody>
                        {b.rijen.map((rij) => (
                          <tr key={rij[0]} className="border-t border-slate-200 align-top">
                            <th scope="row" className="px-3 py-3 font-bold text-[#0b1220] md:px-4">{rij[0]}</th>
                            {rij.slice(1).map((cel, j) => <td key={j} className="px-3 py-3 md:px-4">{cel}</td>)}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                );
              return (
                <div key={i} className="mt-5 rounded-xl border-l-4 border-primary bg-[#EFF5FF] px-5 py-4">
                  <p className="font-sora font-bold text-[#0b1220]">{b.titel}</p>
                  <p className="font-lato mt-1 text-[16px] leading-relaxed text-slate-700">{b.tekst}</p>
                </div>
              );
            })}
          </section>
        ))}

        {faq.length > 0 && (
          <section className="mt-14" aria-labelledby="faq-titel">
            <h2 id="faq-titel" className="font-sora text-2xl font-bold tracking-tight text-[#0b1220]">
              Veelgestelde vragen
            </h2>
            <div className="mt-5 divide-y divide-slate-200 border-y border-slate-200">
              {faq.map((f) => (
                <details key={f.question} className="group py-4">
                  <summary className="font-sora flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-[#0b1220] [&::-webkit-details-marker]:hidden">
                    {f.question}
                    <span className="text-xl font-normal text-slate-400 transition group-open:rotate-45" aria-hidden>
                      +
                    </span>
                  </summary>
                  <p className="font-lato mt-3 leading-relaxed text-slate-600">{f.answer}</p>
                </details>
              ))}
            </div>
          </section>
        )}

        {gerelateerd.length > 0 && (
          <nav className="mt-14" aria-label="Lees ook">
            <p className="font-sora text-lg font-bold text-[#0b1220]">Lees ook</p>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {gerelateerd.map((g) => (
                <li key={g.href}>
                  <Link
                    href={g.href}
                    className="font-lato flex items-center justify-between rounded-xl border border-slate-200 px-4 py-3 text-[#0b1220] no-underline transition hover:border-slate-400"
                  >
                    {g.titel} <ArrowRight className="h-4 w-4 shrink-0 text-slate-400" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}

        <div className="relative mt-14 overflow-hidden rounded-2xl bg-[#0b1220] p-8 pb-10 text-white">
          <FotoAchtergrond foto={FOTOS.laptop} breedte={1200} />
          <div className="relative">
          <p className="font-sora text-xl font-bold">{cta.titel}</p>
          <p className="font-lato mt-2 text-slate-300">{cta.tekst}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href={cta.href}
              className="font-lato inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-bold text-[#0b1220] transition hover:bg-slate-100"
            >
              {cta.knop} <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link
              href={cta.tweede?.href ?? "/beveiligingscheck"}
              className="font-lato inline-flex items-center rounded-xl border border-white/25 px-5 py-3 font-bold text-white transition hover:bg-white/10"
            >
              {cta.tweede?.tekst ?? "Gratis beveiligingscheck"}
            </Link>
          </div>
          </div>
        </div>
      </div>
    </article>
  );
}
