import NieuwDelen from "@/components/delen/NieuwDelen";
import VraagVanDeDag from "@/components/delen/VraagVanDeDag";
import CaseKaart from "@/components/branche/CaseKaart";
import { CASES, CASE_VOLGORDE, LOPENDE_PROJECTEN } from "@/lib/klantcases";
import FotoAchtergrond from "@/components/FotoAchtergrond";
import { FOTOS } from "@/lib/fotos";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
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
import Voorbeeldwinkel from "@/components/home/Voorbeeldwinkel";
import DatalekBlok from "@/components/home/DatalekBlok";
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
      <LiveBalk />
      {EXPRESS_ACTIEF && <ExpressTrein />}

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#DCE9FF] via-[#EFF5FF] to-white">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.55]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #eef1f5 1px, transparent 1px), linear-gradient(to bottom, #eef1f5 1px, transparent 1px)",
            backgroundSize: "48px 48px",
            maskImage: "radial-gradient(ellipse 70% 70% at 30% 30%, #000 30%, transparent 75%)",
          }}
          aria-hidden
        />
        <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-6 py-20 md:px-10 md:py-28 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <p className="font-lato inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-slate-600">
              <span className="h-1.5 w-1.5 rounded-full bg-actie" aria-hidden />
              Hosting met gratis website · Haarlem
            </p>
            <h1 className="font-sora mt-6 text-[clamp(2.4rem,5.6vw,4.2rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-[#0b1220]">
              <span className="text-primary">GRATIS website<span aria-hidden>*</span></span>
              <br />
              U betaalt alleen de hosting.
            </h1>
            <ul className="font-lato mt-6 flex flex-wrap gap-x-7 gap-y-2 text-xl font-bold text-[#0b1220]">
              {["Snel", "Veilig", "Zonder gedoe"].map((x) => (
                <li key={x} className="flex items-center gap-2"><Check className="h-5 w-5 text-primary" aria-hidden />{x}</li>
              ))}
            </ul>
            <p className="font-lato mt-5 max-w-xl text-lg leading-relaxed text-slate-700">
              Wij bouwen uw website, zetten hem online en houden hem veilig. Voor bedrijven én particulieren.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/hosting?pakket=zorgeloos#hosting-bestellen"
                className="font-lato inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-actie px-7 text-base font-bold text-[#0b1220] shadow-sm transition hover:bg-actie-donker"
              >
                Zakelijk: bestel hosting <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <Link
                href="/particulier"
                className="font-lato inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-7 text-base font-bold text-[#0b1220] transition hover:border-slate-400 hover:bg-[#EFF5FF]"
              >
                Particulier? Vanaf €9 p/m
              </Link>
            </div>
            <p className="font-lato mt-5 max-w-xl text-[15px] leading-relaxed text-slate-700">
              * Bij hosting Zorgeloos (€{zorgeloos.prijsTekst} p/m ex btw) of Pro, minimaal 12 maanden en tot {GRATIS_MAX_UREN} uur bouwwerk. Stopt de hosting, dan
              stopt de website. De eerste {VERHUIS_BLOKKADE_MAANDEN} maanden kunt u niet verhuizen.{" "}
              <Link href="/voorwaarden#gratis-website-bij-hosting" className="font-bold text-primary underline underline-offset-2">Alle voorwaarden</Link>
            </p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {VERTROUWEN.map(({ Icoon, tekst }) => (
                <li key={tekst} className="font-lato flex items-center gap-2.5 text-sm text-slate-600">
                  <Icoon className="h-4 w-4 shrink-0 text-slate-500" aria-hidden />
                  {tekst}
                </li>
              ))}
            </ul>
          </div>

          {/* Aanbiedingskaart */}
          <div className="relative">
            <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-[0_24px_60px_-24px_rgba(11,18,32,0.25)] md:p-8">
              <div className="flex items-center justify-between">
                <p className="font-sora text-lg font-bold text-[#0b1220]">Pakket {zorgeloos.naam}</p>
                <span className="font-lato rounded-full bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-700">Meest gekozen</span>
              </div>
              <div className="mt-6 divide-y divide-slate-100 border-y border-slate-100">
                <div className="flex items-baseline justify-between py-4">
                  <span className="font-lato text-slate-600">Website laten bouwen</span>
                  <span className="font-sora text-2xl font-bold text-primary">€0</span>
                </div>
                <div className="flex items-baseline justify-between py-4">
                  <span className="font-lato text-slate-600">Hosting</span>
                  <span className="font-sora text-2xl font-bold text-[#0b1220]">
                    €{zorgeloos.prijsTekst}
                    <span className="font-lato ml-1 text-sm font-normal text-slate-500">p/m ex btw</span>
                  </span>
                </div>
              </div>
              <ul className="mt-6 space-y-2.5">
                {zorgeloos.kenmerken.map((k) => (
                  <li key={k.tekst} className="font-lato flex items-start gap-2.5 text-[15px] text-slate-700">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                    {k.tekst}
                  </li>
                ))}
              </ul>
              <Link
                href="/hosting?pakket=zorgeloos#hosting-bestellen"
                className="font-lato mt-7 flex min-h-[50px] items-center justify-center gap-2 rounded-xl bg-diep font-bold text-white transition hover:bg-primary"
              >
                Direct bestellen <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <p className="font-lato mt-4 flex items-center justify-center gap-2 text-xs text-slate-500">
                <BadgeCheck className="h-3.5 w-3.5" aria-hidden />
                iDEAL via ING · per maand of per jaar · minimaal 1 jaar
              </p>
            </div>
          </div>
        </div>
      </section>

      <WebsiteCheck />

      <Branches2027 />

      <NieuwDelen />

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

      <Voorbeeldwinkel />
      <DatalekBlok />
      <section className="px-6 pb-20 md:px-10 md:pb-24" aria-labelledby="scheep-titel">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-8 rounded-3xl bg-[#0B3B46] p-8 text-white md:p-12">
          <div className="max-w-xl">
            <h2 id="scheep-titel" className="font-sora text-[clamp(1.7rem,3.4vw,2.6rem)] font-bold leading-tight tracking-tight">Dashboard voor een scheepsverzekeraar</h2>
            <p className="font-lato mt-4 text-lg leading-relaxed text-white/85">Klanten zien hun schepen, polissen en keuringen op één scherm en melden schade in een paar tikken. Een voorbeeld met verzonnen gegevens.</p>
          </div>
          <Link href="/voorbeeld/scheepsverzekering" className="font-lato inline-flex min-h-[56px] items-center justify-center gap-2 rounded-xl bg-actie px-7 text-lg font-bold text-[#0b1220] transition hover:bg-actie-donker">Bekijk het dashboard <ArrowRight className="h-4 w-4" aria-hidden /></Link>
        </div>
      </section>

      {/* Hoe het werkt */}
      <section className="border-y border-slate-200 bg-[#EFF5FF] px-6 py-20 md:px-10 md:py-24">
        <div className="mx-auto max-w-6xl">
          <Sectiekop label="Zo werkt het" titel="In drie stappen online" />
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
      <section id="pakketten" className="scroll-mt-24 px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-6xl">
          <Sectiekop
            label="Hostingpakketten"
            titel="Heldere prijzen, geen verrassingen"
            tekst={`Alle prijzen per maand exclusief btw. Betaal per jaar of per maand (minimaal 12 maanden); daarna jaarlijks opzegbaar. Zakelijke mail los erbij voor ${MAIL_PRIJS_TEKST}.`}
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {HOSTING_PAKKETTEN.map((p) => (
              <div
                key={p.id}
                className={`relative flex flex-col rounded-2xl bg-white p-7 md:p-8 ${
                  p.aanbevolen ? "border-2 border-[#0b1220] shadow-[0_24px_60px_-28px_rgba(11,18,32,0.35)]" : "border border-slate-200"
                }`}
              >
                {p.aanbevolen && (
                  <span className="font-lato absolute -top-3 left-7 rounded-full bg-actie px-3 py-1 text-xs font-bold text-[#0b1220]">
                    Aanbevolen · gratis website
                  </span>
                )}
                <h3 className="font-sora text-xl font-bold text-[#0b1220]">{p.naam}</h3>
                <p className="font-lato mt-1 text-slate-600">{p.tagline}</p>
                <p className="font-sora mt-6 text-4xl font-bold tracking-tight text-[#0b1220]">
                  €{p.prijsTekst}
                  <span className="font-lato ml-1.5 text-base font-normal text-slate-500">p/m</span>
                </p>
                <ul className="mt-6 flex-1 space-y-2.5">
                  {p.kenmerken.map((k) => (
                    <li
                      key={k.tekst}
                      className={`font-lato flex items-start gap-2.5 text-[15px] ${k.inbegrepen ? "text-slate-700" : "text-slate-500"}`}
                    >
                      {k.inbegrepen ? (
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                      ) : (
                        <X className="mt-0.5 h-4 w-4 shrink-0 text-slate-300" aria-hidden />
                      )}
                      <span>{k.tekst}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/hosting?pakket=${p.id}#hosting-bestellen`}
                  className={`font-lato mt-8 flex min-h-[48px] items-center justify-center rounded-xl font-bold transition ${
                    p.aanbevolen
                      ? "bg-actie text-[#0b1220] hover:bg-actie-donker"
                      : "border border-slate-300 text-[#0b1220] hover:border-slate-400 hover:bg-[#EFF5FF]"
                  }`}
                >
                  Kies {p.naam}
                </Link>
              </div>
            ))}
          </div>
          <p className="font-lato mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-500">
            <span className="inline-flex items-center gap-2">
              <CreditCard className="h-4 w-4" aria-hidden /> Veilig afrekenen met iDEAL of Bancontact via ING Checkout
            </span>
            <Link href="/voorwaarden" className="underline decoration-slate-300 underline-offset-4 hover:text-slate-700">
              Bekijk de voorwaarden
            </Link>
          </p>
        </div>
      </section>

      {/* Gratis website */}
      <section className="relative overflow-hidden bg-diep px-6 py-20 text-white md:px-10 md:py-28">
        <FotoAchtergrond foto={FOTOS.code} />
        <div className="relative mx-auto grid max-w-6xl gap-14 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="font-lato text-xs font-bold uppercase tracking-[0.16em] text-slate-400">Gratis website bij hosting</p>
            <h2 className="font-sora mt-3 text-[clamp(1.75rem,3.4vw,2.6rem)] font-bold leading-tight tracking-tight">
              Elke website gratis. U betaalt alleen hosting.
            </h2>
            <p className="font-lato mt-5 text-lg leading-relaxed text-slate-300">
              Bedrijfssite, webshop, boekingssysteem of maatwerk: bij Zorgeloos en Pro bouwen wij het zonder bouwkosten, tot
              maximaal {GRATIS_MAX_UREN} uur werk. U betaalt alleen de hosting, vanaf €20 per maand.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/gratis-website-bij-hosting"
                className="font-lato inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl bg-white px-6 font-bold text-[#0b1220] transition hover:bg-slate-100"
              >
                Alles over de gratis website <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
            <p className="font-lato mt-6 max-w-xl text-xs leading-relaxed text-slate-500">
              * Minimaal 12 maanden hosting. De website is gekoppeld aan de hosting: bij opzeggen wordt hij inactief en
              vervalt hij. De eerste {VERHUIS_BLOKKADE_MAANDEN} maanden is verhuizen niet mogelijk, in verband met onze
              bouwkosten. Uw domeinnaam blijft altijd van u.{" "}
              <Link href="/voorwaarden#gratis-website-bij-hosting" className="underline hover:text-slate-300">
                Voorwaarden
              </Link>
            </p>
          </div>
          <ul className="grid gap-3">
            {GRATIS_WEBSITE.map((t) => (
              <li key={t} className="font-lato flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-5 py-4 text-slate-200">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" aria-hidden />
                {t}
              </li>
            ))}
          </ul>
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

      {/* Klanten */}
      <section className="border-t border-slate-200 bg-[#EFF5FF] px-6 py-20 md:px-10 md:py-24">
        <div className="mx-auto max-w-6xl">
          <Sectiekop label="Hier werken we nu aan" titel="Lopende projecten" />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {LOPENDE_PROJECTEN.map((p) => (
              <CaseKaart key={p.url} c={p} sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" />
            ))}
          </div>
          <div className="mt-20 flex flex-wrap items-end justify-between gap-6">
            <Sectiekop label="Recent opgeleverd" titel="Ondernemers die u voorgingen" />
            <Link href="/recent-websites" className="font-lato inline-flex items-center gap-2 font-bold text-[#0b1220] hover:underline">
              Alle projecten <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CASE_VOLGORDE.map((id) => (
              <CaseKaart key={id} c={CASES[id]} sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" />
            ))}
          </div>
        </div>
      </section>

      <VraagVanDeDag />

      {/* Meer diensten + gratis checks */}
      <section className="px-6 py-20 md:px-10 md:py-24">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <Sectiekop label="Meer van Allesis" titel="Alles via één aanspreekpunt" />
            <ul className="mt-8 grid gap-x-6 sm:grid-cols-2">
              {MEER_DIENSTEN.map((d) => (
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
    </div>
  );
}
