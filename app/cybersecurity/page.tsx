import FotoAchtergrond from "@/components/FotoAchtergrond";
import { FOTOS } from "@/lib/fotos";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Lock, ShieldCheck, KeyRound, Database, Server, Mail } from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import { buildFaqPageSchema } from "@/lib/json-ld";
import { ARTIKELEN } from "@/lib/kennis/artikelen";
import { datumsVan } from "@/lib/pagina-datums";
import { pageAlternates, SITE_URL } from "@/lib/seo-config";

const PAD = "/cybersecurity";
const OMSCHRIJVING =
  "Cybersecurity voor MKB-websites: zo beveiligt Allesis hosting, websites, klantgegevens en logins met HTTPS, security headers, 2FA, EU-database en DDoS-bescherming. Met gratis beveiligingscheck.";

export const metadata: Metadata = {
  title: "Cybersecurity: veilige hosting en websites voor het MKB",
  description: OMSCHRIJVING,
  alternates: pageAlternates(PAD),
  openGraph: { images: ["/opengraph-image"], title: "Cybersecurity bij Allesis", description: OMSCHRIJVING, url: `${SITE_URL}${PAD}`, locale: "nl_NL" },
};

const MAATREGELEN = [
  { icon: Lock, titel: "Versleuteling overal", tekst: "HTTPS met HSTS op elke site, versleutelde opslag van gegevens en versleutelde verbindingen naar de database." },
  { icon: ShieldCheck, titel: "Strenge security headers", tekst: "Content-Security-Policy, clickjacking-bescherming en een strikte Permissions-Policy. Controleer het zelf met onze check." },
  { icon: KeyRound, titel: "Tweestapsverificatie", tekst: "2FA met een authenticator-app in het klantenpaneel. Voor beheerders van Allesis is 2FA verplicht." },
  { icon: Database, titel: "Klantgegevens afgeschermd", tekst: "Database in de EU (Ierland) met toegangsregels per gebruiker: u ziet alleen uw eigen gegevens. Wij bewaren niet meer dan nodig." },
  { icon: Server, titel: "DDoS- en botbescherming", tekst: "Hosting op het netwerk van Vercel en DNS via Cloudflare, met bescherming tegen overbelasting. Formulieren met Cloudflare Turnstile." },
  { icon: Mail, titel: "Veilige e-mail", tekst: "SPF, DKIM en DMARC ingesteld, zodat niemand uit naam van uw domein kan mailen." },
];

const FAQ = [
  { question: "Hoe beveiligt Allesis mijn website?", answer: "Met een moderne opzet zonder WordPress-plug-ins, HTTPS en HSTS, strenge security headers, DDoS-bescherming via Vercel en Cloudflare, dagelijkse back-ups (Zorgeloos en Pro) en 2FA in het klantenpaneel." },
  { question: "Waar staan mijn gegevens?", answer: "Klantgegevens staan in een database in de EU (Ierland). Websites worden geserveerd via het wereldwijde netwerk van Vercel, met datacenters in Europa en de Verenigde Staten." },
  { question: "Wat doen jullie bij een beveiligingsincident?", answer: "Wij dichten het lek direct, informeren u binnen 24 uur en helpen bij een eventuele melding aan de Autoriteit Persoonsgegevens." },
];

export default function CybersecurityPage() {
  const collectie = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Cybersecurity bij Allesis",
    url: `${SITE_URL}${PAD}`,
    description: OMSCHRIJVING,
    inLanguage: "nl-NL",
    hasPart: ARTIKELEN.map((a) => ({ "@type": "Article", "@id": `${SITE_URL}${PAD}/${a.slug}#artikel`, headline: a.titel, url: `${SITE_URL}${PAD}/${a.slug}`, author: { "@id": `${SITE_URL}/#organization` }, datePublished: datumsVan(`${PAD}/${a.slug}`)?.gepubliceerd })),
  };

  return (
    <div className="bg-white pt-[4.25rem]">
      <JsonLd data={[collectie, buildFaqPageSchema(FAQ)]} />

      <section className="relative overflow-hidden bg-[#0b1220] px-6 py-20 text-white md:px-10 md:py-24">
        <FotoAchtergrond foto={FOTOS.cyber} prioriteit />
        <div className="relative mx-auto max-w-5xl">
          <p className="font-lato text-xs font-bold uppercase tracking-[0.16em] text-slate-400">Cybersecurity</p>
          <h1 className="font-sora mt-3 max-w-3xl text-[clamp(2.1rem,5vw,3.6rem)] font-bold leading-[1.05] tracking-tight">
            Veilige hosting en websites, zonder dat u er omkijken naar heeft.
          </h1>
          <p className="font-lato mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
            De meeste hacks treffen websites met verouderde software en zwakke logins. Wij bouwen het anders: modern, zonder plug-ins, met beveiliging die standaard aan staat.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/beveiligingscheck" className="font-lato inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-bold text-[#0b1220] transition hover:bg-slate-100">
              Gratis beveiligingscheck <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link href="/techniek" className="font-lato inline-flex items-center rounded-xl border border-white/25 px-6 py-3.5 font-bold text-white transition hover:bg-white/10">
              Onze techniek uitgelegd
            </Link>
          </div>
        </div>
      </section>

      <section className="px-6 py-16 md:px-10 md:py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-sora text-3xl font-bold tracking-tight text-[#0b1220]">Wat wij standaard doen</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {MAATREGELEN.map(({ icon: Icon, titel, tekst }) => (
              <div key={titel} className="rounded-2xl border border-slate-200 p-6">
                <Icon className="h-6 w-6 text-primary" aria-hidden />
                <h3 className="font-sora mt-4 font-bold text-[#0b1220]">{titel}</h3>
                <p className="font-lato mt-2 text-[15px] leading-relaxed text-slate-600">{tekst}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-50 px-6 py-16 md:px-10 md:py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-sora text-3xl font-bold tracking-tight text-[#0b1220]">Kennisbank cybersecurity</h2>
          <p className="font-lato mt-3 max-w-2xl text-slate-600">Praktische uitleg voor ondernemers, zonder vakjargon.</p>
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {ARTIKELEN.map((a) => (
              <li key={a.slug}>
                <Link href={`${PAD}/${a.slug}`} className="group block h-full rounded-2xl border border-slate-200 bg-white p-6 no-underline transition hover:border-slate-400">
                  <p className="font-lato text-xs font-bold uppercase tracking-wider text-slate-500">{a.label.replace("Cybersecurity · ", "")}</p>
                  <p className="font-sora mt-2 text-lg font-bold text-[#0b1220]">{a.titel}</p>
                  <p className="font-lato mt-2 text-[15px] leading-relaxed text-slate-600">{a.omschrijving}</p>
                  <span className="font-lato mt-4 inline-flex items-center gap-1 text-sm font-bold text-primary">
                    Lees meer <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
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
          <p className="font-lato mt-8 text-slate-600">
            Een kwetsbaarheid gevonden? Lees onze{" "}
            <Link href="/cybersecurity/responsible-disclosure" className="font-bold text-primary underline underline-offset-4">responsible disclosure</Link>.
          </p>
        </div>
      </section>
    </div>
  );
}
