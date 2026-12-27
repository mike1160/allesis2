import type { Metadata } from "next";
import Link from "next/link";
import VerhuisAanvraag from "@/components/check/VerhuisAanvraag";
import { EXPRESS_ACTIEF } from "@/lib/hosting-pakketten";
import { pageAlternates, SITE_URL } from "@/lib/seo-config";

export const metadata: Metadata = {
  title: "Overstappen naar Allesis: zo makkelijk is het",
  description: "U vraagt één code op, wij regelen de rest. Uitleg in gewone taal over overstappen met uw website, met een kant-en-klaar briefje.",
  alternates: pageAlternates("/overstappen"),
  openGraph: { images: ["/opengraph-image"], title: "Overstappen naar Allesis", url: `${SITE_URL}/overstappen`, locale: "nl_NL", type: "website" },
};

const STAPPEN = [
  { n: "1", titel: "U vraagt één code op", tekst: "Dat is de verhuiscode. Zie het als de sleutel van uw webadres. Hieronder staat een briefje dat u zo kunt versturen." },
  { n: "2", titel: "U geeft de code aan ons", tekst: "Wij bouwen intussen uw nieuwe website. U kijkt eerst of u hem mooi vindt." },
  { n: "3", titel: "Wij verhuizen, u leunt achterover", tekst: "Uw webadres blijft hetzelfde. Daarna zegt u de oude dienst op." },
];

export default function OverstappenPage() {
  return (
    <div className="bg-[#FFF7EC] px-6 pb-20 pt-28 md:px-10 md:pt-32">
      <div className="mx-auto max-w-5xl">
        <h1 className="font-sora text-[clamp(2rem,4.6vw,3.2rem)] font-black leading-tight tracking-tight text-[#0b1220]">Overstappen? Wij doen het moeilijke werk.</h1>
        <p className="font-lato mt-4 max-w-2xl text-xl text-slate-700">U hoeft geen computerkenner te zijn. Kunt u een mailtje sturen? Dan kunt u dit.</p>

        <ol className="mt-10 grid gap-4 md:grid-cols-3">
          {STAPPEN.map((s) => (
            <li key={s.n} className="rounded-3xl bg-white p-6 shadow-sm">
              <span className="font-sora flex h-12 w-12 items-center justify-center rounded-full bg-[#ef8030] text-xl font-black text-[#0b1220]">{s.n}</span>
              <p className="font-sora mt-4 text-lg font-bold text-[#0b1220]">{s.titel}</p>
              <p className="font-lato mt-2 text-slate-600">{s.tekst}</p>
            </li>
          ))}
        </ol>

        <div role="note" className="font-lato mt-6 rounded-2xl border-2 border-[#c2410c] bg-white p-5 text-lg font-bold text-[#0b1220]">
          Let op: zeg nog niets op. Eerst verhuizen, dan pas opzeggen. Anders kunnen uw website en e-mail uitvallen.
        </div>

        <h2 className="font-sora mt-14 text-2xl font-bold text-[#0b1220]">Uw briefje om de verhuiscode op te vragen</h2>
        <div className="mt-4"><VerhuisAanvraag /></div>

        <h2 className="font-sora mt-14 text-2xl font-bold text-[#0b1220]">Liever niet verhuizen? Kan ook.</h2>
        <div className="mt-4 rounded-3xl bg-white p-6 shadow-sm md:p-8">
          <p className="font-lato text-lg text-slate-700">U laat uw webadres en e-mail bij uw huidige bedrijf. Er komt alleen een wegwijzer te staan naar uw nieuwe website bij ons. Bezoekers typen hetzelfde adres en merken niets.</p>
          <p className="font-lato mt-3 text-lg text-slate-700">Uw oude bedrijf blijft u dan wel rekenen voor het webadres en de e-mail. De oude websiteruimte kunt u opzeggen zodra de nieuwe site draait, als uw e-mail daar niet aan vastzit. Dat zoeken wij met u uit.</p>
        </div>

        <h2 className="font-sora mt-14 text-2xl font-bold text-[#0b1220]">Wat kost het?</h2>
        <div className="mt-4 rounded-3xl bg-[#0b1220] p-6 text-white md:p-8">
          <p className="font-sora text-2xl font-extrabold">{EXPRESS_ACTIEF ? "Eerste jaar € 99, daarna € 20 per maand" : "€ 20 per maand"} <span className="text-base font-bold text-white/70">ex btw</span></p>
          <p className="font-lato mt-2 text-lg text-white/85">De nieuwe website bouwen wij gratis. Verhuizen of laten staan kost hetzelfde.</p>
          <p className="font-lato mt-2 text-sm text-white/70">{EXPRESS_ACTIEF ? "De € 99 geldt voor de eerste 50 aanmeldingen. " : ""}Minimaal 1 jaar. <Link href={EXPRESS_ACTIEF ? "/voorwaarden#express" : "/voorwaarden"} className="underline">Lees de voorwaarden</Link>.</p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <Link href={EXPRESS_ACTIEF ? "/hosting?pakket=express#hosting-bestellen" : "/hosting#hosting-bestellen"} className="font-lato inline-flex min-h-[54px] items-center justify-center rounded-xl bg-[#ef8030] px-7 font-bold text-[#0b1220]">Ik wil overstappen</Link>
            <Link href="/contact#offerte" className="font-lato inline-flex min-h-[54px] items-center justify-center rounded-xl border border-white/40 px-7 font-bold">Help mij even</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
