"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ExternalLink } from "lucide-react";

/** Verkorte versie van een echt gesprek op renjitang.nl (getest op 28 december 2026). */
const VRAAG = "Kan ik u vandaag bellen, en wat kost cupping volgend jaar?";
const ANTWOORD =
  "Ja, bellen kan. Vandaag is het maandag, dus de praktijk is dicht; dinsdag vanaf 9:00 bent u welkom. Cupping kost in 2027 €45 voor 30 minuten.";

const PUNTEN = ["AI-assistent, beveiligd tegen misbruik", "Online afspraken", "Vergoeding 2027 uitgelegd", "Gebouwd voor Google én AI-zoekers", "中文 pagina"];

/** Typt het voorbeeldgesprek steeds opnieuw. Zonder animatie (voorkeur bezoeker) staat alles er meteen. */
function Gesprek() {
  const [stap, setStap] = useState(VRAAG.length + ANTWOORD.length);
  const vak = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: ReturnType<typeof setInterval> | undefined;
    const kijker = new IntersectionObserver(
      ([e]) => {
        clearInterval(timer);
        if (!e.isIntersecting) return;
        let n = 0;
        setStap(0);
        timer = setInterval(() => {
          n += 1;
          // Na het antwoord even blijven staan en dan opnieuw.
          if (n > VRAAG.length + ANTWOORD.length + 160) n = 0;
          setStap(n);
        }, 35);
      },
      { threshold: 0.4 },
    );
    if (vak.current) kijker.observe(vak.current);
    return () => {
      clearInterval(timer);
      kijker.disconnect();
    };
  }, []);

  const vraag = VRAAG.slice(0, stap);
  const antwoord = ANTWOORD.slice(0, Math.max(0, stap - VRAAG.length - 20));

  return (
    <div ref={vak} className="overflow-hidden rounded-2xl bg-[#F7F1E6] text-left shadow-2xl ring-1 ring-black/10">
      <p className="bg-[#1A2E1A] px-4 py-2.5 text-sm font-bold text-white">问 · Vraag het ons</p>
      <p className="sr-only">
        Voorbeeldgesprek. Vraag: {VRAAG} Antwoord: {ANTWOORD}
      </p>
      <div className="font-lato min-h-[11.5rem] space-y-2 p-3 text-[13px] leading-relaxed" aria-hidden>
        {vraag && <p className="ml-8 rounded-2xl bg-[#3B6D11] px-3 py-2 text-white">{vraag}</p>}
        {stap > VRAAG.length && (
          <p className="mr-6 rounded-2xl bg-white px-3 py-2 text-[#1f2933]">{antwoord || <span className="animate-pulse">Even nadenken…</span>}</p>
        )}
      </div>
    </div>
  );
}

export default function RenJiTangSpotlight() {
  return (
    <section aria-labelledby="rjt-titel" className="relative isolate overflow-hidden bg-[#141210] px-5 py-16 text-white md:px-10 md:py-24">
      {/* Inktgloed en karakters op de achtergrond */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-40 top-0 h-[32rem] w-[32rem] rounded-full bg-[#A8322D]/30 blur-3xl" />
        <div className="absolute -right-32 bottom-0 h-[28rem] w-[28rem] rounded-full bg-[#c8a040]/15 blur-3xl" />
        <span className="absolute -top-6 right-4 select-none text-[11rem] leading-none text-white/[0.05] md:text-[18rem]">仁</span>
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[5fr_6fr]">
        <div>
          <p className="font-lato inline-flex items-center gap-2 rounded-full border border-[#c8a040]/50 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#e9c46a]">
            <span className="h-2 w-2 rounded-full bg-[#e9c46a] motion-safe:animate-ping" aria-hidden /> Nieuw opgeleverd
          </p>
          <h2 id="rjt-titel" className="font-sora mt-5 text-[clamp(2rem,4.4vw,3.25rem)] font-extrabold leading-[1.1] tracking-tight">
            Een praktijksite die <span className="text-[#e9c46a]">zelf antwoord geeft.</span>
          </h2>
          <p className="font-lato mt-5 text-lg leading-relaxed text-white/80">
            Voor Ren Ji Tang in &apos;s-Hertogenbosch bouwden we een nieuwe site met een eigen AI-assistent. Die vertelt bezoekers ook buiten
            openingstijd over behandelingen, prijzen en vergoeding.
          </p>
          <ul className="font-lato mt-6 flex flex-wrap gap-2 text-sm">
            {PUNTEN.map((p) => (
              <li key={p} className="rounded-full bg-white/10 px-3 py-1.5 transition motion-safe:hover:-translate-y-0.5 hover:bg-white/20">
                {p}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="https://www.renjitang.nl/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-lato inline-flex min-h-[52px] items-center gap-2 rounded-xl bg-[#A8322D] px-7 font-bold text-white transition hover:bg-[#8E241B]"
            >
              Probeer de assistent <ExternalLink className="h-4 w-4" aria-hidden />
            </a>
            <Link
              href="/contact"
              className="font-lato inline-flex min-h-[52px] items-center gap-2 rounded-xl border border-white/30 px-7 font-bold text-white transition hover:bg-white/10"
            >
              Ook zo&apos;n assistent? <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>

        <div className="relative pb-6">
          <a
            href="https://www.renjitang.nl/"
            target="_blank"
            rel="noopener noreferrer"
            className="group block overflow-hidden rounded-2xl bg-white shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)] transition duration-500 motion-safe:lg:[transform:perspective(1400px)_rotateY(-7deg)] motion-safe:lg:hover:[transform:perspective(1400px)_rotateY(0deg)]"
          >
            <span className="flex items-center gap-1.5 bg-[#ece7de] px-4 py-2" aria-hidden>
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
              <span className="font-lato ml-3 text-xs text-slate-500">renjitang.nl</span>
            </span>
            <span className="relative block aspect-[16/10]">
              <Image
                src="/klanten/renjitang-2027.webp"
                alt="De nieuwe homepage van Ren Ji Tang"
                fill
                sizes="(min-width: 1024px) 600px, 100vw"
                className="object-cover object-top"
              />
            </span>
          </a>
          <div className="relative -mt-12 ml-auto w-[min(19rem,100%)] lg:absolute lg:-bottom-6 lg:-left-10 lg:mt-0">
            <Gesprek />
          </div>
        </div>
      </div>
    </section>
  );
}
