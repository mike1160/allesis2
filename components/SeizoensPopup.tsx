"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Check, X } from "lucide-react";
import PopupEffect from "@/components/PopupEffect";
import { EXPRESS_ACTIEF } from "@/lib/hosting-pakketten";
import { POPUP_THEMAS, popupMaand } from "@/lib/popup-themas";
import { GRATIS_MAX_UREN, VERHUIS_BLOKKADE_MAANDEN } from "@/lib/gratis-website";
import { THEMAS } from "@/lib/particulier";
import { opActiePagina, PARTICULIER_ACTIE } from "@/lib/particulier-actie";

/**
 * Pop-up met twee aanbiedingen (bedrijven en thuis). Elke maand een eigen thema, zie lib/popup-themas.ts.
 * Zolang EXPRESS_ACTIEF aan staat, is het zakelijke aanbod het eerste jaar hosting voor € 99.
 * Testen kan met ?popup=1 t/m ?popup=12.
 */

type Taal = "nl" | "en";
type Tab = "zakelijk" | "thuis";

/** Doneerknop bij de kerst- en nieuwjaarswens. */
const DONEER = {
  nl: { href: "https://www.savedsouls-foundation.org/nl/donate", knop: "Doneer nu aan de straathonden en katten in Thailand", via: "Via Saved Souls Foundation, opent in een nieuw venster" },
  en: { href: "https://www.savedsouls-foundation.org/en/donate", knop: "Donate now to the street dogs and cats in Thailand", via: "Via Saved Souls Foundation, opens in a new window" },
} as const;

const STORAGE_KEY = "seizoen-popup-gesloten";
const OPNIEUW_NA_MS = 3 * 24 * 60 * 60 * 1000;
const VERBORGEN_OP = ["/gids-vermelding", "/gids-afmelding", "/prive", "/website-laten-maken", "/gratis-website-bij-hosting/aanvragen", "/en", "/de", "/fr", "/sv", "/da", "/no", "/th/pets-to-thailand", "/verhuizen-naar-thailand/compleet-pakket", "/verhuizen-naar-thailand/pakket", "/admin", "/dashboard", "/login", "/registreren", "/contact", "/voorwaarden", "/opzeggen", "/hosting", "/betalen", "/voorbeeld", "/delen"];

const TEKST = {
  nl: {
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
      kleine: "Minimaal 1 jaar hosting à €5,99 p/m incl. btw. Eén update per maand inbegrepen. Op basis van acceptatie.",
    },
    website: "Website",
    tweede: "Eerst een vraag stellen",
    sluiten: "Sluiten",
    voorwaarden: "Voorwaarden",
  },
  en: {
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
      kleine: "Minimum 1 year of hosting at €5,99 p/m incl. VAT. One update per month included. Subject to acceptance.",
    },
    website: "Website",
    tweede: "Ask us a question",
    sluiten: "Close",
    voorwaarden: "Terms",
  },
} as const;

/** Zakelijk aanbod zolang de eerste 50 plekken er zijn. Bedragen gelijk aan EXPRESS_PAKKET en /voorwaarden#express. */
const EXPRESS = {
  nl: {
    sub: "Elke website, ook een webshop of maatwerk. Het eerste jaar hosting kost € 99.", prijsLabel: "Eerste jaar", pm: "ex btw, daarna €20 p/m",
    punten: [`Gratis gebouwd, tot ${GRATIS_MAX_UREN} uur werk`, "SSL, dagelijkse back-ups en helpdesk", "Eerste 12 maanden ineens betalen"],
    cta: "Bestel voor € 99", geldig: "Voor de eerste 50 aanmeldingen",
    kleine: `€ 99 ex btw (€ 119,79 incl.) voor de eerste 12 maanden, vanaf maand 13 € 20 ex btw per maand. Opzeggen kan tegen het einde van het eerste jaar en daarna elk jaar. Bij opzeggen wordt de website inactief en vervalt deze; de eerste ${VERHUIS_BLOKKADE_MAANDEN} maanden is verhuizen niet mogelijk. Mail is niet inbegrepen (€ 15 ex btw per jaar). Op basis van acceptatie.`,
  },
  en: {
    sub: "Any website, even a webshop or custom work. The first year of hosting costs € 99.", prijsLabel: "First year", pm: "excl. VAT, then €20 p/m",
    punten: [`Built for free, up to ${GRATIS_MAX_UREN} hours of work`, "SSL, daily backups and helpdesk", "First 12 months paid in advance"],
    cta: "Order for € 99", geldig: "For the first 50 sign-ups",
    kleine: `€ 99 excl. VAT (€ 119.79 incl.) for the first 12 months, from month 13 € 20 a month excl. VAT. You can cancel at the end of the first year and yearly after that. If you cancel, the website becomes inactive; it cannot be moved during the first ${VERHUIS_BLOKKADE_MAANDEN} months. Email is not included (€ 15 excl. VAT a year). Subject to acceptance.`,
  },
} as const;

export default function SeizoensPopup() {
  const pathname = usePathname() ?? "/";
  const [maand, setMaand] = useState<number | null>(null);
  const [open, setOpen] = useState(false);
  const [taal, setTaal] = useState<Taal>("nl");
  const [tab, setTab] = useState<Tab>("zakelijk");

  const verborgen = (PARTICULIER_ACTIE && opActiePagina(pathname)) || VERBORGEN_OP.some((p) => pathname === p || pathname.startsWith(`${p}/`));

  useEffect(() => {
    if (verborgen) return;
    const geforceerd = new URLSearchParams(window.location.search).has("popup");
    const engels = pathname.startsWith("/th") || !navigator.language?.toLowerCase().startsWith("nl");
    const frame = window.requestAnimationFrame(() => {
      setMaand(popupMaand(new Date(), new URLSearchParams(window.location.search).get("popup")));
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

  if (maand === null || verborgen) return null;
  const t = TEKST[taal];
  const s = POPUP_THEMAS[maand];
  const p = s[taal];
  const express = EXPRESS_ACTIEF && tab === "zakelijk" ? EXPRESS[taal] : null;

  if (!open) {
    /* Op de homepage staat het aanbod al bovenaan: geen zwevende knop eroverheen. */
    if (["/", "/en", "/de", "/fr", "/th"].includes(pathname)) return null;
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="font-lato fixed bottom-4 left-4 z-[990] flex items-center gap-2 rounded-full border border-slate-200 bg-white py-2 pl-2.5 pr-4 text-sm font-bold text-[#0b1220] shadow-lg transition hover:shadow-xl"
      >
        <span aria-hidden>{s.emoji}</span>
        {EXPRESS_ACTIEF ? `${p.label}: € 99` : p.label}
      </button>
    );
  }

  const aanbod = express ? { ...t.zakelijk, ...express, href: "/hosting?pakket=express#hosting-bestellen" } : t[tab];
  const prijs = express ? "€99" : tab === "zakelijk" ? "€20" : "€5,99";

  return (
    <div className="fixed inset-0 z-[1100] flex items-end justify-center bg-black/60 p-3 backdrop-blur-sm sm:items-center sm:p-6" data-popup onClick={sluit}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="seizoen-titel"
        onClick={(e) => e.stopPropagation()}
        className="kerst-card relative max-h-[calc(100dvh-1.5rem)] w-full max-w-[460px] overflow-y-auto overflow-x-hidden rounded-3xl bg-white shadow-2xl"
      >
        {/* Kruisje: blijft bovenin staan, ook als u in de pop-up scrolt */}
        <div className="sticky top-0 z-30 h-0">
          <button type="button" onClick={sluit} className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-[#0b1220]/80 text-white shadow-lg transition hover:bg-[#0b1220]" aria-label={t.sluiten}>
            <X className="h-5 w-5" aria-hidden />
          </button>
        </div>
        {/* Wens */}
        <div className="relative overflow-hidden px-7 pb-9 pt-8 text-white" style={{ background: s.achtergrond }}>
          <PopupEffect soort={s.effect} />
          <div className="relative flex items-start justify-between gap-4 pr-12">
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
            </div>
          </div>
          <p className="font-lato relative mt-4 text-[15px] leading-relaxed text-white/85">{p.wens}</p>
          {(maand === 11 || maand === 0) && (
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
            <span className="font-lato rounded-full px-2.5 py-1 text-xs font-bold" style={{ color: s.accentTekst, background: `${s.accentTekst}14` }}>{p.label}</span>
            <span className="font-lato text-xs text-slate-500">{express ? express.geldig : ""}</span>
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
              {(express ?? t.zakelijk).punten.map((x) => (
                <li key={x} className="font-lato flex items-center gap-2.5 text-[15px] text-slate-700">
                  <Check className="h-4 w-4 shrink-0" style={{ color: s.accentTekst }} aria-hidden />
                  {x}
                </li>
              ))}
            </ul>
          ) : (
            <ul className="mt-5 grid grid-cols-1 gap-1.5">
              {THEMAS.slice(0, 8).map((th) => (
                <li key={th.slug}>
                  <Link href={`/particulier/${th.slug}`} onClick={sluit} className="font-lato flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-[15px] text-slate-700 transition hover:bg-slate-50">
                    <span aria-hidden>{th.emoji}</span> {th.naam}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/particulier#themas" onClick={sluit} className="font-lato flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-[15px] font-bold text-primary transition hover:bg-slate-50">
                  Alle {THEMAS.length} thema&apos;s <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </li>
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
            <Link href={express ? "/voorwaarden#express" : tab === "zakelijk" ? "/voorwaarden#black-friday" : "/voorwaarden#particulier"} onClick={sluit} className="underline">
              {t.voorwaarden}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
