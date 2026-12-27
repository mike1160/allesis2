import CaseKaart from "@/components/branche/CaseKaart";
import { CASES, CASE_VOLGORDE } from "@/lib/klantcases";
import FotoAchtergrond from "@/components/FotoAchtergrond";
import { FOTOS } from "@/lib/fotos";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  CreditCard,
  DatabaseBackup,
  Headset,
  Lock,
  MapPin,
  RefreshCw,
  ShieldCheck,
  X,
} from "lucide-react";
import CookieConsent from "@/components/CookieConsent";
import LiveBalk from "@/components/home/LiveBalk";
import ExpressTrein from "@/components/home/ExpressTrein";
import Branches2027 from "@/components/toneel/Branches2027";
import WebsiteCheck from "@/components/check/WebsiteCheck";
import { HOME_FAQ } from "@/lib/faq-data";
import { BACKUP_UITLEG, DEFINITIE, EXPRESS_ACTIEF, HOSTING_PAKKETTEN, MAIL_PRIJS_TEKST } from "@/lib/hosting-pakketten";
import { GRATIS_MAX_UREN, VERHUIS_BLOKKADE_MAANDEN } from "@/lib/gratis-website";

/*
 * Homepage — focus op hosting met gratis website.
 * Kleur bewust ingetogen: navy (#0b1220), wit/slate en één merkkleur (primary, blauw), met oranje (actie) voor knoppen.
 */

const VERTROUWEN = [
  { Icoon: CreditCard, tekst: "Veilig betalen met iDEAL via ING" },
  { Icoon: Lock, tekst: "SSL-certificaat inbegrepen" },
  { Icoon: Headset, tekst: "Antwoord op uw aanvraag binnen 1 werkdag" },
  { Icoon: MapPin, tekst: "Kantoor in Haarlem · KvK 52339831" },
];

const STAPPEN = [
  {
    titel: "Kies uw pakket",
    tekst: "Kies Zorgeloos en rond de bestelling af. U betaalt het eerste jaar veilig met iDEAL via ING.",
  },
  {
    titel: "Wij bouwen uw website",
    tekst: "U geeft uw wensen, eerste teksten en foto's door via ons formulier. Wij bouwen een website op maat. U ziet hem eerst, pas na uw akkoord gaat hij live.",
  },
  {
    titel: "Live en zorgeloos",
    tekst: "Wij houden de site snel, veilig en up-to-date. Vragen? U heeft één vast aanspreekpunt.",
  },
];

const GRATIS_WEBSITE = [
  "Maakt niet uit wat: bedrijfssite, webshop, online boeken of maatwerk",
  `Gratis gebouwd, tot maximaal ${GRATIS_MAX_UREN} uur werk`,
  "Ontworpen voor uw bedrijf, geen standaardtemplate",
  "Mobiel eerst ontworpen",
  "Contactformulier met spambeveiliging",
  "Basis-SEO en vindbaar in Google én AI (ChatGPT, Gemini)",
  "Gebouwd zonder WordPress of PHP, dus geen plug-ins die lek raken",
];

const VEILIGHEID = [
  { Icoon: ShieldCheck, titel: "Beveiliging & updates", tekst: "Firewall, beveiligingsupdates en een moderne opzet zonder WordPress-plug-ins." },
  { Icoon: DatabaseBackup, titel: "Automatische back-ups", tekst: `${BACKUP_UITLEG} Gaat er iets mis, dan zetten we een eerdere versie terug.` },
  { Icoon: Lock, titel: "2FA & EU-database", tekst: "Inloggen met tweestapsverificatie. Klantgegevens in de EU, afgeschermd per gebruiker." },
  { Icoon: RefreshCw, titel: "Gratis verhuizen", tekst: "Weg bij WordPress, Wix of Jimdo? Wij verhuizen uw site en zetten alles over." },
];

const MEER_DIENSTEN = [
  { titel: "Website op maat", href: "/webdesign" },
  { titel: "Regels 2027 per branche", href: "/regels-2027" },
  { titel: "Website voor uw vak", href: "/website-laten-maken" },
  { titel: "Allesis Privé", href: "/prive" },
  { titel: "Webshop", href: "/webshop" },
  { titel: "SEO & AI-vindbaarheid", href: "/seo" },
  { titel: "AVG & privacy", href: "/avg" },
  { titel: "Domeinnamen", href: "/domeinen" },
  { titel: "Online afspraken (Geboekt)", href: "/geboekt" },
  { titel: "Apps", href: "/app-ontwerp" },
  { titel: "Thaise websites & vertaling", href: "/thai" },
];

const GRATIS_CHECKS = [
  { titel: "AVG-check", href: "/avg-check" },
  { titel: "Snelheidscheck", href: "/pagespeed-check" },
  { titel: "AI-vindbaarheid", href: "/ai-vindbaarheid-check" },
];

const OOK_VAN_ALLESIS = [
  { titel: "Voorbeeldwebwinkel", href: "https://dier.allesis.nl" },
  { titel: "Datalek? Wat u moet doen", href: "/datalek" },
  { titel: "Voorbeeld: dashboard verzekeraar", href: "/voorbeeld/scheepsverzekering" },
  { titel: "Allesis Delen", href: "/delen" },
];

const KORT: Record<string, string> = {
  basis: "Alleen hosting, zonder gratis website.",
  zorgeloos: "Gratis website. Alles geregeld.",
  pro: "Gratis website, mail en voorrang bij vragen.",
};

const GOOGLE_REVIEW_URL = "https://g.page/r/CX7W-V38xbWnEBM/review";

function Sectiekop({ label, titel, tekst }: { label: string; titel: string; tekst?: string }) {
  return (
    <div className="max-w-2xl">
      <p className="font-lato text-xs font-bold uppercase tracking-[0.16em] text-primary">{label}</p>
      <h2 className="font-sora mt-3 text-[clamp(1.75rem,3.4vw,2.6rem)] font-bold leading-tight tracking-tight text-[#0b1220]">
        {titel}
      </h2>
      {tekst && <p className="font-lato mt-4 text-lg leading-relaxed text-slate-600">{tekst}</p>}
    </div>
  );
}

export default function HostingHome() {
  const zorgeloos = HOSTING_PAKKETTEN.find((p) => p.aanbevolen)!;

  return (
    <div className="pt-[4.25rem]">
      <CookieConsent />

      <WebsiteCheck
        titel={EXPRESS_ACTIEF ? <>Gratis website. <span className="text-primary">Eerste jaar hosting € 99</span> ex&nbsp;btw.</> : <>Gratis website. <span className="text-primary">U betaalt alleen de hosting.</span></>}
        bestelHref={EXPRESS_ACTIEF ? "/hosting?pakket=express#hosting-bestellen" : "/hosting?pakket=zorgeloos#hosting-bestellen"}
        bestelTekst={EXPRESS_ACTIEF ? "Bestel voor € 99" : "Bestel hosting"}
        voorwaarden={
          <>
            {EXPRESS_ACTIEF ? "* € 99 geldt voor de eerste 50 aanmeldingen, daarna € 20 ex btw per maand. " : `* Bij hosting Zorgeloos (€${zorgeloos.prijsTekst} p/m ex btw) of Pro. `}
            Minimaal 12 maanden en tot {GRATIS_MAX_UREN} uur bouwwerk. Stopt de hosting, dan stopt de website. De eerste {VERHUIS_BLOKKADE_MAANDEN} maanden kunt u niet verhuizen.{" "}
            <Link href={EXPRESS_ACTIEF ? "/voorwaarden#express" : "/voorwaarden#gratis-website-bij-hosting"} className="font-bold text-primary underline underline-offset-2">Alle voorwaarden</Link>
          </>
        }
        vertrouwen={VERTROUWEN.map(({ Icoon, tekst }) => (
          <li key={tekst} className="font-lato flex items-center gap-2.5 text-sm text-slate-600">
            <Icoon className="h-4 w-4 shrink-0 text-slate-500" aria-hidden />
            {tekst}
          </li>
        ))}
      />

      {/* Echt gratis: wat we afspreken, in gewone taal */}
      <section id="echt-gratis" aria-labelledby="gratis-titel" className="scroll-mt-24 px-5 py-10 md:px-10 md:py-14">
        <div className="mx-auto max-w-4xl">
          <h2 id="gratis-titel" className="font-sora text-center text-2xl font-extrabold text-[#0b1220] md:text-3xl">
            Is de website echt gratis? <span className="text-primary">Ja, het bouwen kost € 0.</span>
          </h2>
          <p className="font-lato mt-2 text-center text-slate-600">U betaalt wel de hosting. Dit spreken we vooraf af:</p>
          <dl className="mt-6 grid gap-3 md:grid-cols-2">
            {[
              ["Wat betaal ik?", `Alleen de hosting: Zorgeloos €${zorgeloos.prijsTekst} per maand ex btw, minimaal 12 maanden. Geen bouwkosten tot ${GRATIS_MAX_UREN} uur werk. Is er meer nodig, dan hoort u dat vooraf.`],
              ["Wat als ik opzeg?", "Dat kan na het eerste jaar, daarna elk jaar. De website gaat dan uit en vervalt."],
              ["Kan ik zelf iets wijzigen?", "Ja. Teksten en foto’s past u zelf aan in uw eigen beheerpagina (CMS). Die is gratis."],
              ["Kan ik de website meenemen?", `De eerste ${VERHUIS_BLOKKADE_MAANDEN} maanden niet, omdat wij de bouwkosten dragen.`],
              ["Van wie is mijn domeinnaam?", "Van u. Altijd."],
              ["Wat is een CMS?", "Uw eigen inlogpagina achter de website. Aanpassen, opslaan, klaar."],
            ].map(([vraag, antwoord]) => (
              <div key={vraag} className="rounded-2xl border border-slate-200 bg-white p-4">
                <dt className="font-sora flex items-center gap-2 font-bold text-[#0b1220]">
                  <Check className="h-4 w-4 shrink-0 text-primary" aria-hidden /> {vraag}
                </dt>
                <dd className="font-lato mt-1 text-slate-600">{antwoord}</dd>
              </div>
            ))}
          </dl>
          <p className="font-lato mt-4 text-center text-sm">
            <Link href="/voorwaarden#gratis-website-bij-hosting" className="font-bold text-primary underline underline-offset-4">Lees alle voorwaarden</Link>
          </p>
        </div>
      </section>

      {EXPRESS_ACTIEF && <ExpressTrein />}

      {/* Klanten */}
      <section className="border-t border-slate-200 bg-white px-6 py-14 md:px-10 md:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Sectiekop label="Echte websites" titel="Ondernemers die u voorgingen" />
            <Link href="/recent-websites" className="font-lato inline-flex items-center gap-2 font-bold text-[#0b1220] hover:underline">
              Alle projecten <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CASE_VOLGORDE.slice(0, 4).map((id) => (
              <CaseKaart key={id} c={CASES[id]} sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" />
            ))}
          </div>
        </div>
      </section>

      {/* Google-reviews */}
      <section id="reviews" aria-labelledby="reviews-titel" className="scroll-mt-24 bg-[#FFF7EC] px-5 py-10 md:px-10 md:py-14">
        <div className="mx-auto max-w-3xl rounded-3xl bg-white p-6 text-center shadow-lg md:p-9">
          <p aria-hidden className="text-3xl tracking-[0.2em] text-[#fbbc04]">★★★★★</p>
          <h2 id="reviews-titel" className="font-sora mt-3 text-2xl font-extrabold text-[#0b1220] md:text-3xl">Klant van ons? Vertel het op Google</h2>
          <p className="font-lato mt-2 text-slate-600">Een paar zinnen is genoeg. Zo helpt u een andere ondernemer kiezen.</p>
          <a
            href={GOOGLE_REVIEW_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-lato mt-5 inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-[#1a73e8] px-7 font-bold text-white transition hover:brightness-110"
          >
            Schrijf een Google-review <ArrowRight className="h-4 w-4" aria-hidden />
          </a>
        </div>
      </section>

      {/* Hoe het werkt */}
      <section className="border-y border-slate-200 bg-[#EFF5FF] px-6 py-20 md:px-10 md:py-24">
        <div className="mx-auto max-w-6xl">
          <Sectiekop label="Zo werkt het" titel="In drie stappen online" tekst="Hebt u al een website? Wij regelen de overstap. U hoeft alleen één code op te vragen." />
          <Link href="/overstappen" className="font-lato mt-5 inline-flex items-center gap-2 font-bold text-primary underline underline-offset-4">
            Zo makkelijk stapt u over <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <ol className="mt-12 grid gap-6 md:grid-cols-3">
            {STAPPEN.map((s, i) => (
              <li key={s.titel} className="rounded-2xl border border-slate-200 bg-white p-7">
                <span className="font-sora flex h-9 w-9 items-center justify-center rounded-lg bg-diep text-sm font-bold text-white">
                  {i + 1}
                </span>
                <h3 className="font-sora mt-5 text-lg font-bold text-[#0b1220]">{s.titel}</h3>
                <p className="font-lato mt-2 leading-relaxed text-slate-600">{s.tekst}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Pakketten */}
      <section id="pakketten" className="scroll-mt-24 px-5 py-12 md:px-10 md:py-16">
        <div className="mx-auto max-w-6xl">
          <Sectiekop
            label="Hostingpakketten"
            titel="Kies wat bij u past"
            tekst={`Per maand, exclusief btw. Minimaal 12 maanden, daarna jaarlijks opzegbaar. Zakelijke mail erbij: ${MAIL_PRIJS_TEKST}.`}
          />
          <div className="mt-6 grid items-start gap-3 lg:grid-cols-3 lg:gap-5">
            {HOSTING_PAKKETTEN.map((p) => (
              <div
                key={p.id}
                className={`rounded-2xl bg-white p-4 md:p-5 ${
                  p.aanbevolen ? "order-first border-2 border-[#ef8030] shadow-lg lg:order-none" : "border border-slate-200"
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-sora text-lg font-bold text-[#0b1220]">
                    {p.naam}
                    {p.aanbevolen && <span className="font-lato ml-2 rounded-full bg-actie px-2 py-0.5 align-middle text-[11px] font-bold">Aanbevolen</span>}
                  </h3>
                  <p className="font-sora shrink-0 text-2xl font-extrabold text-[#0b1220]">
                    €{p.prijsTekst}
                    <span className="font-lato ml-1 text-sm font-normal text-slate-500">p/m</span>
                  </p>
                </div>
                <p className="font-lato mt-1 text-sm text-slate-600">{KORT[p.id] ?? p.tagline}</p>
                <Link
                  href={`/hosting?pakket=${p.id}#hosting-bestellen`}
                  className={`font-lato mt-3 flex min-h-[44px] items-center justify-center rounded-xl font-bold transition ${
                    p.aanbevolen ? "bg-actie text-[#0b1220] hover:bg-actie-donker" : "border border-slate-300 text-[#0b1220] hover:bg-[#EFF5FF]"
                  }`}
                >
                  Kies {p.naam}
                </Link>
                <details className="mt-2">
                  <summary className="font-lato cursor-pointer py-1 text-center text-sm font-bold text-primary">Wat zit erbij?</summary>
                  <ul className="mt-2 space-y-1.5">
                    {p.kenmerken.map((k) => (
                      <li key={k.tekst} className={`font-lato flex items-start gap-2 text-sm ${k.inbegrepen ? "text-slate-700" : "text-slate-500"}`}>
                        {k.inbegrepen ? (
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                        ) : (
                          <X className="mt-0.5 h-4 w-4 shrink-0 text-slate-300" aria-hidden />
                        )}
                        <span>{k.tekst}</span>
                      </li>
                    ))}
                  </ul>
                </details>
              </div>
            ))}
          </div>
          <p className="font-lato mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-500">
            <span className="inline-flex items-center gap-2">
              <CreditCard className="h-4 w-4" aria-hidden /> Veilig afrekenen met iDEAL of Bancontact via ING Checkout
            </span>
            <Link href="/voorwaarden" className="underline decoration-slate-300 underline-offset-4 hover:text-slate-700">
              Bekijk de voorwaarden
            </Link>
          </p>
        </div>
      </section>

      <Branches2027 />

      {/* Keuze: bedrijven of particulieren */}
      <section id="kies" aria-labelledby="kies-titel" className="scroll-mt-24 border-t border-slate-200 bg-[#EFF5FF] px-6 py-16 md:px-10 md:py-20">
        <div className="mx-auto max-w-6xl">
          <h2 id="kies-titel" className="font-sora text-center text-[clamp(1.7rem,3.4vw,2.5rem)] font-bold tracking-tight text-[#0b1220]">
            Hosting met gratis website, voor wie?
          </h2>
          <p className="font-lato mx-auto mt-3 max-w-2xl text-center text-lg font-bold text-[#0b1220]">{DEFINITIE}</p>
          <p className="font-lato mx-auto mt-2 max-w-2xl text-center text-lg text-slate-600">
            Twee manieren, één belofte: wij maken de website gratis, u betaalt alleen de hosting.
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {[
              {
                id: "bedrijven",
                label: "Voor bedrijven",
                kop: "Hosting met gratis bedrijfswebsite",
                prijs: EXPRESS_ACTIEF ? "€99" : "€20",
                btw: EXPRESS_ACTIEF ? "eerste jaar ex btw, daarna €20 p/m" : "p/m excl. btw",
                foto: FOTOS.webdesigner,
                punten: [
                  `Elke website gratis: bedrijfssite, webshop of maatwerk (tot ${GRATIS_MAX_UREN} uur)`,
                  "SSL, dagelijkse back-ups, beveiliging en helpdesk",
                  "Voor MKB, zzp en kleine ondernemers",
                ],
                cta: "Bekijk zakelijke hosting",
                href: "/gratis-website-bij-hosting",
                tweede: { tekst: "Direct bestellen", href: "/hosting?pakket=zorgeloos#hosting-bestellen" },
              },
              {
                id: "particulieren",
                label: "Voor particulieren",
                kop: "Hosting met gratis thema-site",
                prijs: "€9",
                btw: "p/m incl. btw, zonder mail",
                foto: FOTOS.woonkamer,
                punten: [
                  "Huis te koop, geboorte, bruiloft, jubileum, reisblog, in memoriam, huisdier of loterijpot",
                  "Eigen .nl-domeinnaam en één update per maand inbegrepen",
                  "Desgewenst afgeschermd met wachtwoord",
                ],
                cta: "Bekijk thema-sites",
                href: "/particulier",
                tweede: { tekst: "Bekijk voorbeelden", href: "/particulier#themas" },
              },
            ].map((k) => (
              <article key={k.id} id={k.id} className="flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
                <div className="relative overflow-hidden bg-diep px-7 py-8 text-white">
                  <FotoAchtergrond foto={k.foto} sterkte="sterk" breedte={900} />
                  <div className="relative">
                    <p className="font-lato text-xs font-bold uppercase tracking-[0.16em] text-white/70">{k.label}</p>
                    <h3 className="font-sora mt-2 text-2xl font-bold">{k.kop}</h3>
                    <p className="font-lato mt-4 text-sm text-white/70">Website €0, u betaalt alleen hosting:</p>
                    <p className="font-lato mt-1 flex items-baseline gap-2 flex-wrap">
                      <span className="font-sora text-3xl font-bold">{k.prijs}</span>
                      <span className="text-sm text-white/70">{k.btw}</span>
                    </p>
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <ul className="space-y-2.5">
                    {k.punten.map((p) => (
                      <li key={p} className="font-lato flex items-start gap-2.5 text-[15px] text-slate-700">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                        {p}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex flex-col gap-2 pt-7 sm:flex-row">
                    <Link href={k.href} className="font-lato inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-actie px-5 font-bold text-[#0b1220] transition hover:bg-actie-donker">
                      {k.cta} <ArrowRight className="h-4 w-4" aria-hidden />
                    </Link>
                    <Link href={k.tweede.href} className="font-lato inline-flex min-h-[48px] items-center justify-center rounded-xl border border-slate-300 px-5 font-bold text-[#0b1220] transition hover:bg-[#EFF5FF]">
                      {k.tweede.tekst}
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p className="font-lato mt-6 text-center text-xs text-slate-500">
            Minimaal 12 maanden hosting. Alles op basis van acceptatie.{" "}
            <Link href="/voorwaarden" className="underline">Voorwaarden</Link>
          </p>
        </div>
      </section>

      {/* Veiligheid */}
      <section className="px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-6xl">
          <Sectiekop
            label="Veilig & zorgeloos"
            titel="Wij letten op, zodat u dat niet hoeft te doen"
            tekst="Hacks, verlopen certificaten en kapotte plug-ins kosten ondernemers tijd en klanten. Bij ons is dat geregeld."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VEILIGHEID.map(({ Icoon, titel, tekst }) => (
              <div key={titel} className="rounded-2xl border border-slate-200 p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100">
                  <Icoon className="h-5 w-5 text-[#0b1220]" aria-hidden />
                </span>
                <h3 className="font-sora mt-5 font-bold text-[#0b1220]">{titel}</h3>
                <p className="font-lato mt-2 text-[15px] leading-relaxed text-slate-600">{tekst}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/cybersecurity" className="font-lato inline-flex items-center gap-2 font-bold text-[#0b1220] hover:underline">
              Zo beveiligen wij uw website <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link href="/beveiligingscheck" className="font-lato inline-flex items-center gap-2 font-bold text-[#0b1220] hover:underline">
              Gratis beveiligingscheck <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link href="/techniek" className="font-lato inline-flex items-center gap-2 font-bold text-[#0b1220] hover:underline">
              Vercel, Cloudflare, Claude: onze techniek <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      {/* Meer diensten + gratis checks */}
      <section className="px-6 py-20 md:px-10 md:py-24">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <Sectiekop label="Meer van Allesis" titel="Alles via één aanspreekpunt" />
            <ul className="mt-8 grid gap-x-6 sm:grid-cols-2">
              {[...MEER_DIENSTEN, ...OOK_VAN_ALLESIS].map((d) => (
                <li key={d.href}>
                  <Link
                    href={d.href}
                    className="font-lato group flex items-center justify-between border-b border-slate-200 py-4 text-[#0b1220] no-underline"
                  >
                    {d.titel}
                    <ArrowRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-[#0b1220]" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-[#EFF5FF] p-7">
            <p className="font-sora text-lg font-bold text-[#0b1220]">Gratis website-checks</p>
            <p className="font-lato mt-2 text-slate-600">Benieuwd hoe uw huidige site ervoor staat? Test het direct.</p>
            <div className="mt-5 grid gap-2">
              {GRATIS_CHECKS.map((c) => (
                <Link
                  key={c.href}
                  href={c.href}
                  className="font-lato flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 font-bold text-[#0b1220] transition hover:border-slate-400"
                >
                  {c.titel} <ArrowRight className="h-4 w-4 text-slate-400" aria-hidden />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-slate-200 px-6 py-20 md:px-10 md:py-24">
        <div className="mx-auto max-w-3xl">
          <Sectiekop label="Veelgestelde vragen" titel="Goed om te weten" />
          <div className="mt-10 divide-y divide-slate-200 border-y border-slate-200">
            {HOME_FAQ.map((f) => (
              <details key={f.question} className="group py-5">
                <summary className="font-sora flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-[#0b1220] [&::-webkit-details-marker]:hidden">
                  {f.question}
                  <span className="text-xl font-normal text-slate-400 transition group-open:rotate-45" aria-hidden>
                    +
                  </span>
                </summary>
                <p className="font-lato mt-3 leading-relaxed text-slate-600">{f.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Slot-CTA */}
      <section className="px-6 pb-24 md:px-10">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-diep px-8 py-14 text-center text-white md:px-16 md:py-20">
          <FotoAchtergrond foto={FOTOS.haarlem} sterkte="midden" />
          <div className="relative">
          <h2 className="font-sora text-[clamp(1.75rem,3.4vw,2.6rem)] font-bold leading-tight tracking-tight">
            Klaar om over te stappen?
          </h2>
          <p className="font-lato mx-auto mt-4 max-w-xl text-lg text-slate-300">
            Bestel direct, of geef eerst vrijblijvend uw wensen door. We reageren binnen één werkdag.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/hosting?pakket=zorgeloos#hosting-bestellen"
              className="font-lato inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-white px-7 font-bold text-[#0b1220] transition hover:bg-slate-100"
            >
              Bestel hosting + gratis website <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link
              href="/gratis-website-bij-hosting/aanvragen"
              className="font-lato inline-flex min-h-[52px] items-center justify-center rounded-xl border border-white/25 px-7 font-bold text-white transition hover:bg-white/10"
            >
              Geef uw wensen door
            </Link>
          </div>
          <p className="font-lato mt-8 text-sm text-slate-400">
            Allesis · Spaarndamseweg 103, 2025 AM Haarlem · info@allesis.nl · KvK 52339831
          </p>
          </div>
        </div>
      </section>
      {/* Weer en nieuws: onderaan, zodat bezoekers niet meteen doorklikken naar een andere site */}
      <LiveBalk />
    </div>
  );
}
