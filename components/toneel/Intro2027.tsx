import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import { regelPad, VOLGORDE } from "@/lib/regel-paden";
import { TONEEL, type ToneelTaal } from "@/lib/toneel-teksten";

const RIJEN = [VOLGORDE.slice(), [...VOLGORDE.slice(3), ...VOLGORDE.slice(0, 3)].map((s, i) => (i % 2 ? `${s}-app` : s))];

/** Muur van echte voorbeeldschermen die langzaam voorbijschuift, met de boodschap ervoor. */
export default function Intro2027({ taal }: { taal: ToneelTaal }) {
  const t = TONEEL[taal];
  return (
    <section aria-labelledby="intro-2027" className="relative isolate overflow-hidden bg-[#0b1220] text-white">
      <div aria-hidden className="intro-muur pointer-events-none absolute -z-10">
        {RIJEN.map((rij, r) => (
          <div key={r} className="intro-rij" data-terug={r ? "" : undefined}>
            {[...rij, ...rij].map((s, i) => (
              <Image key={i} src={`/branches/demo-${s}.webp`} alt="" width={1440} height={900} sizes="(min-width:1024px) 620px, 340px" className="intro-scherm" />
            ))}
          </div>
        ))}
      </div>
      <div aria-hidden className="intro-schaduw absolute inset-0 -z-10" />
      <div className="mx-auto flex min-h-[640px] max-w-6xl flex-col justify-end px-6 pb-14 pt-[300px] md:min-h-[clamp(620px,56vw,820px)] md:justify-center md:px-10 md:py-24">
        <h2 id="intro-2027" className={`font-sora max-w-[13ch] text-balance text-[clamp(2.5rem,6.4vw,5.4rem)] font-extrabold tracking-[-0.03em] ${taal === "th" ? "leading-[1.25]" : "leading-[1]"}`}>
          {t.introTitel[0]} <span className="mt-3 block text-[0.62em] leading-[1.12] text-[#ffb066]">{t.introTitel[1]}</span>
        </h2>
        <p className="font-lato mt-6 max-w-[34rem] text-lg leading-relaxed text-white/95 md:text-xl">{t.introTekst}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href="#branches-2027" className="font-lato inline-flex min-h-[56px] items-center justify-center gap-2 rounded-xl bg-actie px-7 text-lg font-bold text-[#0b1220] transition hover:bg-actie-donker">
            {t.introSpeel} <ArrowDown className="h-5 w-5" aria-hidden />
          </a>
          <Link href={regelPad(taal)} className="font-lato inline-flex min-h-[56px] items-center justify-center gap-2 rounded-xl border-2 border-white/60 bg-[#0b1220]/60 px-7 text-lg font-bold transition hover:bg-[#0b1220]">
            {t.introRegels} <ArrowRight className="h-5 w-5" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
