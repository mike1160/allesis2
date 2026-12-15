import Link from "next/link";
import { ArrowRight, Check, X } from "lucide-react";
import CaseKaart from "@/components/branche/CaseKaart";
import FaqSection from "@/components/seo/FaqSection";
import { BACKUPS, HELPDESK } from "@/lib/hosting-pakketten";
import { CASES } from "@/lib/klantcases";
import { algemeneFaq, vindVak, type VakPagina } from "@/lib/vak-paginas";

const KNOP = "font-lato inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl px-7 font-bold transition";
const H2 = "font-sora text-3xl font-bold tracking-tight text-[#0b1220] md:text-4xl";

/** Volledig server-side: alle tekst staat in de HTML, ook voor AI-crawlers zonder JavaScript. */
export default function VakPaginaLayout({ v }: { v: VakPagina }) {
  const contact = `/gratis-website-bij-hosting/aanvragen?branche=${v.slug}`;
  return (
    <article className="break-words">
      <header className="bg-[#0b1220] px-6 pt-32 pb-16 text-white md:px-10 md:pt-40 md:pb-20">
        <div className="mx-auto max-w-6xl">
          <nav aria-label="Kruimelpad" className="font-lato text-sm text-white/60">
            <Link href="/" className="hover:text-white">Home</Link> <span aria-hidden>/</span>{" "}
            <Link href="/website-laten-maken" className="hover:text-white">Website laten maken</Link> <span aria-hidden>/</span>{" "}
            <span className="text-white/80">{v.label}</span>
          </nav>
          <h1 className="font-sora mt-6 max-w-4xl text-[clamp(1.75rem,8vw,2.25rem)] font-extrabold leading-tight tracking-tight hyphens-auto md:text-6xl">{v.h1}</h1>
          <p className="font-lato mt-6 max-w-2xl text-lg leading-relaxed text-white/80">{v.intro}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href={contact} className={`${KNOP} bg-white text-[#0b1220] hover:bg-white/90`}>
              Gratis website aanvragen <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link href="/hosting?pakket=zorgeloos" className={`${KNOP} border border-white/40 text-white hover:border-white`}>
              Bekijk hosting en prijzen
            </Link>
          </div>
          <p className="font-lato mt-6 text-sm text-white/70">
            €0 bouwkosten bij hosting vanaf €20 per maand excl. btw · minimaal 12 maanden · tot 80 uur werk
          </p>
        </div>
      </header>

      <section className="bg-white px-6 py-14 md:px-10">
        <div className="mx-auto max-w-3xl rounded-2xl border-l-4 border-primary bg-slate-50 p-7">
          <h2 className="font-sora text-lg font-bold text-[#0b1220]">Wat hoort er op een website voor een {v.vak}?</h2>
          <p className="font-lato mt-2 text-lg leading-relaxed text-slate-700">{v.kortAntwoord}</p>
        </div>
      </section>

      <section className="bg-white px-6 pb-20 md:px-10">
        <div className="mx-auto max-w-6xl">
          <h2 className={H2}>Herkent u dit?</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {v.herkenbaar.map((h) => (
              <div key={h.titel} className="border-t-2 border-slate-200 pt-5">
                <h3 className="font-sora text-lg font-bold text-[#0b1220]">{h.titel}</h3>
                <p className="font-lato mt-2 leading-relaxed text-slate-600">{h.tekst}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-50 px-6 py-20 md:px-10">
        <div className="mx-auto max-w-6xl">
          <h2 className={H2}>Wat we voor uw {v.vak} kunnen bouwen</h2>
          <p className="font-lato mt-3 max-w-2xl text-slate-600">U kiest wat u nodig heeft. Wat u niet gebruikt, laten we weg.</p>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {v.functies.map((f) => (
              <div key={f.titel} className="rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="font-sora font-bold text-[#0b1220]">{f.titel}</h3>
                <p className="font-lato mt-2 leading-relaxed text-slate-600">{f.tekst}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 md:px-10">
        <div className="mx-auto max-w-6xl">
          <h2 className={H2}>{v.cases.length ? "Al door ons gebouwd" : "Bekijk een voorbeeld"}</h2>
          <p className="font-lato mt-3 max-w-2xl leading-relaxed text-slate-600">{v.caseTekst}</p>
          {v.cases.length > 0 && (
            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {v.cases.map((id) => <CaseKaart key={id} c={CASES[id]} sizes="(min-width: 640px) 50vw, 100vw" />)}
            </div>
          )}
          <Link href={v.extraLink?.href ?? "/recent-websites"} className="font-lato mt-8 inline-flex items-center gap-2 font-bold text-primary hover:underline">
            {v.extraLink?.label ?? "Alle opgeleverde websites"} <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-50 px-6 py-20 md:px-10">
        <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-2">
          <div>
            <h2 className={H2}>Welke pagina&apos;s heeft u nodig?</h2>
            <dl className="mt-8 divide-y divide-slate-200 border-y border-slate-200">
              {v.paginas.map((p) => (
                <div key={p.naam} className="py-4">
                  <dt className="font-sora font-bold text-[#0b1220]">{p.naam}</dt>
                  <dd className="font-lato mt-1 text-slate-600">{p.waarom}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h2 className={H2}>Gevonden worden in Google en AI</h2>
            <p className="font-lato mt-6 leading-relaxed text-slate-600">{v.vindbaarheid}</p>
            <p className="font-sora mt-8 font-bold text-[#0b1220]">Zo zoeken uw klanten bijvoorbeeld</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {v.zoektermen.map((z) => (
                <li key={z} className="font-lato rounded-full border border-slate-300 bg-white px-4 py-1.5 text-sm text-slate-700">{z}</li>
              ))}
            </ul>
            <p className="font-sora mt-8 font-bold text-[#0b1220]">Fouten die we vaak zien</p>
            <ul className="mt-3 space-y-3">
              {v.fouten.map((f) => (
                <li key={f} className="font-lato flex gap-3 text-slate-600"><X className="mt-1 h-4 w-4 shrink-0 text-red-600" aria-hidden />{f}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 md:px-10">
        <div className="mx-auto max-w-4xl">
          <h2 className={H2}>Wat kost een website voor een {v.vak}?</h2>
          <p className="font-lato mt-4 leading-relaxed text-slate-600">
            Veel bureaus rekenen vooraf honderden tot duizenden euro&apos;s voor het bouwen, en daarna nog een bedrag per maand. Bij Allesis betaalt u alleen de hosting.
          </p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {[
              { naam: "Zorgeloos", prijs: "€20", punten: ["Website zonder bouwkosten", "SSL-certificaat", BACKUPS.zorgeloos, "Beveiliging en updates", HELPDESK.zorgeloos] },
              { naam: "Pro", prijs: "€35", punten: ["Alles uit Zorgeloos", "Mailhosting inbegrepen", "1 uur wijzigingen per maand", "Maandrapport en uptime-bewaking"] },
            ].map((p) => (
              <div key={p.naam} className="rounded-2xl border border-slate-200 p-7">
                <h3 className="font-sora text-lg font-bold text-[#0b1220]">{p.naam}</h3>
                <p className="mt-2"><span className="font-sora text-4xl font-extrabold text-[#0b1220]">{p.prijs}</span> <span className="font-lato text-slate-500">per maand excl. btw</span></p>
                <ul className="font-lato mt-5 space-y-2 text-slate-600">
                  {p.punten.map((x) => <li key={x} className="flex gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden />{x}</li>)}
                </ul>
              </div>
            ))}
          </div>
          <p className="font-lato mt-5 text-sm leading-relaxed text-slate-500">
            Minimale looptijd 12 maanden, bouw tot maximaal 80 uur, op basis van acceptatie. De website hoort bij de hosting: bij opzeggen vervalt hij, en de eerste 24 maanden kan hij niet worden verhuisd.{" "}
            <Link href="/gratis-website-bij-hosting" className="underline hover:text-slate-700">Lees alle voorwaarden</Link>.
          </p>
        </div>
      </section>

      <FaqSection items={[...v.faq, ...algemeneFaq(v)]} title={`Vragen over een website voor een ${v.vak}`} />

      <section className="bg-[#0b1220] px-6 py-20 text-center text-white md:px-10">
        <div className="mx-auto max-w-2xl">
          <h2 className="font-sora text-3xl font-bold md:text-4xl">Vertel ons over uw {v.vak}</h2>
          <p className="font-lato mt-4 text-lg text-white/80">Vul in wat u wilt, met een paar regels tekst en uw foto&apos;s. De rest van de tekst schrijven wij. Reactie binnen één werkdag via WhatsApp of mail.</p>
          <Link href={contact} className={`${KNOP} mt-8 bg-white text-[#0b1220] hover:bg-white/90`}>
            Geef uw wensen door <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <p className="font-lato mt-10 text-sm text-white/60">
            Ook voor:{" "}
            {v.verwant.map((s, i) => (
              <span key={s}>{i > 0 && " · "}<Link href={`/website-laten-maken/${s}`} className="underline hover:text-white">{vindVak(s)?.label}</Link></span>
            ))}
          </p>
        </div>
      </section>
    </article>
  );
}
