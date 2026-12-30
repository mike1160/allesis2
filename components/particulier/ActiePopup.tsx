"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Check, X } from "lucide-react";
import { FOTOS, fotograafUrl, fotoUrl, type Foto } from "@/lib/fotos";
import { PARTICULIER_PAKKET, PARTICULIER_PRIJS_INCL } from "@/lib/hosting-pakketten";
import { opActiePagina, PARTICULIER_ACTIE } from "@/lib/particulier-actie";
import { EXTRA_DIAS } from "@/lib/popup-dias";
import { POPUP, POPUP_TALEN, type PopupTaal } from "@/components/particulier/ActiePopupTeksten";

const SLEUTEL = "particulier-actie-gesloten";
const OPNIEUW_NA_MS = 24 * 60 * 60 * 1000;
// Zelfde volgorde als `wie` in de teksten: cakes, bruiloft, hond, reis, feest, kind.
const PLAATJES: Foto[] = [
  { id: "", fotograaf: "", profiel: "", pagina: "", alt: "Zelfgebakken cakes", src: "/cake/twee-cakes.webp" },
  FOTOS.bruiloft, FOTOS.hond, FOTOS.reis, FOTOS.feest, FOTOS.baby,
  ...EXTRA_DIAS.map((d) => d.foto),
];
// Alleen het huidige plaatje en zijn buren laden.
const vlakbij = (i: number, nu: number) => [0, 1, PLAATJES.length - 1].includes((i - nu + PLAATJES.length) % PLAATJES.length);

/** Blauwe pop-up voor de particuliere actie. Blijft staan tot de bezoeker hem sluit; testen kan met ?actie=1. */
export default function ActiePopup() {
  const pad = usePathname() ?? "/";
  const venster = useRef<HTMLDialogElement>(null);
  const aan = PARTICULIER_ACTIE && opActiePagina(pad);
  const [open, setOpen] = useState(false);
  const [taal, setTaal] = useState<PopupTaal>("nl");
  const t_ = POPUP[taal];
  const basis = taal === "nl" ? "" : `/${taal}`;
  const [tik, setTik] = useState(0);
  const [prijs, setPrijs] = useState(PARTICULIER_PAKKET.prijsTekst);

  // Alleen bewegen als de pop-up openstaat en de bezoeker beweging niet heeft uitgezet.
  useEffect(() => {
    if (!open || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const wissel = window.setInterval(() => setTik((n) => n + 1), 2400);
    const begin = performance.now();
    let frame = 0;
    const tel = (nu: number) => {
      const deel = Math.min(1, Math.max(0, (nu - begin) / 900));
      setPrijs((PARTICULIER_PRIJS_INCL * (1 - (1 - deel) ** 3)).toFixed(2).replace(".", ","));
      if (deel < 1) frame = requestAnimationFrame(tel);
    };
    frame = requestAnimationFrame(tel);
    return () => { window.clearInterval(wissel); cancelAnimationFrame(frame); };
  }, [open]);

  useEffect(() => {
    if (!aan) return;
    const test = new URLSearchParams(window.location.search).has("actie");
    let gesloten = 0;
    try { gesloten = Number(localStorage.getItem(SLEUTEL) || 0); } catch {}
    if (!test && Date.now() - gesloten < OPNIEUW_NA_MS) return;
    const browser = navigator.language?.toLowerCase() ?? "";
    const uitPad = pad.split("/")[1];
    setTaal(uitPad === "en" || uitPad === "th" || uitPad === "zh" ? uitPad : browser.startsWith("th") ? "th" : browser.startsWith("zh") ? "zh" : "nl");
    const d = venster.current;
    const t = window.setTimeout(() => { if (d && !d.open) { d.showModal(); setOpen(true); } }, 1500);
    return () => { window.clearTimeout(t); d?.close(); setOpen(false); };
  }, [aan, pad]);

  if (!aan) return null;
  const sluit = () => {
    try { localStorage.setItem(SLEUTEL, String(Date.now())); } catch {}
    venster.current?.close();
  };

  return (
    <dialog ref={venster} onCancel={sluit} onClose={() => setOpen(false)} aria-labelledby="actie-kop" lang={taal} className="actie-popup m-auto w-[min(92vw,28rem)] max-h-[92dvh] overflow-y-auto rounded-3xl border-0 bg-gradient-to-b from-[#0b4fd0] to-[#06195c] p-0 text-white shadow-2xl backdrop:bg-[#06195c]/70 backdrop:backdrop-blur-sm">
      <div className="relative h-52 overflow-hidden">
        {PLAATJES.map((f, i) => {
          if (!vlakbij(i, tik % PLAATJES.length)) return null;
          const actief = i === tik % PLAATJES.length;
          const laag = `absolute inset-0 transition-all duration-700 motion-reduce:transition-none ${actief ? "opacity-100" : "opacity-0"}`;
          // De hondenfoto staat rechtop: in de brede strook past de kop niet. Toon daarom de bovenste 58% heel, met wazige randen.
          if (f.id === FOTOS.hond.id) return (
            <div key={f.alt} className={`${laag} flex justify-center overflow-hidden`}>
              {/* eslint-disable-next-line @next/next/no-img-element -- Unsplash op maat */}
              <img src={fotoUrl(f, 900)} alt="" aria-hidden className="absolute inset-0 h-full w-full scale-125 object-cover blur-xl brightness-75" />
              <div className="relative h-full aspect-[200/174] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element -- Unsplash op maat */}
                <img src={fotoUrl(f, 900)} alt={actief ? f.alt : ""} className="block w-full max-w-none" />
              </div>
            </div>
          );
          return (
            // eslint-disable-next-line @next/next/no-img-element -- eigen webp of Unsplash op maat
            <img key={f.alt} src={fotoUrl(f, 900)} alt={actief ? f.alt : ""} className={`${laag} h-full w-full object-cover ${actief ? "scale-110" : "scale-100"}`} />
          );
        })}
        {PLAATJES[tik % PLAATJES.length].profiel && (
          <a href={fotograafUrl(PLAATJES[tik % PLAATJES.length])} target="_blank" rel="noopener noreferrer" className="absolute bottom-1.5 right-2 rounded bg-black/55 px-1.5 text-[10px] text-white">
            {PLAATJES[tik % PLAATJES.length].fotograaf} / Unsplash
          </a>
        )}
        {!EXTRA_DIAS[(tik % PLAATJES.length) - 6]?.rustig && ["✨", "✨", "✨", "✨"].map((teken, i) => (
          <span key={i} aria-hidden className="actie-zweef absolute bottom-0 text-2xl" style={{ left: `${12 + i * 24}%`, animationDelay: `${i * 0.9}s` }}>{teken}</span>
        ))}
        <button type="button" onClick={sluit} aria-label={t_.sluiten} className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#0a2a8c] shadow-lg">
          <X className="h-5 w-5" aria-hidden />
        </button>
      </div>
      <div className="px-7 pb-7 pt-5 text-center">
        <p className="font-lato inline-block rounded-full bg-white px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-[#0b4fd0]">{t_.actie}</p>
        <div className="mt-3 flex justify-center gap-1.5" role="group" aria-label="Taal / Language">
          {POPUP_TALEN.map((x) => (
            <button key={x.code} type="button" lang={x.code} aria-pressed={taal === x.code} onClick={() => setTaal(x.code)} className={`font-lato min-h-[36px] min-w-[44px] rounded-full px-3 text-sm font-bold ${taal === x.code ? "bg-white text-[#0a2a8c]" : "border border-white/50 text-white"}`}>{x.naam}</button>
          ))}
        </div>
        <h2 id="actie-kop" className="font-sora mt-3 text-2xl font-bold">{t_.kop}</h2>
        <p className="font-sora mt-1 text-lg text-sky-200">{t_.voor} <span key={tik} className="actie-woord inline-block font-bold">{t_.wie[tik % t_.wie.length]}</span></p>
        <p className="font-sora actie-puls mt-3 text-6xl font-extrabold tabular-nums"><span aria-hidden>€{prijs}</span><span className="sr-only">€{PARTICULIER_PAKKET.prijsTekst}</span></p>
        <p className="font-lato text-blue-100">{t_.per}</p>
        <ul className="font-lato mx-auto mt-4 w-fit space-y-1.5 text-left text-[15px]">
          {t_.punten.map((x, i) => (
            <li key={x} style={{ animationDelay: `${0.35 + i * 0.18}s` }} className="actie-regel flex items-center gap-2"><Check className="h-4 w-4 shrink-0 text-sky-300" aria-hidden />{x}</li>
          ))}
        </ul>
        <Link href={`${basis}/particulier#themas`} onClick={sluit} className="actie-glans font-lato relative mt-6 flex min-h-[52px] overflow-hidden items-center justify-center gap-2 rounded-full bg-white font-bold text-[#0a2a8c] transition hover:bg-blue-50">
          {t_.knop} <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
        <p className="font-lato mt-3 text-xs text-blue-200">{t_.klein} <Link href={taal === "nl" ? "/voorwaarden#particulier" : `${basis}/particulier#voorwaarden`} onClick={sluit} className="underline">{t_.voorwaarden}</Link></p>
      </div>
    </dialog>
  );
}
