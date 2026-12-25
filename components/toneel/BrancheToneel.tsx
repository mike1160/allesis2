"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { demoLink } from "@/lib/regel-paden";
import type { RegelBranche } from "@/lib/regels-2027";
import { TONEEL, type ToneelTaal } from "@/lib/toneel-teksten";
import Scene from "./Scene";

type Branche = { slug: RegelBranche["slug"]; naam: string; opdracht: string; belofte: string; regels: string };

/** Homepage: branches die u zelf kunt uitproberen, met de regels voor 2027 en de voorbeeldsite erbij. */
export default function BrancheToneel({ taal, branches }: { taal: ToneelTaal; branches: Branche[] }) {
  const [nr, setNr] = useState(0);
  const b = branches[nr], t = TONEEL[taal], demo = demoLink(taal, b.slug);
  return (
    <section id="branches-2027" aria-labelledby="toneel-titel" className="scroll-mt-16 bg-diep text-white">
      <div className="mx-auto max-w-6xl px-6 pb-8 pt-14 md:px-10 md:pt-20">
        <h2 id="toneel-titel" className={`font-sora max-w-3xl text-[clamp(1.8rem,3.8vw,2.8rem)] font-extrabold tracking-tight text-balance ${taal === "th" ? "leading-[1.35]" : "leading-[1.1]"}`}>{t.titel}</h2>
        <p className="font-lato mt-4 max-w-2xl text-lg leading-relaxed text-white/85">{t.tekst}</p>
        <div role="group" aria-label={t.kies} className="mt-8 grid grid-cols-2 gap-2 lg:grid-cols-3">
          {branches.map((x, i) => (
            <button
              key={x.slug}
              type="button"
              aria-pressed={i === nr}
              onClick={() => setNr(i)}
              className={`font-sora min-h-[60px] rounded-2xl px-4 py-3 text-left text-base font-bold leading-snug transition [overflow-wrap:anywhere] md:px-5 md:text-lg ${i === nr ? "bg-actie text-[#0b1220]" : "bg-white/10 text-white hover:bg-white/20"}`}
            >
              {x.naam}
              <span className={`font-lato hidden text-sm font-normal sm:block ${i === nr ? "text-[#0b1220]/80" : "text-white/75"}`}>{x.opdracht}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="relative h-[clamp(540px,58vw,660px)] w-full"><Scene key={b.slug} slug={b.slug} taal={taal} /></div>
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 md:px-10 lg:flex-row lg:items-center lg:justify-between">
        <p className="font-sora max-w-xl text-2xl font-bold leading-snug" aria-live="polite">{b.belofte}</p>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Link href={b.regels} aria-label={`${t.regels}: ${b.naam}`} className="font-lato inline-flex min-h-[54px] items-center justify-center gap-2 rounded-xl bg-actie px-6 font-bold text-[#0b1220] transition hover:bg-actie-donker">
            {t.regels} <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <a href={demo.href} target="_blank" rel="noopener" className="font-lato inline-flex min-h-[54px] items-center justify-center gap-2 rounded-xl border border-white/40 px-6 font-bold transition hover:bg-white/10">
            {t.open}{demo.nb} <ArrowUpRight className="h-4 w-4" aria-hidden />
          </a>
        </div>
      </div>
      <p className="font-lato mx-auto max-w-6xl px-6 pb-12 text-sm text-white/75 md:px-10">
        {t.klein}{" "}
        <Link href="/voorwaarden#express" hrefLang="nl" className="underline underline-offset-4 hover:text-white">{t.voorwaarden}</Link>
      </p>
    </section>
  );
}
