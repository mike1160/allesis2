"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Pause, Play, RotateCcw } from "lucide-react";
import type { Besturing } from "./sneltrein/scene";

/**
 * Header met de express-aanbieding: een rode sneltrein komt uit een sneeuwstorm en stopt met de tekst op zijn gele streep.
 * De tekst staat ook gewoon op de pagina, voor zoekmachines en schermlezers. Wie minder beweging wil, of geen WebGL heeft, ziet een plaat.
 */
export default function ExpressTrein({ mailPrijs }: { mailPrijs: string }) {
  const doek = useRef<HTMLCanvasElement>(null);
  const trein = useRef<Besturing | null>(null);
  const [staat, setStaat] = useState<"laden" | "rijdt" | "klaar" | "plaat">("laden");
  const [pauze, setPauze] = useState(false);
  const pauzeRef = useRef(false);

  useEffect(() => {
    const c = doek.current!;
    let weg = false;
    const kijker = new IntersectionObserver(([e]) => { if (!pauzeRef.current) trein.current?.pauze(!e.isIntersecting); });
    (async () => {
      try {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) throw 0;
        const letter = getComputedStyle(document.body).getPropertyValue("--ff-sora").trim() || "Sora, sans-serif";
        const [{ maakTrein }] = await Promise.all([import("./sneltrein/scene"), document.fonts.load(`800 40px ${letter}`)]);
        if (weg) return;
        trein.current = maakTrein(c, { compact: c.clientWidth < 900, letter, klaar: () => setStaat("klaar") });
        kijker.observe(c);
        setStaat("rijdt");
        if (process.env.NODE_ENV !== "production") (window as unknown as { trein?: Besturing }).trein = trein.current;
      } catch {
        if (!weg) setStaat("plaat");
      }
    })();
    return () => { weg = true; kijker.disconnect(); trein.current?.stop(); trein.current = null; };
  }, []);

  const zetPauze = (p: boolean) => { pauzeRef.current = p; setPauze(p); trein.current?.pauze(p); };
  const knop = "flex h-11 w-11 items-center justify-center rounded-full bg-[#0b1220]/70 text-white transition hover:bg-[#0b1220]";

  return (
    <section aria-labelledby="express-titel" className="bg-[#0b1220] text-white">
      <div className="relative h-[clamp(300px,42svh,380px)] md:h-[clamp(340px,54svh,560px)] overflow-hidden bg-gradient-to-b from-[#0f1b31] to-[#1c2b45]">
        {staat === "plaat" ? (
          <picture>
            <source media="(max-width: 899px)" srcSet="/express/trein-mobiel.webp" />
            <img src="/express/trein.webp" alt="" className="h-full w-full object-cover" />
          </picture>
        ) : (
          <canvas ref={doek} aria-hidden className={`block h-full w-full transition-opacity duration-700 ${staat === "laden" ? "opacity-0" : "opacity-100"}`} />
        )}
        {(staat === "rijdt" || staat === "klaar") && (
          <div className="absolute right-3 top-3 flex gap-2">
            {staat === "klaar" && <button type="button" className={knop} aria-label="Laat de trein opnieuw binnenrijden" onClick={() => { zetPauze(false); setStaat("rijdt"); trein.current?.opnieuw(); }}><RotateCcw className="h-4 w-4" aria-hidden /></button>}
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
