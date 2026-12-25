import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import { LOCAL_BUSINESS_ID } from "@/lib/json-ld";
import { demoLink, regelPad, regelTalen, slugUitPad } from "@/lib/regel-paden";
import { letOpNu, REGELS_BIJGEWERKT, vindRegels } from "@/lib/regels-2027";
import { REGELS_VERTAALD } from "@/lib/regels-vertaald";
import { SITE_URL } from "@/lib/seo-config";
import { REGEL_TEKST, TONEEL_BRANCHE, type VertaaldeTaal } from "@/lib/toneel-teksten";
import AanbiedingVertaald from "./AanbiedingVertaald";
import Checklist from "./Checklist";
import Scene from "./Scene";

export function regelMetadata(taal: VertaaldeTaal, deel: string): Metadata {
  const slug = slugUitPad(taal, deel);
  if (!slug) return {};
  const v = REGELS_VERTAALD[taal][slug], url = SITE_URL + regelPad(taal, slug);
  return {
    title: { absolute: v.title }, description: v.description,
    alternates: { canonical: url, languages: regelTalen(slug) },
    openGraph: { images: [`/branches/demo-${slug}.webp`], title: v.title, description: v.description, url, locale: REGEL_TEKST[taal].locale, type: "article" },
  };
}

/** Vertaalde regelpagina. Data, status en bronnen komen uit het Nederlandse bestand. */
export default function RegelPaginaVertaald({ taal, deel }: { taal: VertaaldeTaal; deel: string }) {
  const slug = slugUitPad(taal, deel);
  if (!slug) notFound();
  const nl = vindRegels(slug)!, v = REGELS_VERTAALD[taal][slug], t = REGEL_TEKST[taal], toneel = TONEEL_BRANCHE[taal][slug];
  const url = SITE_URL + regelPad(taal, slug), hub = regelPad(taal), demo = demoLink(taal, slug);
  const KOP = `font-sora text-[clamp(1.8rem,3.8vw,2.8rem)] font-extrabold tracking-tight text-[#0b1220] text-balance ${taal === "th" ? "leading-[1.35]" : "leading-tight"}`;
  return (
    <div lang={taal} className="bg-white pt-[4.25rem]">
      <JsonLd data={[
        { "@context": "https://schema.org", "@type": "Article", headline: v.h1, description: v.description, datePublished: REGELS_BIJGEWERKT, dateModified: REGELS_BIJGEWERKT, inLanguage: taal, mainEntityOfPage: url, image: `${SITE_URL}/branches/demo-${slug}.webp`, author: { "@id": LOCAL_BUSINESS_ID }, publisher: { "@id": LOCAL_BUSINESS_ID }, citation: nl.bronnen.map((x) => x.url) },
        { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [["Allesis", `${SITE_URL}/${taal}`], [t.kop, SITE_URL + hub], [toneel.naam, url]].map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })) },
      ]} />
      <header className="bg-diep px-6 pb-10 pt-10 text-white md:px-10 md:pb-14 md:pt-16">
        <div className="mx-auto max-w-6xl">
          <nav aria-label={t.kop} className="font-lato text-sm text-white/75"><Link href={hub} className="underline underline-offset-4">{t.kop}</Link> / {toneel.naam}</nav>
          <h1 className={`font-sora mt-5 max-w-4xl text-[clamp(1.75rem,5vw,3.7rem)] font-extrabold tracking-tight text-balance ${taal === "th" ? "leading-[1.35]" : "leading-[1.07]"}`}>{v.h1}</h1>
          <p className="font-lato mt-6 max-w-3xl text-lg leading-relaxed text-white/90 md:text-xl">{v.kort}</p>
          {v.let_op && letOpNu(nl) && <p className="font-lato mt-6 max-w-3xl rounded-xl bg-actie px-5 py-4 text-lg font-bold leading-relaxed text-[#0b1220]">{v.let_op}</p>}
          <p className="font-lato mt-5 text-sm text-white/75">{t.bijgewerkt}</p>
        </div>
      </header>
      <section aria-label={toneel.opdracht} className="bg-diep">
        <div className="relative h-[clamp(540px,46vw,620px)]"><Scene slug={slug} taal={taal} /></div>
        <p className="font-lato mx-auto max-w-6xl px-6 py-6 text-lg text-white/90 md:px-10"><strong className="text-white">{toneel.opdracht}.</strong> {toneel.belofte} {t.zoiets}</p>
      </section>
      <section aria-labelledby="kalender" className="px-6 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-6xl">
          <h2 id="kalender" className={KOP}>{t.wanneer}</h2>
          <ol className="mt-10 border-l-4 border-primary">
            {v.kalender.map(([wanneer, titel, tekst], i) => (
              <li key={titel} className="relative grid gap-1 pb-10 pl-7 last:pb-0 md:grid-cols-[17rem_1fr] md:gap-8 md:pl-10">
                <span aria-hidden className={`absolute -left-[14px] top-1 h-6 w-6 rounded-full border-4 border-primary ${nl.kalender[i].status === "vast" ? "bg-primary" : "bg-white"}`} />
                <p className="font-sora text-lg font-bold text-primary">{wanneer}</p>
                <div>
                  <h3 className="font-sora text-xl font-bold text-[#0b1220]">{titel}</h3>
                  <p className="font-lato mt-2 max-w-2xl text-lg leading-relaxed text-slate-700">{tekst}</p>
                  {nl.kalender[i].status === "plan" && <p className="font-lato mt-2 text-base font-bold text-[#9a4a00]">{t.plan}</p>}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section aria-labelledby="checklist" className="bg-[#EFF5FF] px-6 py-16 md:px-10 md:py-24">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <div>
            <h2 id="checklist" className={KOP}>{t.checkTitel}</h2>
            <p className="font-lato mt-4 text-lg leading-relaxed text-slate-700">{t.checkTekst}</p>
          </div>
          <Checklist punten={v.checklist} taal={taal} />
        </div>
      </section>
      <section aria-labelledby="hulp" className="px-6 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-6xl">
          <h2 id="hulp" className={KOP}>{t.hulpTitel}</h2>
          <p className="font-lato mt-4 max-w-2xl text-lg leading-relaxed text-slate-700">{t.hulpTekst}</p>
          <div className="mt-10 grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-14">
            <a href={demo.href} target="_blank" rel="noopener" className="group block">
              <Image src={`/branches/demo-${slug}.webp`} alt={toneel.naam} width={1440} height={900} sizes="(min-width:1024px) 640px, 100vw" className="h-auto w-full rounded-2xl shadow-[0_24px_60px_-24px_rgba(11,18,32,0.5)]" />
              <span className="font-lato mt-5 inline-flex items-center gap-2 text-lg font-bold text-primary underline-offset-4 group-hover:underline">{t.voorbeeld}{demo.nb} <ArrowUpRight className="h-5 w-5" aria-hidden /></span>
            </a>
            <dl className="divide-y divide-slate-200">
              {t.hulp.map(([titel, tekst]) => (
                <div key={titel} className="py-5 first:pt-0">
                  <dt className="font-sora text-xl font-bold text-[#0b1220]">{titel}</dt>
                  <dd className="font-lato mt-1.5 text-lg leading-relaxed text-slate-700">{tekst}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
      <AanbiedingVertaald taal={taal} />
      <section aria-labelledby="bronnen" className="px-6 py-14 md:px-10 md:py-20">
        <div className="mx-auto max-w-3xl">
          <h2 id="bronnen" className="font-sora text-xl font-bold text-[#0b1220]">{t.bronnen}</h2>
          <ul className="font-lato mt-3 space-y-2 text-base">
            {nl.bronnen.map((x) => <li key={x.url}><a href={x.url} hrefLang="nl" target="_blank" rel="noopener" className="text-primary underline underline-offset-4">{x.naam}</a></li>)}
          </ul>
          <p className="font-lato mt-5 text-base leading-relaxed text-slate-600">{t.controle}</p>
          <p className="font-lato mt-6 text-lg"><Link href={hub} className="font-bold text-primary underline underline-offset-4">{t.alle}</Link></p>
        </div>
      </section>
    </div>
  );
}
