import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/seo/JsonLd";
import BeveiligingsCheck from "@/components/kennis/BeveiligingsCheck";
import { buildFaqPageSchema } from "@/lib/json-ld";
import { pageAlternates, SITE_URL } from "@/lib/seo-config";

const PAD = "/beveiligingscheck";
const OMSCHRIJVING =
  "Gratis website beveiligingscheck: controleer binnen seconden of uw website HTTPS, HSTS, Content-Security-Policy en andere security headers goed heeft ingesteld.";

export const metadata: Metadata = {
  title: "Gratis website beveiligingscheck (security headers)",
  description: OMSCHRIJVING,
  alternates: pageAlternates(PAD),
  openGraph: { images: ["/opengraph-image"], title: "Gratis website beveiligingscheck | Allesis", description: OMSCHRIJVING, url: `${SITE_URL}${PAD}`, locale: "nl_NL" },
};

const FAQ = [
  { question: "Wat controleert de beveiligingscheck?", answer: "HTTPS, HSTS, Content-Security-Policy, clickjacking-bescherming, X-Content-Type-Options, Referrer-Policy, Permissions-Policy en of uw server een softwareversie prijsgeeft." },
  { question: "Is een score van 100 een garantie dat mijn site veilig is?", answer: "Nee. De check kijkt naar de basisinstellingen van uw webserver. Verouderde plug-ins, zwakke wachtwoorden of lekken in de code ziet hij niet. Wel is een lage score een duidelijk teken dat de basis niet op orde is." },
  { question: "Slaan jullie mijn gegevens op?", answer: "Nee. We vragen alleen de openbare headers van uw homepage op en bewaren niets." },
];

export default function BeveiligingscheckPage() {
  const app = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Allesis beveiligingscheck",
    url: `${SITE_URL}${PAD}`,
    applicationCategory: "SecurityApplication",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
    description: OMSCHRIJVING,
    provider: { "@type": "Organization", name: "Allesis", url: SITE_URL },
  };
  return (
    <div className="bg-white pt-[4.25rem]">
      <JsonLd data={[app, buildFaqPageSchema(FAQ)]} />
      <section className="border-b border-slate-200 bg-slate-50 px-6 py-16 md:px-10 md:py-20">
        <div className="mx-auto max-w-3xl">
          <p className="font-lato text-xs font-bold uppercase tracking-[0.16em] text-primary">Gratis tool</p>
          <h1 className="font-sora mt-3 text-[clamp(2rem,4.5vw,3.2rem)] font-bold leading-[1.1] tracking-tight text-[#0b1220]">
            Hoe veilig is uw website ingesteld?
          </h1>
          <p className="font-lato mt-5 text-lg leading-relaxed text-slate-600">
            Vul uw domeinnaam in. Binnen een paar seconden ziet u welke beveiligingsinstellingen goed staan en welke ontbreken, met uitleg in gewone taal.
          </p>
          <div className="mt-8">
            <BeveiligingsCheck />
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-3xl px-6 py-14 md:px-10">
        <h2 className="font-sora text-2xl font-bold text-[#0b1220]">Veelgestelde vragen</h2>
        <div className="mt-5 divide-y divide-slate-200 border-y border-slate-200">
          {FAQ.map((f) => (
            <details key={f.question} className="py-4">
              <summary className="font-sora cursor-pointer font-bold text-[#0b1220]">{f.question}</summary>
              <p className="font-lato mt-3 leading-relaxed text-slate-600">{f.answer}</p>
            </details>
          ))}
        </div>
        <p className="font-lato mt-8 text-slate-600">
          Meer weten? Lees de <Link href="/cybersecurity/website-beveiligen-checklist" className="font-bold text-primary underline underline-offset-4">checklist website beveiligen</Link> of bekijk{" "}
          <Link href="/cybersecurity" className="font-bold text-primary underline underline-offset-4">alles over cybersecurity bij Allesis</Link>.
        </p>
      </section>
    </div>
  );
}
