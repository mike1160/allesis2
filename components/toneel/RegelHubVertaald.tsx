import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { regelPad, regelTalen, VOLGORDE } from "@/lib/regel-paden";
import { REGEL_FOTO } from "@/lib/regels-2027";
import { REGELS_VERTAALD } from "@/lib/regels-vertaald";
import { SITE_URL } from "@/lib/seo-config";
import { REGEL_TEKST, TONEEL_BRANCHE, type VertaaldeTaal } from "@/lib/toneel-teksten";
import AanbiedingVertaald from "./AanbiedingVertaald";

export function hubMetadata(taal: VertaaldeTaal): Metadata {
  const t = REGEL_TEKST[taal], url = SITE_URL + regelPad(taal);
  return { title: { absolute: `${t.hubTitel} | Allesis` }, description: t.hubMeta, alternates: { canonical: url, languages: regelTalen() }, openGraph: { images: ["/opengraph-image"], title: t.hubTitel, description: t.hubMeta, url, locale: t.locale, type: "website" } };
}

export default function RegelHubVertaald({ taal }: { taal: VertaaldeTaal }) {
  const t = REGEL_TEKST[taal], th = taal === "th";
  return (
    <div lang={taal} className="bg-white pt-[4.25rem]">
      <header className="bg-diep px-6 py-14 text-white md:px-10 md:py-20">
        <div className="mx-auto max-w-6xl">
          <h1 className={`font-sora max-w-4xl text-[clamp(2rem,5vw,3.8rem)] font-extrabold tracking-tight text-balance ${th ? "leading-[1.3]" : "leading-[1.05]"}`}>{t.hubH1}</h1>
          <p className="font-lato mt-6 max-w-2xl text-xl leading-relaxed text-white/90">{t.hubTekst}</p>
        </div>
      </header>
      <section aria-label={t.alle} className="grid sm:grid-cols-2 lg:grid-cols-3">
        {VOLGORDE.map((slug) => (
          <Link key={slug} href={regelPad(taal, slug)} className="group relative flex min-h-[380px] flex-col justify-end overflow-hidden p-7 text-white md:p-10 lg:min-h-[460px]">
            <Image src={`/branches/${REGEL_FOTO[slug]}.webp`} alt="" fill sizes="(min-width:1024px) 34vw, (min-width:640px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
            <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#0b1220] via-[#0b1220]/70 to-[#0b1220]/10" />
            <span className="relative">
              <span className="font-sora block text-3xl font-extrabold leading-tight">{TONEEL_BRANCHE[taal][slug].naam}</span>
              <span className="font-lato mt-3 block text-lg leading-relaxed text-white/90">{REGELS_VERTAALD[taal][slug].h1}</span>
              <span className="font-lato mt-5 inline-flex items-center gap-2 text-lg font-bold text-[#ffb066]">{t.bekijk} <ArrowRight className="h-5 w-5" aria-hidden /></span>
            </span>
          </Link>
        ))}
      </section>
      <AanbiedingVertaald taal={taal} />
    </div>
  );
}
