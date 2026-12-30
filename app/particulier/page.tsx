import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import FotoAchtergrond from "@/components/FotoAchtergrond";
import ThemaProef from "@/components/particulier/ThemaProef";
import ActieBalk from "@/components/particulier/ActieBalk";
import { PARTICULIER_ACTIE } from "@/lib/particulier-actie";
import JsonLd from "@/components/seo/JsonLd";
import { buildFaqPageSchema, buildParticulierServiceSchema, PARTICULIER_OMSCHRIJVING } from "@/lib/json-ld";
import { FOTOS, fotoUrl } from "@/lib/fotos";
import Sterren from "@/components/particulier/Sterren";
import { MEER_THEMAS, PARTICULIER_KLEINE_LETTERTJES, RUSTIGE_THEMAS, THEMA_GROEPEN, THEMAS } from "@/lib/particulier";
import { pageAlternates, SITE_URL } from "@/lib/seo-config";

const PAD = "/particulier";
const OMSCHRIJVING = PARTICULIER_OMSCHRIJVING;

export const metadata: Metadata = {
  title: "Eigen website voor particulieren | €5,99 p/m",
  keywords: ["gratis website particulier", "geboortesite", "in memoriam website", "huis te koop website", "website huisdier overleden", "loterijpot", "eigen website particulier"],
  description: OMSCHRIJVING,
  alternates: pageAlternates(PAD),
  openGraph: { images: ["/opengraph-image"], title: "Een eigen website voor de momenten die ertoe doen | Allesis", description: OMSCHRIJVING, url: `${SITE_URL}${PAD}`, locale: "nl_NL" },
};

const FAQ = [
  { question: "Wat kost een thema-site voor particulieren?", answer: "Het maken is gratis. Met de actie betaalt u €5,99 per maand inclusief btw, in één keer: €71,88 voor 12 maanden. De actieprijs geldt 12 maanden (minimaal en maximaal 1 jaar); daarna geldt een andere prijs. Website en hosting bij Vercel zijn inbegrepen; een domeinnaam en e-mail niet. Eén update per maand is inbegrepen. Domeinnaam koppelen kan in overleg: alleen als u bruikbare inloggegevens aanlevert en het soepel gaat. Is het lastig, dan doen wij het niet, of tegen €65 ex btw (€78,65 incl. btw) per uur." },
  { question: "Moet ik zelf iets technisch doen?", answer: "Nee. U stuurt foto's en tekst per mail of WhatsApp, wij zetten alles netjes online." },
  { question: "Kan iedereen mijn site zien?", answer: "Dat bepaalt u. Een huis te koop-site is juist openbaar; een geboortesite of in memoriam-site kunnen we afschermen met een wachtwoord en uit Google houden." },
  { question: "Bouwen jullie elke site?", answer: "Alles gebeurt op basis van acceptatie. Wij kunnen een aanvraag zonder opgave van reden weigeren en bouwen geen sites met haat, discriminatie of illegale inhoud." },
];

export default function ParticulierPage() {
  return (
    <div className="bg-white">
      <JsonLd data={[buildParticulierServiceSchema(), buildFaqPageSchema(FAQ)]} />

      {PARTICULIER_ACTIE && <div className="bg-white px-6 pb-6 pt-32 md:px-10"><ActieBalk /><p className="font-lato mx-auto mt-3 max-w-6xl text-right font-bold">{[["th", "ไทย"], ["en", "English"], ["zh", "中文"]].map(([c, n]) => <a key={c} href={`/${c}/particulier`} lang={c} className="ml-4 inline-block py-2 text-primary underline">{n}</a>)}</p></div>}

      <aside className={`bg-[#1a0f0a] px-6 pb-8 text-[#fff6e9] md:px-10 ${PARTICULIER_ACTIE ? "pt-8" : "pt-32"}`}>
        <Link href="/voorbeeld/cake-bakken" className="group mx-auto flex max-w-6xl flex-wrap items-center gap-5 rounded-3xl border border-[#ffb23e]/40 bg-[#ffb23e]/10 p-4 transition hover:bg-[#ffb23e]/20">
          {/* eslint-disable-next-line @next/next/no-img-element -- eigen, al verkleinde webp */}
          <img src="/cake/twee-cakes.webp" alt="" className="h-24 w-32 rounded-2xl object-cover transition group-hover:scale-105" />
          <span className="min-w-[14rem] flex-1">
            <span className="font-lato block text-xs font-bold uppercase tracking-[0.16em] text-[#ffc46b]">Nieuw voorbeeld</span>
            <span className="font-sora mt-1 block text-2xl font-bold">Bak een cake op uw scherm</span>
          </span>
          <span className="font-lato inline-flex items-center gap-2 rounded-full bg-[#ffb23e] px-6 py-3 font-bold text-[#1a0f0a]">Probeer het <ArrowRight className="h-4 w-4" aria-hidden /></span>
        </Link>
      </aside>

      <section className="relative overflow-hidden bg-[#0b1220] px-6 pb-20 pt-16 text-white md:px-10 md:pb-24 md:pt-20">
        <FotoAchtergrond foto={FOTOS.woonkamer} prioriteit sterkte="midden" />
        <div className="relative mx-auto max-w-6xl">
          <p className="font-lato text-xs font-bold uppercase tracking-[0.16em] text-slate-300">Voor particulieren</p>
          <h1 className="font-sora mt-3 max-w-3xl text-[clamp(2.2rem,5.4vw,4rem)] font-bold leading-[1.04] tracking-tight">
            Een eigen website voor de momenten die ertoe doen.
          </h1>
          <p className="font-lato mt-6 max-w-2xl text-lg leading-relaxed text-slate-200">
            Een huis dat u verkoopt. Een kind dat opgroeit. Iemand die u mist, mens of dier. Wij maken er gratis een eigen
            website van, op een eigen webadres. Met hosting erbij €71,88 voor het eerste jaar.
          </p>
          <div className="mt-8 flex flex-wrap items-end gap-6">
            <div>
              <p className="font-sora text-5xl font-bold">€5,99</p>
              <p className="font-lato text-sm text-slate-300">per maand incl. btw en hosting · €71,88 in één keer voor 12 maanden</p>
            </div>
            <a href="#themas" className="font-lato inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-bold text-[#0b1220] transition hover:bg-slate-100">
              Kies uw thema <ArrowRight className="h-4 w-4" aria-hidden />
            </a>
          </div>
        </div>
      </section>

      <ThemaProef />

      <section id="themas" className="relative scroll-mt-20 bg-gradient-to-b from-[#fffaf0] via-white to-white px-6 py-16 md:px-10 md:py-24">
        <Sterren />
        <div className="relative mx-auto max-w-6xl">
          <h2 className="font-sora text-3xl font-bold tracking-tight text-[#0b1220]">Kies een thema</h2>
          <p className="font-lato mt-3 max-w-2xl text-slate-600">Elk thema heeft een voorbeeldsite, zodat u precies ziet wat u krijgt.</p>
          {THEMA_GROEPEN.map((g) => (
          <div key={g.titel} className="mt-12">
          <h3 className="font-sora flex items-center gap-3 text-xl font-bold text-[#0b1220]"><span aria-hidden className="text-[#d4a536]">✦</span>{g.titel}<span aria-hidden className="h-px flex-1 bg-gradient-to-r from-[#d4a536]/60 to-transparent" /></h3>
          <ul className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {g.slugs.map((slug) => THEMAS.find((t) => t.slug === slug)!).map((t) => (
              <li key={t.slug} className={`group relative flex flex-col overflow-hidden rounded-2xl border bg-white transition hover:shadow-lg ${RUSTIGE_THEMAS.includes(t.slug) ? "border-slate-200 hover:border-slate-400" : "border-[#d4a536]/30 hover:border-[#d4a536]"}`}>
                <Link href={`${PAD}/${t.slug}`} className="block aspect-[16/9] overflow-hidden bg-slate-100">
                  {/* eslint-disable-next-line @next/next/no-img-element -- Unsplash hotlink */}
                  <img src={fotoUrl(t.foto, 800)} alt={t.foto.alt} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                </Link>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-2xl" aria-hidden>{t.emoji}</p>
                  <h3 className="font-sora mt-2 text-lg font-bold text-[#0b1220]">
                    <Link href={`${PAD}/${t.slug}`} className="hover:underline">{t.naam}</Link>
                  </h3>
                  <p className="font-lato mt-1.5 flex-1 text-[15px] leading-relaxed text-slate-600">{t.kort}</p>
                  <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                    <Link href={`${PAD}/${t.slug}`} className="font-lato inline-flex items-center gap-1 font-bold text-primary">
                      Meer info <ArrowRight className="h-4 w-4" aria-hidden />
                    </Link>
                    <Link href={t.voorbeeld.startsWith("#") ? `${PAD}/${t.slug}${t.voorbeeld}` : t.voorbeeld} className="font-lato font-bold text-slate-600 underline underline-offset-4 hover:text-[#0b1220]">
                      Bekijk voorbeeld
                    </Link>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          </div>
          ))}
          <ul className="mt-12 grid">
            <li className="flex flex-col rounded-2xl border border-dashed border-slate-300 p-6">
              <p className="text-2xl" aria-hidden>✨</p>
              <h3 className="font-sora mt-2 text-lg font-bold text-[#0b1220]">Iets anders in gedachten?</h3>
              <ul className="font-lato mt-3 flex-1 space-y-1.5 text-[15px] text-slate-600">
                {MEER_THEMAS.map((m) => (
                  <li key={m} className="flex gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden />{m}</li>
                ))}
              </ul>
              <Link href="/contact" className="font-lato mt-5 inline-flex items-center gap-1 text-sm font-bold text-primary">
                Vraag het ons <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </li>
          </ul>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-50 px-6 py-16 md:px-10 md:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-3">
          {[
            ["1. Kies een thema", "Bekijk de voorbeelden en kies wat bij u past."],
            ["2. Stuur foto's en tekst", "Per mail of WhatsApp. Wij helpen met de tekst als u dat wilt."],
            ["3. Online, op uw eigen adres", "Binnen enkele werkdagen staat uw site live. Daarna één update per maand inbegrepen."],
          ].map(([t, x]) => (
            <div key={t}>
              <p className="font-sora text-lg font-bold text-[#0b1220]">{t}</p>
              <p className="font-lato mt-2 text-slate-600">{x}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-16 md:px-10 md:py-20">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-sora text-3xl font-bold tracking-tight text-[#0b1220]">Veelgestelde vragen</h2>
          <div className="mt-6 divide-y divide-slate-200 border-y border-slate-200">
            {FAQ.map((f) => (
              <details key={f.question} className="py-4">
                <summary className="font-sora cursor-pointer font-bold text-[#0b1220]">{f.question}</summary>
                <p className="font-lato mt-3 leading-relaxed text-slate-600">{f.answer}</p>
              </details>
            ))}
          </div>
          <div className="mt-10 rounded-2xl bg-slate-50 p-6">
            <p className="font-sora text-sm font-bold text-[#0b1220]">De kleine lettertjes</p>
            <ul className="font-lato mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-slate-600">
              {PARTICULIER_KLEINE_LETTERTJES.map((k) => <li key={k}>{k}</li>)}
            </ul>
            <p className="font-lato mt-3 text-sm text-slate-600">
              Zie ook de <Link href="/voorwaarden#particulier" className="underline">algemene voorwaarden</Link>.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
