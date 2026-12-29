import FotoAchtergrond from "@/components/FotoAchtergrond";
import { FOTOS } from "@/lib/fotos";
import { GRATIS_KLEINE_LETTERTJES, GRATIS_MAX_UREN, VERHUIS_BLOKKADE_MAANDEN } from "@/lib/gratis-website";
import type { Metadata } from "next";
import Link from "next/link";
import FaqSection from "@/components/seo/FaqSection";
import JsonLd from "@/components/seo/JsonLd";
import { buildFaqPageSchema, buildHostingServiceSchema, buildParticulierServiceSchema, type FaqItem } from "@/lib/json-ld";
import { VRAGEN } from "@/lib/kennis/vragen";
import { MAIL_PRIJS_TEKST, PARTICULIER_PAKKET } from "@/lib/hosting-pakketten";
import { pageAlternates, SITE_URL } from "@/lib/seo-config";

const PAD = "/gratis-website-bij-hosting";
const BESTELLEN = "/hosting?pakket=zorgeloos#hosting-bestellen";

export const metadata: Metadata = {
  title: "Echt gratis website — u betaalt alleen hosting (€20 p/m)",
  description:
    "Een professionele website laten maken zonder bouwkosten. U betaalt alleen hosting: €20 per maand ex btw, inclusief SSL, back-ups en helpdesk. Allesis Haarlem, voor het hele MKB.",
  alternates: pageAlternates(PAD),
  openGraph: {
    images: ["/opengraph-image"],
    title: "Echt gratis website — u betaalt alleen hosting | Allesis",
    description: "Wij bouwen uw website gratis. U betaalt alleen €20 per maand ex btw voor zorgeloze hosting.",
    url: `${SITE_URL}${PAD}`,
    locale: "nl_NL",
    type: "website",
  },
};

const INBEGREPEN = [
  { icoon: "🎨", titel: "Ontwerp in uw huisstijl", tekst: "Een moderne website met meerdere pagina's, gemaakt voor uw bedrijf. Geen standaardtemplate." },
  { icoon: "📱", titel: "Perfect op mobiel", tekst: "Ruim de helft van uw bezoekers komt via de telefoon. Daar ontwerpen we eerst voor." },
  { icoon: "✉️", titel: "Contactformulier", tekst: "Aanvragen komen direct in uw mailbox, met spambeveiliging zodat u geen rommel krijgt." },
  { icoon: "🔒", titel: "SSL en beveiliging", tekst: "Het slotje in de browser, updates en een firewall. Wij bouwen zonder WordPress en PHP, dus lekken in WordPress-plug-ins raken uw site niet." },
  { icoon: "🔍", titel: "Gevonden in Google én AI", tekst: "Basis-SEO, gestructureerde data en een llms.txt, zodat ook ChatGPT en Gemini u kennen." },
  { icoon: "🛒", titel: "Ook webshop of maatwerk", tekst: `Webshop, online boeken, koppelingen: maakt niet uit wat. Wij bouwen het gratis, tot maximaal ${GRATIS_MAX_UREN} uur werk.` },
  { icoon: "🛟", titel: "Hosting, back-ups, helpdesk", tekst: "Dagelijkse back-ups en een vast aanspreekpunt dat uw site kent. U hoeft nergens naar om te kijken." },
];

const STAPPEN = [
  { n: "1", titel: "Aanvragen", tekst: "Kies het pakket Zorgeloos en betaal per maand of per jaar met iDEAL. Duurt twee minuten." },
  { n: "2", titel: "Wij bouwen", tekst: "U geeft uw wensen, eerste teksten en foto's door via het formulier. Wij bouwen de website. U krijgt hem eerst te zien." },
  { n: "3", titel: "Online", tekst: "Akkoord? Dan zetten we hem live. U betaalt alleen de hosting van €20 per maand ex btw." },
];

const FAQ: FaqItem[] = [
  {
    question: "Is de website echt gratis?",
    answer:
      `Ja. Bij het hostingpakket Zorgeloos (€20 per maand exclusief btw, minimaal 1 jaar) bouwen wij elke website zonder bouwkosten: bedrijfssite, webshop of maatwerk, tot maximaal ${GRATIS_MAX_UREN} uur werk. U betaalt alleen de hosting. Mailhosting is een losse keuze, en werk boven de 80 uur doen wij alleen na uw akkoord.`,
  },
  {
    question: "Waarom kan Allesis een website gratis bouwen?",
    answer:
      "Wij werken met moderne techniek (Next.js) en een vaste werkwijze, waardoor een website bouwen veel minder tijd kost dan vroeger. Wij verdienen aan de hosting, die u minimaal een jaar afneemt. Zo is het voor beide partijen eerlijk.",
  },
  {
    question: "Wat gebeurt er met mijn website als ik de hosting opzeg?",
    answer:
      `De website is gekoppeld aan de hosting. Zegt u de hosting op, dan wordt de website inactief en vervalt hij. In de eerste ${VERHUIS_BLOKKADE_MAANDEN} maanden kan de website niet naar een andere partij worden verhuisd, in verband met onze bouwkosten. Uw domeinnaam blijft altijd van u.`,
  },
  {
    question: "Zit zakelijke e-mail erbij?",
    answer: `Mailhosting op uw eigen domein (bijvoorbeeld info@uwbedrijf.nl) kunt u erbij nemen voor ${MAIL_PRIJS_TEKST} exclusief btw. Wij stellen SPF, DKIM en DMARC voor u in, zodat uw mail niet in de spam belandt.`,
  },
  {
    question: "Wat voor website krijg ik gratis?",
    answer:
      `Maakt niet uit wat: een bedrijfssite, webshop, online boekingssysteem of maatwerk met koppelingen. Wij bouwen het gratis tot maximaal ${GRATIS_MAX_UREN} uur werk. Kost uw wens meer tijd, dan hoort u dat vooraf en beslist u zelf.`,
  },
  {
    question: "Hoe lang zit ik eraan vast?",
    answer: "De minimale looptijd is 1 jaar. U kunt per jaar vooruit of per maand betalen. Na het eerste jaar is de hosting jaarlijks opzegbaar.",
  },
];

export default function GratisWebsiteBijHostingPage() {
  return (
    <>
      <JsonLd data={[buildHostingServiceSchema(), buildParticulierServiceSchema(), buildFaqPageSchema(FAQ)]} />

      {/* Hero */}
      <section className="relative overflow-hidden bg-neutral-dark px-6 pb-20 pt-32 text-white md:px-10 md:pt-40">
        <FotoAchtergrond foto={FOTOS.webdesigner} prioriteit />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <p className="font-lato text-xs font-bold uppercase tracking-[0.16em] text-slate-400">Geen bouwkosten. Echt niet.</p>
            <h1 className="font-sora mt-4 text-[clamp(2.5rem,6vw,4.4rem)] font-black leading-[1.03] tracking-tight">
              Gratis website.
              <br />
              <span className="text-[#b7d98b]">U betaalt alleen hosting.</span>
            </h1>
            <p className="font-lato mt-6 max-w-xl text-lg leading-relaxed text-white/75">
              Elke website, maakt niet uit wat: bedrijfssite, webshop of maatwerk. Wij bouwen hem kosteloos, tot maximaal{" "}
              {GRATIS_MAX_UREN} uur werk. U betaalt alleen €20 per maand voor snelle, veilige hosting.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={BESTELLEN}
                className="font-lato rounded-xl bg-white px-6 py-3.5 font-bold text-neutral-dark transition hover:bg-slate-100"
              >
                Vraag uw gratis website aan →
              </Link>
              <a
                href="#hoe-werkt-het"
                className="font-lato rounded-xl border border-white/25 px-6 py-3.5 font-bold text-white transition hover:bg-white/10"
              >
                Hoe werkt het?
              </a>
            </div>
          </div>

          {/* Prijskaart */}
          <div className="rounded-3xl bg-white p-8 text-neutral-dark shadow-2xl ring-1 ring-white/10">
            <div className="flex items-baseline justify-between border-b border-gray-100 pb-4">
              <span className="font-lato text-gray-600">Website laten bouwen</span>
              <span className="font-sora text-right">
                <span className="mr-2 text-sm text-gray-400 line-through">€1.500+</span>
                <span className="text-3xl font-black text-primary">€0</span>
              </span>
            </div>
            <div className="flex items-baseline justify-between border-b border-gray-100 py-4">
              <span className="font-lato text-gray-600">Hosting Zorgeloos</span>
              <span className="font-sora text-3xl font-black">
                €20<span className="font-lato text-sm font-normal text-gray-500"> /mnd</span>
              </span>
            </div>
            <div className="flex items-baseline justify-between py-4">
              <span className="font-lato text-gray-600">
                Mailhosting <span className="text-xs text-gray-400">(optioneel)</span>
              </span>
              <span className="font-sora text-xl font-bold">
                €15<span className="font-lato text-sm font-normal text-gray-500"> /jaar</span>
              </span>
            </div>
            <p className="font-lato rounded-xl bg-neutral-light px-4 py-3 text-xs leading-relaxed text-gray-500">
              Prijzen exclusief btw. Per maand of per jaar, minimaal 1 jaar.{" "}
              <a href="#kleine-lettertjes" className="underline">
                Kleine lettertjes*
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* Wat zit erin */}
      <section className="bg-white px-6 py-20 md:px-10">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-sora text-center text-3xl font-black text-neutral-dark md:text-4xl">Wat krijgt u gratis?</h2>
          <p className="font-lato mx-auto mt-3 max-w-2xl text-center text-gray-600">
            Geen kale visitekaartjessite, maar een complete, moderne website die klanten oplevert.
          </p>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {INBEGREPEN.map((i) => (
              <div key={i.titel} className="rounded-2xl border border-gray-200 bg-white p-6 transition hover:border-primary hover:shadow-lg">
                <div className="text-3xl" aria-hidden>
                  {i.icoon}
                </div>
                <h3 className="font-sora mt-4 font-bold text-neutral-dark">{i.titel}</h3>
                <p className="font-lato mt-2 text-sm leading-relaxed text-gray-600">{i.tekst}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vergelijking */}
      <section className="bg-neutral-light px-6 py-20 md:px-10">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-sora text-center text-3xl font-black text-neutral-dark md:text-4xl">Wat het u bespaart</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <div className="rounded-3xl border border-gray-200 bg-white p-8">
              <p className="font-sora font-bold text-gray-500">Gemiddeld webbureau</p>
              <ul className="font-lato mt-5 space-y-3 text-gray-600">
                <li className="flex justify-between gap-4">
                  <span>Website bouwen</span>
                  <span className="font-bold text-red-600">€1.500 – €5.000</span>
                </li>
                <li className="flex justify-between gap-4">
                  <span>Hosting & onderhoud</span>
                  <span className="font-bold text-red-600">€25 – €75 p/m</span>
                </li>
                <li className="flex justify-between gap-4">
                  <span>Plugins & updates</span>
                  <span className="font-bold text-red-600">uw probleem</span>
                </li>
              </ul>
            </div>
            <div className="rounded-3xl bg-neutral-dark p-8 text-white ring-4 ring-accent">
              <p className="font-sora font-bold text-accent">Allesis Zorgeloos</p>
              <ul className="font-lato mt-5 space-y-3 text-white/85">
                <li className="flex justify-between gap-4">
                  <span>Website bouwen</span>
                  <span className="font-bold text-accent">€0</span>
                </li>
                <li className="flex justify-between gap-4">
                  <span>Hosting & onderhoud</span>
                  <span className="font-bold text-accent">€20 p/m</span>
                </li>
                <li className="flex justify-between gap-4">
                  <span>Updates & beveiliging</span>
                  <span className="font-bold text-accent">geregeld</span>
                </li>
              </ul>
            </div>
          </div>
          <p className="font-lato mt-4 text-center text-xs text-gray-400">
            Bedragen bij andere aanbieders zijn indicatief en exclusief btw.
          </p>
          <p className="font-lato mt-6 text-center text-neutral-dark">
            Particulier? Dan kost een gratis gemaakte thema-site met hosting €{PARTICULIER_PAKKET.prijsTekst} per maand inclusief btw, in één keer te betalen (€71,88 voor 12 maanden).{" "}
            <Link href="/particulier" className="font-semibold text-primary hover:underline">Bekijk de thema-sites →</Link>
          </p>
        </div>
      </section>

      {/* Hoe werkt het */}
      <section id="hoe-werkt-het" className="scroll-mt-28 bg-white px-6 py-20 md:px-10">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-sora text-center text-3xl font-black text-neutral-dark md:text-4xl">Zo simpel gaat het</h2>
          <ol className="mt-12 grid gap-5 md:grid-cols-3">
            {STAPPEN.map((s) => (
              <li key={s.n} className="rounded-2xl border border-gray-200 p-6">
                <span className="font-sora flex h-10 w-10 items-center justify-center rounded-full bg-accent font-black text-neutral-dark">
                  {s.n}
                </span>
                <p className="font-sora mt-4 font-bold text-neutral-dark">{s.titel}</p>
                <p className="font-lato mt-2 text-sm leading-relaxed text-gray-600">{s.tekst}</p>
              </li>
            ))}
          </ol>
          <div className="mt-12 text-center">
            <Link
              href={BESTELLEN}
              className="font-lato inline-block rounded-xl bg-primary px-7 py-4 font-bold text-white transition hover:brightness-110"
            >
              Ja, ik wil een gratis website →
            </Link>
            <p className="font-lato mt-3 text-sm text-gray-500">
              Liever eerst uw wensen doorgeven?{" "}
              <Link href="/gratis-website-bij-hosting/aanvragen" className="font-semibold text-primary hover:underline">
                Vul het aanvraagformulier in, zonder te betalen
              </Link>
            </p>
          </div>
        </div>
      </section>

      <FaqSection items={FAQ} id="gratis-website-faq" />

      {/* Antwoordpagina's */}
      <nav aria-label="Meer lezen" className="bg-white px-6 pt-14 md:px-10">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-sora text-xl font-bold text-neutral-dark">Eerst vergelijken?</h2>
          <ul className="font-lato mt-4 space-y-2">
            {VRAGEN.map((v) => (
              <li key={v.slug}>
                <Link href={`/vragen/${v.slug}`} className="font-semibold text-primary hover:underline">{v.titel}</Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Kleine lettertjes */}
      <section id="kleine-lettertjes" className="scroll-mt-28 bg-white px-6 py-12 md:px-10">
        <div className="font-lato mx-auto max-w-3xl text-xs leading-relaxed text-gray-500">
          <p className="font-bold text-gray-600">* Kleine lettertjes</p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            {GRATIS_KLEINE_LETTERTJES.map((t) => (
              <li key={t}>{t}</li>
            ))}
            <li>Mailhosting is optioneel en kost {MAIL_PRIJS_TEKST} exclusief btw (bij Pro inbegrepen).</li>
            <li>Allesis kan een aanvraag zonder opgave van reden weigeren.</li>
          </ul>
          <p className="mt-3">
            Volledige voorwaarden:{" "}
            <Link href="/voorwaarden#gratis-website-bij-hosting" className="underline">
              artikel 6, Gratis website bij hosting
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}
