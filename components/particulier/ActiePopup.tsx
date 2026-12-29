"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Check, X } from "lucide-react";
import { PARTICULIER_PAKKET } from "@/lib/hosting-pakketten";
import { opActiePagina, PARTICULIER_ACTIE } from "@/lib/particulier-actie";

const SLEUTEL = "particulier-actie-gesloten";
const OPNIEUW_NA_MS = 24 * 60 * 60 * 1000;

/** Blauwe pop-up voor de particuliere actie. Blijft staan tot de bezoeker hem sluit; testen kan met ?actie=1. */
export default function ActiePopup() {
  const pad = usePathname() ?? "/";
  const venster = useRef<HTMLDialogElement>(null);
  const aan = PARTICULIER_ACTIE && opActiePagina(pad);

  useEffect(() => {
    if (!aan) return;
    const test = new URLSearchParams(window.location.search).has("actie");
    let gesloten = 0;
    try { gesloten = Number(localStorage.getItem(SLEUTEL) || 0); } catch {}
    if (!test && Date.now() - gesloten < OPNIEUW_NA_MS) return;
    const d = venster.current;
    const t = window.setTimeout(() => { if (d && !d.open) d.showModal(); }, 1500);
    return () => { window.clearTimeout(t); d?.close(); };
  }, [aan, pad]);

  if (!aan) return null;
  const sluit = () => {
    try { localStorage.setItem(SLEUTEL, String(Date.now())); } catch {}
    venster.current?.close();
  };

  return (
    <dialog ref={venster} onCancel={sluit} aria-labelledby="actie-kop" className="m-auto w-[min(92vw,28rem)] max-h-[92dvh] overflow-y-auto rounded-3xl border-0 bg-gradient-to-b from-[#0b4fd0] to-[#06195c] p-0 text-white shadow-2xl backdrop:bg-[#06195c]/70 backdrop:backdrop-blur-sm">
      <div className="relative">
        {/* eslint-disable-next-line @next/next/no-img-element -- eigen, al verkleinde webp */}
        <img src="/cake/twee-cakes.webp" alt="Twee versgebakken cakes met chocoladedruppels" className="h-52 w-full object-cover" />
        <button type="button" onClick={sluit} aria-label="Sluiten" className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#0a2a8c] shadow-lg">
          <X className="h-5 w-5" aria-hidden />
        </button>
      </div>
      <div className="px-7 pb-7 pt-5 text-center">
        <p className="font-lato inline-block rounded-full bg-white px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-[#0b4fd0]">Actie voor particulieren</p>
        <h2 id="actie-kop" className="font-sora mt-3 text-2xl font-bold">Uw eigen website, gratis gemaakt</h2>
        <p className="font-sora mt-3 text-6xl font-extrabold">€{PARTICULIER_PAKKET.prijsTekst}</p>
        <p className="font-lato text-blue-100">per maand incl. btw</p>
        <ul className="font-lato mx-auto mt-4 w-fit space-y-1.5 text-left text-[15px]">
          {["Eigen .nl-domeinnaam", "Cake bakken, bruiloft, reisblog en meer", "Eén update per maand inbegrepen"].map((x) => (
            <li key={x} className="flex items-center gap-2"><Check className="h-4 w-4 shrink-0 text-sky-300" aria-hidden />{x}</li>
          ))}
        </ul>
        <Link href="/particulier#themas" onClick={sluit} className="font-lato mt-6 flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-white font-bold text-[#0a2a8c] transition hover:bg-blue-50">
          Kies uw thema <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
        <p className="font-lato mt-3 text-xs text-blue-200">Minimaal 12 maanden, zonder mail, op basis van acceptatie. <Link href="/voorwaarden#particulier" onClick={sluit} className="underline">Voorwaarden</Link></p>
      </div>
    </dialog>
  );
}
