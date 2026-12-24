"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Pause, Play, RotateCcw } from "lucide-react";

/**
 * Header met de express-aanbieding: een film (vooraf gerenderd in Blender) van een rode sneltrein die een kerstdorp binnenrijdt.
 * Na de film staat het eindbeeld stil en sneeuwt het rustig door. Wie minder beweging wil, krijgt meteen het eindbeeld.
 * De tekst staat ook gewoon op de pagina, voor zoekmachines en schermlezers.
 */
const SMAL = "(max-width: 640px), (max-width: 1100px) and (max-aspect-ratio: 11/10)";
const BEELD = "h-full w-full object-cover object-[8%_55%]";

export default function ExpressTrein({ mailPrijs }: { mailPrijs: string }) {
  const film = useRef<HTMLVideoElement>(null);
  const vlokken = useRef<HTMLCanvasElement>(null);
  const [staat, setStaat] = useState<"laden" | "rijdt" | "klaar">("laden");
  const [stil, setStil] = useState(false);
  const [pauze, setPauze] = useState(false);
  const pauzeRef = useRef(false);

  useEffect(() => {
    const v = film.current!;
    const einde = (zonderBeweging = false) => { setStil(zonderBeweging); setStaat("klaar"); };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = requestAnimationFrame(() => einde(true));
      return () => cancelAnimationFrame(id);
    }
    v.src = window.matchMedia(SMAL).matches ? "/express/kerstfilm-smal.mp4" : "/express/kerstfilm.mp4";
    v.muted = true;
    const kijker = new IntersectionObserver(([e]) => {
      if (pauzeRef.current || v.ended) return;
      /* mag de film niet vanzelf starten (spaarstand), toon dan het eindbeeld */
      if (e.isIntersecting) v.play().catch((f: DOMException) => { if (f.name === "NotAllowedError") einde(); });
      else v.pause();
    });
    kijker.observe(v);
    return () => { kijker.disconnect(); v.pause(); };
  }, []);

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
    if (p) v.pause(); else if (staat === "rijdt") void v.play();
  };
  const opnieuw = () => { const v = film.current!; pauzeRef.current = false; setPauze(false); v.currentTime = 0; setStaat("rijdt"); v.play().catch(() => setStaat("klaar")); };
  const knop = "flex h-11 w-11 items-center justify-center rounded-full bg-[#0b1220]/70 text-white transition hover:bg-[#0b1220]";
  const klaar = staat === "klaar";

  return (
    <section aria-labelledby="express-titel" className="bg-[#0b1220] text-white">
      <div className="relative h-[clamp(320px,44svh,400px)] overflow-hidden bg-[#12203a] sm:h-[clamp(380px,60svh,640px)]">
        <video ref={film} muted playsInline preload="auto" aria-hidden tabIndex={-1} onPlaying={() => setStaat("rijdt")} onEnded={() => setStaat("klaar")} onError={() => setStaat("klaar")} className={`${BEELD} transition-opacity duration-500 ${staat === "laden" ? "opacity-0" : "opacity-100"}`} />
        <div aria-hidden className={`absolute inset-0 transition-opacity duration-1000 ${klaar ? "opacity-100" : "pointer-events-none opacity-0"}`}>
          <picture>
            <source media={SMAL} srcSet="/express/kerstdorp-smal.webp" />
            <img src="/express/kerstdorp.webp" alt="" className={BEELD} />
          </picture>
          <canvas ref={vlokken} className="absolute inset-0 h-full w-full" />
        </div>
        {staat !== "laden" && !stil && (
          <div className="absolute right-3 top-3 flex gap-2">
            {klaar && <button type="button" className={knop} aria-label="Speel de film opnieuw af" onClick={opnieuw}><RotateCcw className="h-4 w-4" aria-hidden /></button>}
            <button type="button" className={knop} aria-label={pauze ? "Animatie afspelen" : "Animatie pauzeren"} onClick={() => zetPauze(!pauze)}>{pauze ? <Play className="h-4 w-4" aria-hidden /> : <Pause className="h-4 w-4" aria-hidden />}</button>
          </div>
        )}
      </div>

      <div className="border-t-4 border-[#ffd400]">
        <div className="mx-auto flex max-w-6xl flex-col gap-5 px-6 py-6 md:px-10 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 id="express-titel" className="font-sora text-2xl font-extrabold leading-tight md:text-3xl">
              Gratis website. Eerste jaar hosting <span className="whitespace-nowrap text-[#ffd400]">€ 99 ex btw.</span>
            </h2>
            <p className="font-lato mt-2 text-[17px] leading-relaxed text-slate-200">
              Voor de eerste 50 aanmeldingen. Daarna € 20 ex btw per maand.
              <Link href="/voorwaarden#express" aria-label="Bekijk de voorwaarden" className="px-1 text-[#ffd400] hover:underline">(*)</Link>
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-2 text-center">
            <Link href="/hosting?pakket=express#hosting-bestellen" className="font-lato inline-flex min-h-[54px] items-center justify-center gap-2 rounded-xl bg-[#ffd400] px-8 text-base font-bold text-[#0b1220] transition hover:bg-[#ffe04d]">
              Bestel voor € 99 <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link href="/hosting?pakket=express&mail=ja#hosting-bestellen" className="font-lato py-1 text-sm text-slate-200 underline underline-offset-4 hover:text-white">
              Met zakelijke mail, + {mailPrijs} ex btw
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
