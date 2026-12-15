import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { VRAGEN } from "@/lib/kennis/vragen";
import { DEFINITIE } from "@/lib/hosting-pakketten";
import { pageAlternates, SITE_URL } from "@/lib/seo-config";

const OMSCHRIJVING = "Eerlijke antwoorden op veelgestelde vragen over een gratis website bij hosting: wat het kost, waar u aan vastzit en wanneer u beter iets anders kiest.";

export const metadata: Metadata = {
  title: "Vragen en antwoorden over een gratis website bij hosting",
  description: OMSCHRIJVING,
  alternates: pageAlternates("/vragen"),
  openGraph: { images: ["/opengraph-image"], title: "Vragen en antwoorden | Allesis", description: OMSCHRIJVING, url: `${SITE_URL}/vragen`, locale: "nl_NL", type: "website" },
};

export default function VragenPage() {
  return (
    <div className="bg-white px-6 pb-20 pt-32 md:px-10 md:pt-40">
      <div className="mx-auto max-w-3xl">
        <h1 className="font-sora text-[clamp(2rem,4.5vw,3.2rem)] font-bold leading-[1.1] tracking-tight text-[#0b1220]">
          Vragen over een gratis website bij hosting
        </h1>
        <p className="font-lato mt-5 text-lg leading-relaxed text-slate-600">{DEFINITIE} Hier leest u wat dat kost en waar u op moet letten.</p>
        <ul className="mt-10 space-y-4">
          {VRAGEN.map((v) => (
            <li key={v.slug}>
              <Link href={`/vragen/${v.slug}`} className="block rounded-2xl border border-slate-200 p-6 no-underline transition hover:border-slate-400">
                <h2 className="font-sora flex items-center justify-between gap-4 text-xl font-bold text-[#0b1220]">
                  {v.titel} <ArrowRight className="h-5 w-5 shrink-0 text-slate-400" aria-hidden />
                </h2>
                <p className="font-lato mt-2 leading-relaxed text-slate-600">{v.intro}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
