import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import Aanbieding from "@/components/toneel/Aanbieding";
import { ALGEMENE_REGELS, REGEL_BRANCHES, REGEL_FOTO } from "@/lib/regels-2027";
import { regelTalen } from "@/lib/regel-paden";
import { SITE_URL } from "@/lib/seo-config";

const URL_ = `${SITE_URL}/regels-2027`;
const TITEL = "Nieuwe regels voor ondernemers in 2027, per branche";
const OMSCHRIJVING = "Wat verandert er in 2027 voor uw bedrijf? Regels, data en een checklist voor zes branches, van zonnepanelen tot kinderopvang, plus wat voor iedere ondernemer geldt.";

export const metadata: Metadata = {
  title: TITEL,
  description: OMSCHRIJVING,
  alternates: { canonical: URL_, languages: regelTalen() },
  openGraph: { images: ["/opengraph-image"], title: TITEL, description: OMSCHRIJVING, url: URL_, locale: "nl_NL", type: "website" },
};

export default function Page() {
  return (
    <div className="bg-white pt-[4.25rem]">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "CollectionPage", name: TITEL, description: OMSCHRIJVING, url: URL_, hasPart: REGEL_BRANCHES.map((b) => ({ "@type": "Article", headline: b.h1, url: `${URL_}/${b.slug}` })) }} />
      <header className="bg-diep px-6 py-14 text-white md:px-10 md:py-20">
        <div className="mx-auto max-w-6xl">
          <h1 className="font-sora max-w-4xl text-[clamp(2.2rem,5.6vw,4.2rem)] font-extrabold leading-[1.05] tracking-tight text-balance">Is uw bedrijf klaar voor 2027?</h1>
          <p className="font-lato mt-6 max-w-2xl text-xl leading-relaxed text-white/90">Kies uw branche. U ziet wat er verandert, wanneer dat ingaat en wat u nog moet regelen.</p>
        </div>
      </header>
      <section aria-label="Branches" className="grid sm:grid-cols-2 lg:grid-cols-3">
        {REGEL_BRANCHES.map((b) => (
          <Link key={b.slug} href={`/regels-2027/${b.slug}`} className="group relative flex min-h-[380px] flex-col justify-end overflow-hidden p-7 text-white md:p-10 lg:min-h-[460px]">
            <Image src={`/branches/${REGEL_FOTO[b.slug]}.webp`} alt="" fill sizes="(min-width:1024px) 34vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
            <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#0b1220] via-[#0b1220]/70 to-[#0b1220]/10" />
            <span className="relative">
              <span className="font-sora block text-3xl font-extrabold">{b.naam}</span>
              <span className="font-lato mt-3 block text-lg leading-relaxed text-white/90">{b.kort.split(". ")[0].replace(/\.$/, "")}.</span>
              <span className="font-lato mt-5 inline-flex items-center gap-2 text-lg font-bold text-[#ffb066]">Bekijk data en checklist <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" aria-hidden /></span>
            </span>
          </Link>
        ))}
      </section>
      <section aria-labelledby="algemeen" className="px-6 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-6xl">
          <h2 id="algemeen" className="font-sora text-[clamp(1.8rem,3.8vw,2.8rem)] font-extrabold tracking-tight text-[#0b1220]">Dit geldt voor iedere ondernemer</h2>
          <dl className="mt-8 divide-y divide-slate-200 border-y border-slate-200">
            {ALGEMENE_REGELS.map((r) => (
              <div key={r.titel} className="grid gap-2 py-7 md:grid-cols-[1fr_1.6fr] md:gap-10">
                <dt className="font-sora text-xl font-bold text-[#0b1220]">{r.titel}</dt>
                <dd className="font-lato text-lg leading-relaxed text-slate-700">{r.tekst} <a href={r.bron.url} target="_blank" rel="noopener" className="text-primary underline underline-offset-4">Bron: {r.bron.naam}</a></dd>
              </div>
            ))}
          </dl>
          <p className="font-lato mt-8 text-lg">Staat uw vak er niet bij? <Link href="/branches" className="font-bold text-primary underline underline-offset-4">Bekijk alle branches</Link> waarvoor wij websites maken.</p>
        </div>
      </section>
      <Aanbieding voor="uw bedrijf" />
    </div>
  );
}
