import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import FotoAchtergrond from "@/components/FotoAchtergrond";
import JsonLd from "@/components/seo/JsonLd";
import { FOTOS, fotoUrl } from "@/lib/fotos";
import { MKB_ARTIKELEN } from "@/lib/kennis/mkb-artikelen";
import { pageAlternates, SITE_URL } from "@/lib/seo-config";

const PAD = "/artikelen";
const OMSCHRIJVING = "Heldere artikelen voor ondernemers over AI, slimmer werken en de regels van 2027.";

export const metadata: Metadata = {
  title: "Artikelen voor ondernemers",
  description: OMSCHRIJVING,
  alternates: pageAlternates(PAD),
  openGraph: { images: ["/opengraph-image"], title: "Artikelen voor ondernemers | Allesis", description: OMSCHRIJVING, url: `${SITE_URL}${PAD}`, locale: "nl_NL" },
};

export default function ArtikelenPage() {
  const collectie = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Artikelen voor ondernemers",
    url: `${SITE_URL}${PAD}`,
    description: OMSCHRIJVING,
    inLanguage: "nl-NL",
    hasPart: MKB_ARTIKELEN.map((a) => ({ "@type": "Article", headline: a.titel, url: `${SITE_URL}${PAD}/${a.slug}` })),
  };

  return (
    <div className="bg-slate-50 pt-[4.25rem]">
      <JsonLd data={collectie} />

      <section className="relative overflow-hidden bg-[#0b1220] px-6 py-20 text-white md:px-10">
        <FotoAchtergrond foto={FOTOS.haarlem} sterkte="midden" prioriteit />
        <div className="relative mx-auto max-w-5xl">
          <h1 className="font-sora max-w-2xl text-[clamp(2.1rem,5vw,3.4rem)] font-bold leading-[1.1] tracking-tight">Handig om te weten als ondernemer</h1>
          <p className="font-lato mt-5 max-w-xl text-lg leading-relaxed text-slate-200">Korte, heldere artikelen over AI, slimmer werken en wat er in 2027 verandert. Pak een kop koffie en kies uw onderwerp.</p>
        </div>
      </section>

      <section className="px-6 py-14 md:px-10 md:py-20">
        <ul className="mx-auto grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {MKB_ARTIKELEN.map((a, i) => (
            <li key={a.slug} className={i === 0 ? "sm:col-span-2" : ""}>
              <Link href={`${PAD}/${a.slug}`} className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white no-underline shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                {/* eslint-disable-next-line @next/next/no-img-element -- Unsplash vraagt om direct te linken naar hun CDN */}
                <img src={fotoUrl(a.foto, 1000)} alt={a.foto.alt} loading={i === 0 ? "eager" : "lazy"} className={`w-full object-cover ${i === 0 ? "h-64" : "h-44"}`} />
                <div className="flex flex-1 flex-col p-6">
                  <p className="font-lato text-xs font-bold uppercase tracking-wider text-primary">{a.onderwerp}</p>
                  <h2 className={`font-sora mt-2 font-bold leading-snug text-[#0b1220] ${i === 0 ? "text-2xl" : "text-lg"}`}>{a.titel}</h2>
                  <p className="font-lato mt-2 flex-1 text-[15px] leading-relaxed text-slate-600">{a.omschrijving}</p>
                  <span className="font-lato mt-4 inline-flex items-center gap-1 text-sm font-bold text-primary">
                    Lees verder <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
        <p className="font-lato mx-auto mt-10 max-w-5xl text-xs text-slate-500">Foto&apos;s: {[...new Set(MKB_ARTIKELEN.map((a) => a.foto.fotograaf))].join(", ")} / Unsplash.</p>
      </section>
    </div>
  );
}
