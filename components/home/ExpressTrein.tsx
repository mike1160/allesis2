"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Pause, Play, RotateCcw } from "lucide-react";
import { EXPRESS_TEKST, type ExpressTaal } from "@/lib/express-teksten";

/**
 * Header met de express-aanbieding: een film (vooraf gerenderd in Blender) van een rode sneltrein die een kerstdorp binnenrijdt.
 * Na de film staat het eindbeeld stil en sneeuwt het rustig door. Wie minder beweging wil, krijgt meteen het eindbeeld.
 * Houdt de browser het afspelen tegen (spaarstand), dan proberen we op iPhone en iPad dezelfde film als bewegend beeld (Safari kan mp4 in <img>),
 * en anders start de film bij de eerste tik, klik of toets.
 * De tekst staat ook gewoon op de pagina, voor zoekmachines en schermlezers.
 */
const SMAL = "(max-width: 640px), (max-width: 1100px) and (max-aspect-ratio: 11/10)";
const GEBAREN = ["touchend", "click", "keydown"] as const;
const FILMDUUR = 16800;
const BEELD = "h-full w-full object-cover object-[8%_55%]";

/** kolom: alleen de film (smalle versie), voor naast de tekst op de homepage. */
export default function ExpressTrein({ taal = "nl", kolom = false }: { taal?: ExpressTaal; kolom?: boolean }) {
  const t = EXPRESS_TEKST[taal];
  const film = useRef<HTMLVideoElement>(null);
  const vlokken = useRef<HTMLCanvasElement>(null);
  const [staat, setStaat] = useState<"laden" | "rijdt" | "klaar">("laden");
  const [stil, setStil] = useState(false);
  const [pauze, setPauze] = useState(false);
  const pauzeRef = useRef(false);
  const [filmbeeld, setFilmbeeld] = useState("");

  useEffect(() => {
    const v = film.current!;
    const einde = (zonderBeweging = false) => { setStil(zonderBeweging); setStaat("klaar"); };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = requestAnimationFrame(() => einde(true));
      return () => cancelAnimationFrame(id);
    }
    const bron = kolom || window.matchMedia(SMAL).matches ? "/express/kerstfilm-smal.mp4" : "/express/kerstfilm.mp4";
    v.defaultMuted = true;
    v.muted = true;
    v.src = bron;
    let zichtbaar = false, geweigerd = false;
    const start = () => {
      if (!zichtbaar || geweigerd || pauzeRef.current || v.ended || !v.paused || document.hidden) return;
      v.play().catch((f: DOMException) => {
        if (f.name !== "NotAllowedError" || geweigerd) return; /* andere onderbrekingen: volgende canplay of zichtbaarheid probeert opnieuw */
        geweigerd = true;
        if (navigator.maxTouchPoints > 1 && /AppleWebKit/.test(navigator.userAgent) && !/Chrome|Android/.test(navigator.userAgent)) setFilmbeeld(bron);
        else einde();
        for (const s of GEBAREN) document.addEventListener(s, gebaar);
      });
    };
    const gebaar = (e: Event) => {
      if ((e.target as Element | null)?.closest?.("a, button")) return;
      stopGebaren();
      if (pauzeRef.current || !zichtbaar) return;
      v.play().then(() => setFilmbeeld("")).catch(() => {});
    };
    const stopGebaren = () => { for (const s of GEBAREN) document.removeEventListener(s, gebaar); };
    const kijker = new IntersectionObserver(([e]) => {
      zichtbaar = e.isIntersecting;
      if (zichtbaar) start(); else v.pause();
    });
    kijker.observe(v);
    v.addEventListener("canplay", start);
    document.addEventListener("visibilitychange", start);
    window.addEventListener("pageshow", start);
    return () => {
      kijker.disconnect(); stopGebaren(); v.pause();
      v.removeEventListener("canplay", start);
      document.removeEventListener("visibilitychange", start);
      window.removeEventListener("pageshow", start);
    };
  }, [kolom]);

  /* het bewegende beeld herhaalt zichzelf: na één keer naar het eindbeeld */
  useEffect(() => {
    if (!filmbeeld || staat !== "rijdt") return;
    const id = setTimeout(() => { setStaat("klaar"); setFilmbeeld(""); }, FILMDUUR);
    return () => clearTimeout(id);
  }, [filmbeeld, staat]);

  /* rustige sneeuw over het stilstaande eindbeeld */
  useEffect(() => {
    const c = vlokken.current;
    if (staat !== "klaar" || stil || pauze || !c) return;
    const g = c.getContext("2d")!;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const b = (c.width = c.clientWidth * dpr), h = (c.height = c.clientHeight * dpr);
    const lijst = Array.from({ length: Math.round(Math.min(170, 60 + c.clientWidth / 11)) }, () => ({ x: Math.random() * b, y: Math.random() * h, r: (0.7 + Math.random() ** 3 * 2.6) * dpr, f: Math.random() * 6.3 }));
    let frame = 0, vorige = 0;
    const lus = (ms: number) => {
      const dt = Math.min(0.05, vorige ? (ms - vorige) / 1000 : 0.016);
      vorige = ms;
      g.clearRect(0, 0, b, h);
      g.fillStyle = "#eaf2ff";
      for (const p of lijst) {
        p.y += (16 * dpr + p.r * 15) * dt; p.x += (9 * dpr + p.r * 5 + Math.sin(ms / 1400 + p.f) * 9 * dpr) * dt;
        if (p.y > h + 5) { p.y = -5; p.x = Math.random() * b; }
        if (p.x > b + 5) p.x = -5;
        g.globalAlpha = 0.35 + 0.5 * Math.min(1, p.r / (3 * dpr));
        g.beginPath(); g.arc(p.x, p.y, p.r, 0, 7); g.fill();
      }
      frame = requestAnimationFrame(lus);
    };
    frame = requestAnimationFrame(lus);
    return () => cancelAnimationFrame(frame);
  }, [staat, stil, pauze]);

  const zetPauze = (p: boolean) => {
    pauzeRef.current = p; setPauze(p);
    const v = film.current!;
    if (p && filmbeeld) { setFilmbeeld(""); setStaat("klaar"); }
    if (p) v.pause(); else if (staat === "rijdt") void v.play();
  };
  const opnieuw = () => { const v = film.current!; pauzeRef.current = false; setPauze(false); v.currentTime = 0; setStaat("rijdt"); v.play().catch(() => setStaat("klaar")); };
  const knop = "flex h-11 w-11 items-center justify-center rounded-full bg-[#0b1220]/70 text-white transition hover:bg-[#0b1220]";
  const klaar = staat === "klaar";

  const beeld = (
    <div className={kolom ? "relative aspect-[780/708] w-full overflow-hidden rounded-3xl bg-[#12203a] shadow-xl" : "relative h-[clamp(320px,44svh,400px)] overflow-hidden bg-[#12203a] sm:h-[clamp(380px,60svh,640px)]"}>
      <picture>
        <source media={kolom ? "all" : SMAL} srcSet="/express/kerstfilm-smal-begin.webp" />
        <img src="/express/kerstfilm-begin.webp" alt="" fetchPriority="high" className={`absolute inset-0 ${BEELD}`} />
      </picture>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {filmbeeld && <img src={filmbeeld} alt="" aria-hidden onLoad={() => setStaat("rijdt")} onError={() => { setFilmbeeld(""); setStaat("klaar"); }} className={`absolute inset-0 ${BEELD}`} />}
      <video ref={film} autoPlay muted playsInline preload="auto" aria-hidden tabIndex={-1} onPlaying={() => setStaat("rijdt")} onEnded={() => setStaat("klaar")} onError={() => setStaat("klaar")} className={`relative ${BEELD} transition-opacity duration-500 ${staat === "laden" || filmbeeld ? "opacity-0" : "opacity-100"}`} />
      <div aria-hidden className={`absolute inset-0 transition-opacity duration-1000 ${klaar ? "opacity-100" : "pointer-events-none opacity-0"}`}>
        <picture>
          <source media={kolom ? "all" : SMAL} srcSet="/express/kerstdorp-smal.webp" />
          <img src="/express/kerstdorp.webp" alt="" className={BEELD} />
        </picture>
        <canvas ref={vlokken} className="absolute inset-0 h-full w-full" />
      </div>
      {staat !== "laden" && !stil && (
        <div className="absolute right-3 top-3 flex gap-2">
          {klaar && <button type="button" className={knop} aria-label={t.opnieuw} onClick={opnieuw}><RotateCcw className="h-4 w-4" aria-hidden /></button>}
          <button type="button" className={knop} aria-label={pauze ? t.speel : t.pauzeer} onClick={() => zetPauze(!pauze)}>{pauze ? <Play className="h-4 w-4" aria-hidden /> : <Pause className="h-4 w-4" aria-hidden />}</button>
        </div>
      )}
    </div>
  );
  if (kolom) return beeld;

  return (
    <section aria-labelledby="express-titel" className="bg-[#0b1220] text-white">
      {beeld}

      <div className="border-t-4 border-[#ffd400]">
        <div className="mx-auto flex max-w-6xl flex-col gap-5 px-6 py-6 md:px-10 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 id="express-titel" className="font-sora text-2xl font-extrabold leading-tight md:text-3xl">
              {t.kop} <span className="whitespace-nowrap text-[#ffd400]">{t.prijs}</span>
            </h2>
            <p className="font-lato mt-2 text-[17px] leading-relaxed text-slate-200">
              {t.regel}
              <Link href="/voorwaarden#express" hrefLang="nl" aria-label={t.voorwaarden} className="px-1 text-[#ffd400] hover:underline">(*)</Link>
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-2 text-center">
            <Link href="/hosting?pakket=express#hosting-bestellen" hrefLang="nl" className="font-lato inline-flex min-h-[54px] items-center justify-center gap-2 rounded-xl bg-[#ffd400] px-8 text-base font-bold text-[#0b1220] transition hover:bg-[#ffe04d]">
              {t.bestel} <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link href="/hosting?pakket=express&mail=ja#hosting-bestellen" hrefLang="nl" className="font-lato py-1 text-sm text-slate-200 underline underline-offset-4 hover:text-white">
              {t.mail}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
