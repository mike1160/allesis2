"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Check, X } from "lucide-react";
import FotoAchtergrond from "@/components/FotoAchtergrond";
import { FOTOS, type Foto } from "@/lib/fotos";
import { GRATIS_MAX_UREN, VERHUIS_BLOKKADE_MAANDEN } from "@/lib/gratis-website";
import { THEMAS } from "@/lib/particulier";

/**
 * Seizoenspopup met twee aanbiedingen (bedrijven en thuis). Wisselt automatisch van sfeer:
 *  - t/m 26 december: kerst, rood met zwart
 *  - 27 december t/m 15 januari: vuurwerk en nieuwjaar
 *  - 16 t/m 31 januari: fris blauw met oranje
 * Testen kan met ?popup=kerst | nieuwjaar | januari.
 */

type Periode = "kerst" | "nieuwjaar" | "januari";
type Taal = "nl" | "en";
type Tab = "zakelijk" | "thuis";

const PERIODES: { id: Periode; tot: number }[] = [
  { id: "kerst", tot: new Date("2026-12-27T00:00:00+01:00").getTime() },
  { id: "nieuwjaar", tot: new Date("2027-01-16T00:00:00+01:00").getTime() },
  { id: "januari", tot: new Date("2027-02-01T00:00:00+01:00").getTime() },
];

/** Doneerknop bij de kerst- en nieuwjaarswens. */
const DONEER = {
  nl: { href: "https://www.savedsouls-foundation.org/nl/donate", knop: "Doneer nu aan de straathonden en katten in Thailand", via: "Via Saved Souls Foundation, opent in een nieuw venster" },
  en: { href: "https://www.savedsouls-foundation.org/en/donate", knop: "Donate now to the street dogs and cats in Thailand", via: "Via Saved Souls Foundation, opens in a new window" },
} as const;

const STORAGE_KEY = "seizoen-popup-gesloten";
const OPNIEUW_NA_MS = 3 * 24 * 60 * 60 * 1000;
const VERBORGEN_OP = ["/gids-vermelding", "/gids-afmelding", "/prive", "/website-laten-maken", "/gratis-website-bij-hosting/aanvragen", "/en", "/de", "/fr", "/sv", "/da", "/no", "/th/pets-to-thailand", "/verhuizen-naar-thailand/compleet-pakket", "/verhuizen-naar-thailand/pakket", "/admin", "/dashboard", "/login", "/registreren", "/contact", "/voorwaarden", "/opzeggen", "/hosting", "/betalen", "/voorbeeld", "/delen"];

const STIJL: Record<
  Periode,
  { foto: Foto; kop: string; accent: string; accentTekst: string; knopTekst: string; pil: string; badgeEmoji: string; effect: "sneeuw" | "vuurwerk" | "geen" }
> = {
  kerst: {
    foto: FOTOS.kerst,
    kop: "bg-gradient-to-br from-[#7f1d1d] via-[#1a0a0a] to-black",
    accent: "#c81e1e",
    accentTekst: "#c81e1e",
    knopTekst: "#ffffff",
    pil: "bg-red-50 text-[#b91c1c]",
    badgeEmoji: "🎄",
    effect: "sneeuw",
  },
  nieuwjaar: {
    foto: FOTOS.vuurwerk,
    kop: "bg-gradient-to-br from-[#05060f] via-[#120a24] to-black",
    accent: "#f5b301",
    accentTekst: "#a16207",
    knopTekst: "#0b1220",
    pil: "bg-amber-50 text-amber-800",
    badgeEmoji: "🎆",
    effect: "vuurwerk",
  },
  januari: {
    foto: FOTOS.winter,
    kop: "bg-gradient-to-br from-[#0369a1] via-[#0284c7] to-[#38bdf8]",
    accent: "#f97316",
    accentTekst: "#c2410c",
    knopTekst: "#ffffff",
    pil: "bg-orange-50 text-orange-700",
    badgeEmoji: "❄️",
    effect: "geen",
  },
};

const TEKST = {
  nl: {
    kerst: { boven: "Allesis wenst u", groet: "Fijne feestdagen", wens: "Bedankt voor het vertrouwen dit jaar. Wij wensen u warme kerstdagen en een gezond, succesvol 2027.", label: "Kerstaanbieding", badge: "Kerstaanbieding", tot: "31 december" },
    nieuwjaar: { boven: "Allesis wenst u", groet: "Een knallend 2027", wens: "Op een nieuw jaar vol mooie plannen. Begin het goed, met een website die voor u werkt.", label: "Nieuwjaarsaanbieding", badge: "Nieuwjaarsaanbieding", tot: "31 januari" },
    januari: { boven: "Fris begin", groet: "Nieuw jaar, nieuwe website", wens: "Goede voornemens? Wij bouwen uw nieuwe website gratis. U betaalt alleen de hosting.", label: "Januari-aanbieding", badge: "Januari-aanbieding", tot: "31 januari" },
    tabs: { zakelijk: "Voor bedrijven", thuis: "Voor thuis" },
    zakelijk: {
      kop: "Uw nieuwe website cadeau",
      sub: "Elke website, maakt niet uit wat: ook een webshop of maatwerk. U betaalt alleen de hosting.",
      prijsLabel: "Hosting",
      pm: "p/m ex btw",
      punten: [`Gratis gebouwd, tot ${GRATIS_MAX_UREN} uur werk`, "SSL, dagelijkse back-ups en helpdesk", "Betaal per maand of per jaar"],
      cta: "Bestel met iDEAL",
      href: "/hosting?pakket=zorgeloos#hosting-bestellen",
      kleine: `Minimaal 1 jaar hosting à €20 p/m ex btw. Bij opzeggen wordt de website inactief en vervalt deze; de eerste ${VERHUIS_BLOKKADE_MAANDEN} maanden is verhuizen niet mogelijk i.v.m. onze bouwkosten. Op basis van acceptatie.`,
    },
    thuis: {
      kop: "Een eigen website voor thuis",
      sub: "Voor de momenten die ertoe doen. Wij maken hem gratis, met eigen domeinnaam.",
      prijsLabel: "Hosting",
      pm: "p/m incl. btw",
      cta: "Bekijk de thema's",
      href: "/particulier",
      kleine: "Minimaal 1 jaar hosting à €15 p/m incl. btw. Eén update per maand inbegrepen. Op basis van acceptatie.",
    },
    website: "Website",
    tweede: "Eerst een vraag stellen",
    sluiten: "Sluiten",
    geldig: (tot: string) => `t/m ${tot}`,
    voorwaarden: "Voorwaarden",
  },
  en: {
    kerst: { boven: "Allesis wishes you", groet: "Season's greetings", wens: "Thank you for your trust this year. We wish you a warm holiday season and a healthy, successful 2027.", label: "Holiday offer", badge: "Holiday offer", tot: "31 December" },
    nieuwjaar: { boven: "Allesis wishes you", groet: "A sparkling 2027", wens: "Here's to a new year full of plans. Start it right, with a website that works for you.", label: "New Year offer", badge: "New Year offer", tot: "31 January" },
    januari: { boven: "Fresh start", groet: "New year, new website", wens: "New Year's resolutions? We build your new website for free. You only pay for hosting.", label: "January offer", badge: "January offer", tot: "31 January" },
    tabs: { zakelijk: "For business", thuis: "For home" },
    zakelijk: {
      kop: "Your new website, on us",
      sub: "Any website, whatever you need: even a webshop or custom work. You only pay for hosting.",
      prijsLabel: "Hosting",
      pm: "p/m excl. VAT",
      punten: [`Built for free, up to ${GRATIS_MAX_UREN} hours of work`, "SSL, daily backups and helpdesk", "Pay monthly or yearly"],
      cta: "Order with iDEAL",
      href: "/hosting?pakket=zorgeloos#hosting-bestellen",
      kleine: `Minimum 1 year of hosting at €20 p/m excl. VAT. If you cancel hosting, the website becomes inactive; it cannot be moved during the first ${VERHUIS_BLOKKADE_MAANDEN} months. Subject to acceptance.`,
    },
    thuis: {
      kop: "A website of your own",
      sub: "For the moments that matter. We build it for free, with your own domain name.",
      prijsLabel: "Hosting",
      pm: "p/m incl. VAT",
      cta: "See the themes",
      href: "/particulier",
      kleine: "Minimum 1 year of hosting at €15 p/m incl. VAT. One update per month included. Subject to acceptance.",
    },
    website: "Website",
    tweede: "Ask us a question",
    sluiten: "Close",
    geldig: (tot: string) => `until ${tot}`,
    voorwaarden: "Terms",
  },
} as const;

/** Vaste posities (geen random: zelfde render op server en client). */
const VLOKKEN = Array.from({ length: 18 }, (_, i) => ({ left: (i * 53) % 100, delay: (i * 0.7) % 6, duur: 6 + ((i * 37) % 5), grootte: 2 + (i % 3) }));
const KNALLEN = [
  { x: 18, y: 30, kleur: "#fbbf24", delay: 0 },
  { x: 72, y: 22, kleur: "#f472b6", delay: 0.9 },
  { x: 48, y: 48, kleur: "#67e8f9", delay: 1.7 },
  { x: 86, y: 55, kleur: "#fde68a", delay: 2.4 },
];

function huidigePeriode(): Periode | null {
  const forceer = new URLSearchParams(window.location.search).get("popup");
  if (forceer === "kerst" || forceer === "nieuwjaar" || forceer === "januari") return forceer;
  const nu = Date.now();
  return PERIODES.find((p) => nu < p.tot)?.id ?? null;
}

export default function SeizoensPopup() {
  const pathname = usePathname() ?? "/";
  const [periode, setPeriode] = useState<Periode | null>(null);
  const [open, setOpen] = useState(false);
  const [taal, setTaal] = useState<Taal>("nl");
  const [tab, setTab] = useState<Tab>("zakelijk");

  const verborgen = VERBORGEN_OP.some((p) => pathname === p || pathname.startsWith(`${p}/`));

  useEffect(() => {
    if (verborgen) return;
    const p = huidigePeriode();
    if (!p) return;
    const geforceerd = new URLSearchParams(window.location.search).has("popup");
    const engels = pathname.startsWith("/th") || !navigator.language?.toLowerCase().startsWith("nl");
    const frame = window.requestAnimationFrame(() => {
      setPeriode(p);
      setTaal(engels ? "en" : "nl");
      if (pathname.startsWith("/particulier")) setTab("thuis");
    });
    const gesloten = Number(localStorage.getItem(STORAGE_KEY) || 0);
    const timer =
      !geforceerd && gesloten && Date.now() - gesloten < OPNIEUW_NA_MS ? undefined : window.setTimeout(() => setOpen(true), geforceerd ? 300 : ["/", "/en", "/de", "/fr", "/th"].includes(pathname) ? 45000 : 3000);
    return () => {
      window.cancelAnimationFrame(frame);
      if (timer) window.clearTimeout(timer);
    };
  }, [pathname, verborgen]);

  function sluit() {
    localStorage.setItem(STORAGE_KEY, String(Date.now()));
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && sluit();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (!periode || verborgen) return null;
  const t = TEKST[taal];
  const s = STIJL[periode];
  const p = t[periode];

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="font-lato fixed bottom-4 left-4 z-[990] flex items-center gap-2 rounded-full border border-slate-200 bg-white py-2 pl-2.5 pr-4 text-sm font-bold text-[#0b1220] shadow-lg transition hover:shadow-xl"
      >
        <span aria-hidden>{s.badgeEmoji}</span>
        {p.badge}
      </button>
    );
  }

  const aanbod = t[tab];
  const prijs = tab === "zakelijk" ? "€20" : "€15";

  return (
    <div className="fixed inset-0 z-[1100] flex items-end justify-center bg-black/60 p-3 backdrop-blur-sm sm:items-center sm:p-6" onClick={sluit}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="seizoen-titel"
        onClick={(e) => e.stopPropagation()}
        className="kerst-card relative max-h-[94vh] w-full max-w-[460px] overflow-y-auto overflow-x-hidden rounded-3xl bg-white shadow-2xl"
      >
        {/* Wens */}
        <div className={`relative overflow-hidden px-7 pb-9 pt-8 text-white ${s.kop}`}>
          <FotoAchtergrond foto={s.foto} sterkte="midden" breedte={900} />
          {periode === "januari" && <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#0369a1]/85 to-[#38bdf8]/40" aria-hidden />}
          {s.effect === "sneeuw" && (
            <div className="pointer-events-none absolute inset-0" aria-hidden>
              {VLOKKEN.map((v, i) => (
                <span
                  key={i}
                  className="kerst-vlok absolute top-[-8px] rounded-full bg-white/80"
                  style={{ left: `${v.left}%`, width: v.grootte, height: v.grootte, animationDelay: `${v.delay}s`, animationDuration: `${v.duur}s` }}
                />
              ))}
            </div>
          )}
          {s.effect === "vuurwerk" && (
            <div className="pointer-events-none absolute inset-0" aria-hidden>
              {KNALLEN.map((k, i) => (
                <span key={i} className="vuurwerk-knal absolute" style={{ left: `${k.x}%`, top: `${k.y}%`, animationDelay: `${k.delay}s`, color: k.kleur }}>
                  {Array.from({ length: 12 }, (_, j) => (
                    <i key={j} style={{ transform: `rotate(${j * 30}deg)` }} />
                  ))}
                </span>
              ))}
            </div>
          )}
          <div className="relative flex items-start justify-between gap-4">
            <div>
              <p className="font-lato text-xs font-bold uppercase tracking-[0.18em] text-white/70">{p.boven}</p>
              <p id="seizoen-titel" className="font-sora mt-2 text-[28px] font-bold leading-tight">{p.groet}</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex rounded-full border border-white/25 p-0.5 text-[11px] font-bold" role="group" aria-label="Taal / Language">
                {(["nl", "en"] as const).map((l) => (
                  <button key={l} type="button" onClick={() => setTaal(l)} aria-pressed={taal === l} className={`rounded-full px-2 py-0.5 uppercase ${taal === l ? "bg-white text-[#0b1220]" : "text-white/70"}`}>
                    {l}
                  </button>
                ))}
              </div>
              <button type="button" onClick={sluit} className="flex h-8 w-8 items-center justify-center rounded-full text-white/70 transition hover:bg-white/15 hover:text-white" aria-label={t.sluiten}>
                <X className="h-4 w-4" aria-hidden />
              </button>
            </div>
          </div>
          <p className="font-lato relative mt-4 text-[15px] leading-relaxed text-white/85">{p.wens}</p>
          {periode !== "januari" && (
            <div className="relative mt-5">
              <a
                href={DONEER[taal].href}
                target="_blank"
                rel="noopener"
                onClick={sluit}
                className="font-lato flex min-h-[48px] items-center justify-center rounded-xl bg-white px-4 py-2.5 text-center text-sm font-bold text-[#0b1220] transition hover:bg-slate-100"
              >
                {DONEER[taal].knop}
              </a>
              <p className="font-lato mt-1.5 text-center text-[11px] text-white/75">{DONEER[taal].via}</p>
            </div>
          )}
        </div>

        {/* Aanbod */}
        <div className="px-7 pb-7 pt-5">
          <div role="tablist" className="grid grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1">
            {(["zakelijk", "thuis"] as const).map((x) => (
              <button
                key={x}
                role="tab"
                aria-selected={tab === x}
                onClick={() => setTab(x)}
                className={`font-lato rounded-lg py-2 text-sm font-bold transition ${tab === x ? "bg-white text-[#0b1220] shadow-sm" : "text-slate-500"}`}
              >
                {t.tabs[x]}
              </button>
            ))}
          </div>

          <div className="mt-5 flex items-center justify-between">
            <span className={`font-lato rounded-full px-2.5 py-1 text-xs font-bold ${s.pil}`}>{p.label}</span>
            <span className="font-lato text-xs text-slate-500">{t.geldig(p.tot)}</span>
          </div>
          <h2 className="font-sora mt-3 text-2xl font-bold text-[#0b1220]">{aanbod.kop}</h2>
          <p className="font-lato mt-1.5 text-[15px] text-slate-600">{aanbod.sub}</p>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-slate-200 p-4">
              <p className="font-lato text-[11px] font-bold uppercase tracking-wider text-slate-500">{t.website}</p>
              <p className="font-sora mt-1 text-3xl font-bold" style={{ color: s.accentTekst }}>€0</p>
            </div>
            <div className="rounded-2xl border border-slate-200 p-4">
              <p className="font-lato text-[11px] font-bold uppercase tracking-wider text-slate-500">{aanbod.prijsLabel}</p>
              <p className="font-sora mt-1 text-3xl font-bold text-[#0b1220]">{prijs}</p>
              <p className="font-lato text-[11px] text-slate-500">{aanbod.pm}</p>
            </div>
          </div>

          {tab === "zakelijk" ? (
            <ul className="mt-5 space-y-2">
              {t.zakelijk.punten.map((x) => (
                <li key={x} className="font-lato flex items-center gap-2.5 text-[15px] text-slate-700">
                  <Check className="h-4 w-4 shrink-0" style={{ color: s.accentTekst }} aria-hidden />
                  {x}
                </li>
              ))}
            </ul>
          ) : (
            <ul className="mt-5 grid grid-cols-1 gap-1.5">
              {THEMAS.map((th) => (
                <li key={th.slug}>
                  <Link href={`/particulier/${th.slug}`} onClick={sluit} className="font-lato flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-[15px] text-slate-700 transition hover:bg-slate-50">
                    <span aria-hidden>{th.emoji}</span> {th.naam}
                  </Link>
                </li>
              ))}
            </ul>
          )}

          <Link
            href={aanbod.href}
            onClick={sluit}
            className="font-lato mt-6 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl font-bold transition hover:brightness-110"
            style={{ background: s.accent, color: s.knopTekst }}
          >
            {aanbod.cta} <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <Link href="/contact#offerte" onClick={sluit} className="font-lato mt-2 flex min-h-[44px] w-full items-center justify-center rounded-xl text-sm font-bold text-slate-600 transition hover:bg-slate-50 hover:text-[#0b1220]">
            {t.tweede}
          </Link>

          <p className="font-lato mt-4 border-t border-slate-100 pt-4 text-[11px] leading-relaxed text-slate-500">
            {aanbod.kleine}{" "}
            <Link href={tab === "zakelijk" ? "/voorwaarden#black-friday" : "/voorwaarden#particulier"} onClick={sluit} className="underline">
              {t.voorwaarden}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
