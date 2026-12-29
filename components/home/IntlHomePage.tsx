import ActieBalk from "@/components/particulier/ActieBalk";
import { PARTICULIER_ACTIE } from "@/lib/particulier-actie";
import type { Metadata } from "next";
import Image from "next/image";
import { Mail, MessageCircle } from "lucide-react";
import ExpressTrein from "@/components/home/ExpressTrein";
import FotoAchtergrond from "@/components/FotoAchtergrond";
import Branches2027 from "@/components/toneel/Branches2027";
import JsonLd from "@/components/seo/JsonLd";
import { CONTACT_EMAIL } from "@/lib/contact-kanalen";
import { FOTOS } from "@/lib/fotos";
import { EXPRESS_ACTIEF } from "@/lib/hosting-pakketten";
import { INTL_HOME } from "@/lib/intl-home";
import { buildFaqPageSchema } from "@/lib/json-ld";
import { CASES } from "@/lib/klantcases";
import { homeAlternates, type IntlTaal } from "@/lib/talen";
import { WHATSAPP_URL } from "@/lib/translations";

const WERK = [CASES.natureofthings, CASES.voque, CASES.holla, CASES.shuxin];
const KNOP = "font-lato inline-flex min-h-[52px] items-center gap-2 rounded-xl px-7 font-bold transition";
const H2 = "font-sora text-3xl font-bold tracking-tight text-[#0b1220] md:text-4xl";

export function intlMetadata(taal: IntlTaal): Metadata {
  const t = INTL_HOME[taal];
  return {
    title: { absolute: t.metaTitel },
    description: t.metaTekst,
    alternates: homeAlternates(`/${taal}`),
    openGraph: { images: ["/opengraph-image"], title: t.metaTitel, description: t.metaTekst, url: `https://allesis.nl/${taal}`, locale: t.locale, type: "website" },
  };
}

export default function IntlHomePage({ taal }: { taal: IntlTaal }) {
  const t = INTL_HOME[taal];
  const wa = `${WHATSAPP_URL}?text=${encodeURIComponent(t.waTekst)}`;
  const knoppen = (
    <div className="mt-9 flex flex-wrap gap-3">
      <a href={wa} target="_blank" rel="noopener noreferrer" className={`${KNOP} bg-white text-[#0b1220] hover:bg-white/90`}>
        <MessageCircle className="h-5 w-5" aria-hidden /> {t.whatsapp}
      </a>
      <a href={`mailto:${CONTACT_EMAIL}`} className={`${KNOP} border border-white/50 text-white hover:border-white`}>
        <Mail className="h-5 w-5" aria-hidden /> {t.mail}
      </a>
    </div>
  );
  return (
    <div lang={taal}>
      <JsonLd data={[buildFaqPageSchema(t.faq)]} />
      {EXPRESS_ACTIEF && <div className="pt-(--kop)"><ExpressTrein taal={taal} /></div>}
      {PARTICULIER_ACTIE && taal === "en" && <div className={`px-5 pb-4 ${EXPRESS_ACTIEF ? "pt-4" : "pt-32"}`}><ActieBalk taal="en" /></div>}
      <section className={`relative overflow-hidden bg-diep px-6 pb-20 text-white md:px-10 md:pb-28 ${EXPRESS_ACTIEF ? "pt-20 md:pt-28" : "pt-36 md:pt-48"}`}>
        <FotoAchtergrond foto={FOTOS.haarlem} sterkte="midden" prioriteit />
        <div className="relative mx-auto max-w-6xl">
          <h1 className="font-sora max-w-4xl text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
            {t.h1[0]}
            <br />
            {t.h1[1]}
          </h1>
          <p className="font-lato mt-6 max-w-2xl text-lg leading-relaxed text-white/85">{t.intro}</p>
          {knoppen}
        </div>
      </section>

      <Branches2027 taal={taal} />

      <section id="work" className="scroll-mt-20 bg-white px-6 py-20 md:px-10">
        <div className="mx-auto max-w-6xl">
          <h2 className={H2}>{t.werkTitel}</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {WERK.map((c) => (
              <a key={c.naam} href={c.url} target="_blank" rel="noopener noreferrer" className="group">
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
                  <Image src={c.foto} alt={c.naam} fill sizes="(min-width: 640px) 50vw, 100vw" className="object-cover object-top transition duration-500 group-hover:scale-[1.03]" />
                </div>
                <p className="font-sora mt-4 font-bold text-[#0b1220]">{c.naam}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#EFF5FF] px-6 py-20 md:px-10">
        <div className="mx-auto max-w-6xl">
          <h2 className={H2}>{t.watTitel}</h2>
          <dl className="mt-10 grid gap-x-12 gap-y-10 sm:grid-cols-2">
            {t.wat.map((w) => (
              <div key={w.titel}>
                <dt className="font-sora text-lg font-bold text-[#0b1220]">{w.titel}</dt>
                <dd className="font-lato mt-2 leading-relaxed text-slate-600">{w.tekst}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="prices" className="scroll-mt-20 bg-white px-6 py-20 md:px-10">
        <div className="mx-auto max-w-6xl">
          <h2 className={H2}>{t.prijsTitel}</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {t.plannen.map((p) => (
              <div key={p.naam} className="rounded-2xl border border-slate-200 p-8">
                <h3 className="font-sora font-bold text-[#0b1220]">{p.naam}</h3>
                <p className="mt-4"><span className="font-sora text-5xl font-extrabold text-[#0b1220]">{p.prijs}</span> <span className="font-lato text-slate-600">{t.perMaand}</span></p>
                <p className="font-lato mt-4 text-slate-600">{p.tekst}</p>
              </div>
            ))}
          </div>
          <p className="font-lato mt-6 max-w-3xl text-sm leading-relaxed text-slate-600">{t.kleine}</p>
          <h2 className={`${H2} mt-20`}>{t.stappenTitel}</h2>
          <ol className="mt-8 grid gap-8 md:grid-cols-3">
            {t.stappen.map((s, i) => (
              <li key={s} className="font-lato border-t-2 border-primary pt-5 text-lg leading-relaxed text-slate-700">
                <span className="font-bold text-primary">{i + 1}.</span> {s}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="questions" className="scroll-mt-20 bg-[#EFF5FF] px-6 py-20 md:px-10">
        <div className="mx-auto max-w-3xl">
          <h2 className={H2}>{t.faqTitel}</h2>
          <dl className="mt-8 divide-y divide-slate-200">
            {t.faq.map((f) => (
              <div key={f.question} className="py-6">
                <dt className="font-sora font-bold text-[#0b1220]">{f.question}</dt>
                <dd className="font-lato mt-2 leading-relaxed text-slate-600">{f.answer}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="contact" className="scroll-mt-20 bg-diep px-6 py-20 text-white md:px-10">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-sora text-3xl font-bold md:text-4xl">{t.slotTitel}</h2>
          <p className="font-lato mt-4 text-lg text-white/80">{t.slot}</p>
          {knoppen}
        </div>
      </section>
    </div>
  );
}
