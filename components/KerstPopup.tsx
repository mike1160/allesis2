"use client";
import FotoAchtergrond from "@/components/FotoAchtergrond";
import { FOTOS } from "@/lib/fotos";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Check, X } from "lucide-react";
import { BLACK_FRIDAY_EINDE } from "@/lib/black-friday";
import { GRATIS_MAX_UREN, VERHUIS_BLOKKADE_MAANDEN } from "@/lib/gratis-website";

/**
 * Kerstpopup: kerstwens + aanbieding "gratis website bij hosting".
 * Vervangt de Black Friday-popup; de actie loopt t/m 31 december (BLACK_FRIDAY_EINDE).
 */
const EINDE_ACTIE = BLACK_FRIDAY_EINDE;
const STORAGE_KEY = "kerst2026-popup-gesloten";
/** Na sluiten blijft de pop-up 3 dagen weg. */
const OPNIEUW_NA_MS = 3 * 24 * 60 * 60 * 1000;
const VERBORGEN_OP = ["/admin", "/dashboard", "/login", "/registreren", "/contact", "/voorwaarden", "/opzeggen", "/hosting", "/betalen"];
const BESTEL_HREF = "/hosting?pakket=zorgeloos#hosting-bestellen";

type Taal = "nl" | "en";

const TEKST = {
  nl: {
    groet: "Fijne feestdagen",
    wens: "Bedankt voor het vertrouwen dit jaar. Wij wensen u warme kerstdagen en een gezond, succesvol 2027.",
    ondertekening: "Het team van Allesis",
    label: "Kerstaanbieding",
    kop: "Uw nieuwe website cadeau",
    sub: `Elke website, maakt niet uit wat: ook een webshop of maatwerk. U betaalt alleen de hosting.`,
    website: "Website",
    hosting: "Hosting",
    pm: "p/m ex btw",
    punten: [`Gratis gebouwd, tot ${GRATIS_MAX_UREN} uur werk`, "SSL, dagelijkse back-ups en helpdesk", "Betaal per maand of per jaar"],
    cta: "Bestel met iDEAL",
    tweede: "Eerst een gesprek",
    sluiten: "Sluiten",
    dagen: (d: number) => (d === 1 ? "nog 1 dag" : `nog ${d} dagen`),
    kleine: `Geldig t/m 31 december. Minimaal 1 jaar hosting à €20 p/m ex btw. Bij opzeggen van de hosting wordt de website inactief en vervalt deze; de eerste ${VERHUIS_BLOKKADE_MAANDEN} maanden is verhuizen niet mogelijk i.v.m. onze bouwkosten.`,
    voorwaarden: "Voorwaarden",
    badge: "Kerstaanbieding",
    badgeLabel: "Bekijk de kerstaanbieding",
  },
  en: {
    groet: "Season's greetings",
    wens: "Thank you for your trust this year. We wish you a warm holiday season and a healthy, successful 2027.",
    ondertekening: "The Allesis team",
    label: "Holiday offer",
    kop: "Your new website, on us",
    sub: "Any website, whatever you need: even a webshop or custom work. You only pay for hosting.",
    website: "Website",
    hosting: "Hosting",
    pm: "p/m excl. VAT",
    punten: [`Built for free, up to ${GRATIS_MAX_UREN} hours of work`, "SSL, daily backups and helpdesk", "Pay monthly or yearly"],
    cta: "Order with iDEAL",
    tweede: "Talk to us first",
    sluiten: "Close",
    dagen: (d: number) => (d === 1 ? "1 day left" : `${d} days left`),
    kleine: `Valid until 31 December. Minimum 1 year of hosting at €20 p/m excl. VAT. If you cancel hosting, the website becomes inactive and lapses; it cannot be moved during the first ${VERHUIS_BLOKKADE_MAANDEN} months due to our build costs.`,
    voorwaarden: "Terms",
    badge: "Holiday offer",
    badgeLabel: "View the holiday offer",
  },
} as const;

/** Vaste "sneeuwvlokjes" (geen random: zelfde render op server en client). */
const VLOKKEN = Array.from({ length: 18 }, (_, i) => ({
  left: (i * 53) % 100,
  delay: (i * 0.7) % 6,
  duur: 6 + ((i * 37) % 5),
  grootte: 2 + (i % 3),
}));

export default function KerstPopup() {
  const pathname = usePathname() ?? "/";
  const [open, setOpen] = useState(false);
  const [taal, setTaal] = useState<Taal>("nl");
  const [dagen, setDagen] = useState(0);
  const [actief, setActief] = useState(false);

  const verborgen = VERBORGEN_OP.some((p) => pathname === p || pathname.startsWith(`${p}/`));

  useEffect(() => {
    if (verborgen || Date.now() > EINDE_ACTIE) return;
    const engels =
      pathname.startsWith("/th") || pathname.startsWith("/thai") || !navigator.language?.toLowerCase().startsWith("nl");
    const frame = window.requestAnimationFrame(() => {
      setTaal(engels ? "en" : "nl");
      setDagen(Math.max(1, Math.ceil((EINDE_ACTIE - Date.now()) / 86_400_000)));
      setActief(true);
    });
    const gesloten = Number(localStorage.getItem(STORAGE_KEY) || 0);
    const timer =
      gesloten && Date.now() - gesloten < OPNIEUW_NA_MS ? undefined : window.setTimeout(() => setOpen(true), 3000);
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

  const t = TEKST[taal];

  if (!open) {
    if (!actief || verborgen) return null;
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="font-lato fixed bottom-4 left-4 z-[990] flex items-center gap-2 rounded-full border border-slate-200 bg-white py-2 pl-2.5 pr-4 text-sm font-bold text-[#0b1220] shadow-lg transition hover:shadow-xl"
        aria-label={t.badgeLabel}
      >
        <span aria-hidden>🎄</span>
        {t.badge}
      </button>
    );
  }

  return (
    <div
      className="fixed inset-0 z-[1100] flex items-end justify-center bg-[#0b1220]/60 p-3 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={sluit}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="kerst-titel"
        onClick={(e) => e.stopPropagation()}
        className="kerst-card relative max-h-[94vh] w-full max-w-[440px] overflow-y-auto overflow-x-hidden rounded-3xl bg-white shadow-2xl"
      >
        {/* Kerstwens */}
        <div className="relative overflow-hidden bg-[#0b1220] px-7 pb-9 pt-8 text-white">
          <FotoAchtergrond foto={FOTOS.kerst} sterkte="midden" breedte={900} />
          <div className="pointer-events-none absolute inset-0" aria-hidden>
            {VLOKKEN.map((v, i) => (
              <span
                key={i}
                className="kerst-vlok absolute top-[-8px] rounded-full bg-white/70"
                style={{
                  left: `${v.left}%`,
                  width: v.grootte,
                  height: v.grootte,
                  animationDelay: `${v.delay}s`,
                  animationDuration: `${v.duur}s`,
                }}
              />
            ))}
          </div>
          <div className="relative flex items-start justify-between gap-4">
            <div>
              <p className="font-lato text-xs font-bold uppercase tracking-[0.18em] text-slate-400">Allesis wenst u</p>
              <p id="kerst-titel" className="font-sora mt-2 text-[28px] font-bold leading-tight">
                {t.groet} <span aria-hidden>✨</span>
              </p>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex rounded-full border border-white/15 p-0.5 text-[11px] font-bold" role="group" aria-label="Taal / Language">
                {(["nl", "en"] as const).map((l) => (
                  <button
                    key={l}
                    type="button"
                    onClick={() => setTaal(l)}
                    aria-pressed={taal === l}
                    className={`rounded-full px-2 py-0.5 uppercase ${taal === l ? "bg-white text-[#0b1220]" : "text-white/60"}`}
                  >
                    {l}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={sluit}
                className="flex h-8 w-8 items-center justify-center rounded-full text-white/60 transition hover:bg-white/10 hover:text-white"
                aria-label={t.sluiten}
              >
                <X className="h-4 w-4" aria-hidden />
              </button>
            </div>
          </div>
          <p className="font-lato relative mt-4 text-[15px] leading-relaxed text-slate-300">{t.wens}</p>
          <p className="font-lato relative mt-3 text-sm italic text-slate-400">— {t.ondertekening}</p>
        </div>

        {/* Aanbieding */}
        <div className="px-7 pb-7 pt-6">
          <div className="flex items-center justify-between">
            <span className="font-lato rounded-full bg-[#F4F8EC] px-2.5 py-1 text-xs font-bold text-primary">{t.label}</span>
            <span className="font-lato text-xs text-slate-500">{t.dagen(dagen)}</span>
          </div>
          <h2 className="font-sora mt-3 text-2xl font-bold text-[#0b1220]">{t.kop}</h2>
          <p className="font-lato mt-1.5 text-[15px] text-slate-600">{t.sub}</p>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-slate-200 p-4">
              <p className="font-lato text-[11px] font-bold uppercase tracking-wider text-slate-500">{t.website}</p>
              <p className="font-sora mt-1 text-3xl font-bold text-primary">€0</p>
            </div>
            <div className="rounded-2xl border border-slate-200 p-4">
              <p className="font-lato text-[11px] font-bold uppercase tracking-wider text-slate-500">{t.hosting}</p>
              <p className="font-sora mt-1 text-3xl font-bold text-[#0b1220]">€20</p>
              <p className="font-lato text-[11px] text-slate-500">{t.pm}</p>
            </div>
          </div>

          <ul className="mt-5 space-y-2">
            {t.punten.map((p) => (
              <li key={p} className="font-lato flex items-center gap-2.5 text-[15px] text-slate-700">
                <Check className="h-4 w-4 shrink-0 text-primary" aria-hidden />
                {p}
              </li>
            ))}
          </ul>

          <Link
            href={BESTEL_HREF}
            onClick={sluit}
            className="font-lato mt-6 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-primary font-bold text-white transition hover:bg-primary-dark"
          >
            {t.cta} <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <Link
            href="/contact#offerte"
            onClick={sluit}
            className="font-lato mt-2 flex min-h-[44px] w-full items-center justify-center rounded-xl text-sm font-bold text-slate-600 transition hover:bg-slate-50 hover:text-[#0b1220]"
          >
            {t.tweede}
          </Link>

          <p className="font-lato mt-4 border-t border-slate-100 pt-4 text-[11px] leading-relaxed text-slate-500">
            {t.kleine}{" "}
            <Link href="/voorwaarden#black-friday" onClick={sluit} className="underline">
              {t.voorwaarden}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
