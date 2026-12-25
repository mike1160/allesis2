import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import Aanbieding from "@/components/toneel/Aanbieding";
import Checklist from "@/components/toneel/Checklist";
import Scene from "@/components/toneel/Scene";
import { buildFaqPageSchema, LOCAL_BUSINESS_ID } from "@/lib/json-ld";
import { DEMO_URL, regelTalen } from "@/lib/regel-paden";
import { letOpNu, REGEL_BRANCHES, REGELS_BIJGEWERKT, vindRegels } from "@/lib/regels-2027";
import { SITE_URL } from "@/lib/seo-config";
import { TONEEL_BRANCHE } from "@/lib/toneel-teksten";

type Props = { params: Promise<{ branche: string }> };
export const dynamicParams = false;
/** Zodat een verlopen let_op vanzelf verdwijnt. */
export const revalidate = 21600;
export const generateStaticParams = () => REGEL_BRANCHES.map((b) => ({ branche: b.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const b = vindRegels((await params).branche);
  if (!b) return {};
  const url = `${SITE_URL}/regels-2027/${b.slug}`;
  return {
    title: b.title,
    description: b.description,
    alternates: { canonical: url, languages: regelTalen(b.slug) },
    openGraph: { images: [`/branches/demo-${b.slug}.webp`], title: b.title, description: b.description, url, locale: "nl_NL", type: "article" },
  };
}

const KOP = "font-sora text-[clamp(1.8rem,3.8vw,2.8rem)] font-extrabold leading-tight tracking-tight text-[#0b1220] text-balance";

export default async function Page({ params }: Props) {
  const b = vindRegels((await params).branche);
  if (!b) notFound();
  const url = `${SITE_URL}/regels-2027/${b.slug}`;
  const toneel = TONEEL_BRANCHE.nl[b.slug];
  const datum = new Date(REGELS_BIJGEWERKT).toLocaleDateString("nl-NL", { day: "numeric", month: "long", year: "numeric" });
  const schema = [
    { "@context": "https://schema.org", "@type": "Article", headline: b.h1, description: b.description, datePublished: REGELS_BIJGEWERKT, dateModified: REGELS_BIJGEWERKT, inLanguage: "nl-NL", mainEntityOfPage: url, image: `${SITE_URL}/branches/demo-${b.slug}.webp`, author: { "@id": LOCAL_BUSINESS_ID }, publisher: { "@id": LOCAL_BUSINESS_ID }, citation: b.bronnen.map((x) => x.url) },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [["Home", SITE_URL], ["Regels 2027", `${SITE_URL}/regels-2027`], [b.naam, url]].map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })) },
    buildFaqPageSchema(b.faq),
  ];
  return (
    <div className="bg-white pt-[4.25rem]">
      <JsonLd data={schema} />
      <header className="bg-diep px-6 pb-10 pt-10 text-white md:px-10 md:pb-14 md:pt-16">
        <div className="mx-auto max-w-6xl">
          <nav aria-label="Kruimelpad" className="font-lato text-sm text-white/75">
            <Link href="/regels-2027" className="underline-offset-4 hover:underline">Regels 2027</Link> / {b.naam}
          </nav>
          <h1 className="font-sora mt-5 max-w-4xl text-[clamp(1.75rem,5.4vw,4rem)] font-extrabold leading-[1.05] tracking-tight text-balance">{b.h1}</h1>
          <p className="font-lato mt-6 max-w-3xl text-lg leading-relaxed text-white/90 md:text-xl">{b.kort}</p>
          {letOpNu(b) && <p className="font-lato mt-6 max-w-3xl rounded-xl bg-actie px-5 py-4 text-lg font-bold leading-relaxed text-[#0b1220]">{b.let_op}</p>}
          <p className="font-lato mt-5 text-sm text-white/75">Bijgewerkt op {datum}. Bronnen staan onderaan.</p>
        </div>
      </header>
      <section aria-label={toneel.opdracht} className="bg-diep">
        <div className="relative h-[clamp(540px,46vw,620px)]"><Scene slug={b.slug} /></div>
        <p className="font-lato mx-auto max-w-6xl px-6 py-6 text-lg text-white/90 md:px-10"><strong className="text-white">{toneel.opdracht}.</strong> {toneel.belofte} Zoiets bouwen wij ook voor u.</p>
      </section>

      <section aria-labelledby="kalender" className="px-6 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-6xl">
          <h2 id="kalender" className={KOP}>Wat verandert er, en wanneer?</h2>
          <ol className="mt-10 border-l-4 border-primary">
            {b.kalender.map((k) => (
              <li key={k.titel} className="relative grid gap-1 pb-10 pl-7 last:pb-0 md:grid-cols-[17rem_1fr] md:gap-8 md:pl-10">
                <span aria-hidden className={`absolute -left-[14px] top-1 h-6 w-6 rounded-full border-4 border-primary ${k.status === "vast" ? "bg-primary" : "bg-white"}`} />
                <p className="font-sora text-lg font-bold text-primary"><time dateTime={k.datum}>{k.wanneer}</time></p>
                <div>
                  <h3 className="font-sora text-xl font-bold text-[#0b1220]">{k.titel}</h3>
                  <p className="font-lato mt-2 max-w-2xl text-lg leading-relaxed text-slate-700">{k.tekst}</p>
                  {k.status === "plan" && <p className="font-lato mt-2 text-base font-bold text-[#9a4a00]">Dit staat nog niet vast.</p>}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="checklist" className="bg-[#EFF5FF] px-6 py-16 md:px-10 md:py-24">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <div>
            <h2 id="checklist" className={KOP}>Waar moet u aan voldoen?</h2>
            <p className="font-lato mt-4 text-lg leading-relaxed text-slate-700">Loop de lijst door en vink af wat al klaar is. Wat overblijft, is uw werklijst.</p>
          </div>
          <Checklist punten={b.checklist} />
        </div>
      </section>

      <section aria-labelledby="hulp" className="px-6 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-6xl">
          <h2 id="hulp" className={KOP}>Hoe wij u helpen</h2>
          <p className="font-lato mt-4 max-w-2xl text-lg leading-relaxed text-slate-700">
            Wij geven geen juridisch advies. Wij zorgen dat uw website en online systeem klaar zijn voor de nieuwe situatie.
          </p>
          <div className="mt-10 grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-14">
            <a href={`${DEMO_URL}/${b.slug}/`} target="_blank" rel="noopener" className="group block">
              <Image src={`/branches/demo-${b.slug}.webp`} alt={`Voorbeeldwebsite voor ${b.meervoud}`} width={1440} height={900} sizes="(min-width:1024px) 640px, 100vw" className="h-auto w-full rounded-2xl shadow-[0_24px_60px_-24px_rgba(11,18,32,0.5)]" />
              <Image src={`/branches/demo-${b.slug}-app.webp`} alt="Het scherm na het inloggen" width={1440} height={900} sizes="(min-width:1024px) 420px, 70vw" className="relative -mt-[16%] ml-auto h-auto w-[68%] rounded-xl shadow-[0_18px_50px_-16px_rgba(11,18,32,0.6)] transition duration-500 group-hover:-translate-y-2" />
              <span className="font-lato mt-5 inline-flex items-center gap-2 text-lg font-bold text-primary underline-offset-4 group-hover:underline">Open de voorbeeldsite <ArrowUpRight className="h-5 w-5" aria-hidden /></span>
            </a>
            <dl className="divide-y divide-slate-200">
              {b.hulp.map((h) => (
                <div key={h.titel} className="py-5 first:pt-0">
                  <dt className="font-sora text-xl font-bold text-[#0b1220]">{h.titel}</dt>
                  <dd className="font-lato mt-1.5 text-lg leading-relaxed text-slate-700">{h.tekst}</dd>
                </div>
              ))}
            </dl>
          </div>
          {b.meer && <Link href={b.meer.href} className="font-lato mt-10 inline-flex min-h-[44px] items-center gap-2 text-lg font-bold text-primary underline-offset-4 hover:underline">{b.meer.label} <ArrowRight className="h-5 w-5" aria-hidden /></Link>}
        </div>
      </section>

      <Aanbieding voor={`uw ${{ zonnepanelen: "zonnepanelenbedrijf", transport: "transportbedrijf" }[b.slug as string] ?? b.naam.toLowerCase()}`} />

      <section aria-labelledby="vragen" className="px-6 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-3xl">
          <h2 id="vragen" className={KOP}>Veelgestelde vragen</h2>
          <div className="mt-8 divide-y divide-slate-200 border-y border-slate-200">
            {b.faq.map((f) => (
              <details key={f.question} className="py-5">
                <summary className="font-sora cursor-pointer text-lg font-bold text-[#0b1220]">{f.question}</summary>
                <p className="font-lato mt-3 text-lg leading-relaxed text-slate-700">{f.answer}</p>
              </details>
            ))}
          </div>
          <h2 className="font-sora mt-14 text-xl font-bold text-[#0b1220]">Bronnen</h2>
          <ul className="font-lato mt-3 space-y-2 text-base">
            {b.bronnen.map((x) => <li key={x.url}><a href={x.url} target="_blank" rel="noopener" className="text-primary underline underline-offset-4">{x.naam}</a></li>)}
          </ul>
          <p className="font-lato mt-5 text-base leading-relaxed text-slate-600">Gecontroleerd op {datum}. Regels kunnen wijzigen; kijk bij de bron of vraag uw adviseur voordat u een besluit neemt.</p>
          <p className="font-lato mt-8 text-lg">Andere branche? Bekijk <Link href="/regels-2027" className="font-bold text-primary underline underline-offset-4">de regels die voor iedere ondernemer gelden</Link>.</p>
        </div>
      </section>
    </div>
  );
}
