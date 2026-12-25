"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { weinigBeweging } from "./gebruik";
import { TONEEL, type ToneelTaal } from "@/lib/toneel-teksten";

const KOL = 24, RIJ = 14;

/** Een vies raam dat u zelf schoonveegt, met muis of vinger. Verticaal vegen op een telefoon blijft gewoon scrollen. */
export default function RaamVegen({ prioriteit = false, taal = "nl" }: { prioriteit?: boolean; taal?: ToneelTaal }) {
  const t = TONEEL[taal].scene;
  const doek = useRef<HTMLCanvasElement>(null);
  const vakken = useRef(new Set<number>());
  const vorig = useRef<[number, number] | null>(null);
  const zelf = useRef(false);
  const [schoon, setSchoon] = useState(false);
  const [deel, setDeel] = useState(0);

  const maakVies = useCallback(() => {
    const c = doek.current;
    if (!c) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = (c.width = c.clientWidth * dpr), h = (c.height = c.clientHeight * dpr);
    const g = c.getContext("2d")!;
    const vlak = g.createLinearGradient(0, 0, w, h);
    vlak.addColorStop(0, "rgba(126,116,96,.9)");
    vlak.addColorStop(0.5, "rgba(150,140,120,.84)");
    vlak.addColorStop(1, "rgba(98,90,74,.93)");
    g.fillStyle = vlak;
    g.fillRect(0, 0, w, h);
    for (let i = 0; i < 260; i++) {
      const x = Math.random() * w, y = Math.random() * h, r = (4 + Math.random() ** 3 * 90) * dpr;
      const v = g.createRadialGradient(x, y, 0, x, y, r);
      const donker = Math.random() < 0.6;
      v.addColorStop(0, donker ? "rgba(60,52,38,.20)" : "rgba(222,214,196,.16)");
      v.addColorStop(1, "rgba(120,110,90,0)");
      g.fillStyle = v;
      g.fillRect(x - r, y - r, r * 2, r * 2);
    }
    for (let i = 0; i < 46; i++) {
      const x = Math.random() * w, y = Math.random() * h * 0.7, l = (40 + Math.random() * 220) * dpr;
      const v = g.createLinearGradient(0, y, 0, y + l);
      v.addColorStop(0, "rgba(58,50,36,0)");
      v.addColorStop(1, "rgba(58,50,36,.34)");
      g.fillStyle = v;
      g.fillRect(x, y, (1 + Math.random() * 2.5) * dpr, l);
    }
    /* met een vinger in het stof geschreven */
    g.save();
    g.globalCompositeOperation = "destination-out";
    g.globalAlpha = 0.62;
    g.translate(w * 0.62, h * 0.4);
    g.rotate(-0.07);
    g.font = `700 ${Math.min(w * 0.13, h * 0.2)}px "Bradley Hand", "Segoe Print", "Comic Sans MS", cursive`;
    g.textAlign = "center";
    g.fillText(t.veeg, 0, 0);
    g.restore();
    vakken.current.clear();
    vorig.current = null;
    setDeel(0);
    setSchoon(false);
  }, [t.veeg]);

  const veeg = useCallback((x: number, y: number) => {
    const c = doek.current;
    if (!c) return;
    const g = c.getContext("2d")!;
    const schaal = c.width / c.clientWidth, breed = Math.max(64, Math.min(130, c.clientWidth * 0.12));
    const [vx, vy] = vorig.current ?? [x - 1, y];
    g.globalCompositeOperation = "destination-out";
    g.lineCap = "round";
    for (const [dikte, sterkte] of [[1, 0.5], [0.78, 1]]) {
      g.globalAlpha = sterkte;
      g.lineWidth = breed * dikte * schaal;
      g.beginPath();
      g.moveTo(vx * schaal, vy * schaal);
      g.lineTo(x * schaal, y * schaal);
      g.stroke();
    }
    g.globalAlpha = 1;
    vorig.current = [x, y];
    const vb = c.clientWidth / KOL, vh = c.clientHeight / RIJ, n = Math.max(1, Math.ceil(Math.hypot(x - vx, y - vy) / 20));
    const straal = breed * 0.36; /* alleen vakken tellen die echt schoon zijn */
    for (let s = 0; s <= n; s++) {
      const px = vx + ((x - vx) * s) / n, py = vy + ((y - vy) * s) / n;
      for (let k = Math.round((px - straal) / vb); k < Math.round((px + straal) / vb); k++)
        for (let r = Math.round((py - straal) / vh); r < Math.round((py + straal) / vh); r++) if (k >= 0 && k < KOL && r >= 0 && r < RIJ) vakken.current.add(r * KOL + k);
    }
    const d = vakken.current.size / (KOL * RIJ);
    setDeel(Math.round(d * 100));
    if (d >= 0.72) setSchoon(true);
  }, []);

  /* baan voor baan, zoals een glazenwasser */
  const baan = useCallback((rijen: number, duur: number, stopBijZelf: boolean) => {
    const c = doek.current!;
    const start = performance.now();
    vorig.current = null;
    let id = 0;
    const stap = (t: number) => {
      if (stopBijZelf && zelf.current) return;
      const p = Math.min(1, (t - start) / duur), q = p * rijen, r = Math.min(rijen - 1, Math.floor(q)), f = q - r;
      const e = f < 0.5 ? 2 * f * f : 1 - (2 - 2 * f) ** 2 / 2;
      const hoog = c.clientHeight, x = (r % 2 ? 1 - e : e) * c.clientWidth;
      veeg(x, (rijen === 1 ? 0.72 : (r + 0.5) / rijen) * hoog + Math.sin(e * Math.PI) * -18);
      if (p < 1) id = requestAnimationFrame(stap); else vorig.current = null;
    };
    id = requestAnimationFrame(stap);
    return () => cancelAnimationFrame(id);
  }, [veeg]);

  useEffect(() => {
    const c = doek.current!;
    let breedte = 0, stop = () => {}, gestart = false;
    const maat = new ResizeObserver(() => { if (c.clientWidth !== breedte) { breedte = c.clientWidth; maakVies(); } });
    maat.observe(c);
    const kijker = new IntersectionObserver(([x]) => {
      if (!x.isIntersecting || gestart || weinigBeweging()) return;
      gestart = true;
      const id = setTimeout(() => { stop = baan(1, 1300, true); }, 700);
      stop = () => clearTimeout(id);
    }, { threshold: 0.45 });
    kijker.observe(c);
    return () => { maat.disconnect(); kijker.disconnect(); stop(); };
  }, [maakVies, baan]);

  const plek = (e: React.PointerEvent) => {
    const r = doek.current!.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top] as const;
  };

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#8fb0c9]">
      <Image src="/branches/uitzicht.webp" alt={t.raamAlt} fill priority={prioriteit} sizes="100vw" className="object-cover" />
      <canvas
        ref={doek}
        aria-hidden
        className={`absolute inset-0 h-full w-full cursor-grab touch-pan-y transition-opacity duration-700 ${schoon ? "pointer-events-none opacity-0" : ""}`}
        onPointerDown={(e) => { zelf.current = true; vorig.current = null; veeg(...plek(e)); }}
        onPointerMove={(e) => { if (e.pointerType === "mouse" || e.buttons) { if (!zelf.current) { zelf.current = true; vorig.current = null; } veeg(...plek(e)); } }}
        onPointerLeave={() => { vorig.current = null; }}
      />
      {schoon && <div aria-hidden className="toneel-glans pointer-events-none absolute inset-y-0 -left-1/3 w-1/4 bg-gradient-to-r from-transparent via-white/60 to-transparent" />}
      <div className="absolute right-4 top-4 flex items-center gap-2">
        <span role="status" className="font-lato rounded-full bg-[#0b1220]/80 px-3.5 py-2 text-sm font-bold text-white">{schoon ? t.schoon : t.procent(deel)}</span>
        <button
          type="button"
          onClick={() => { zelf.current = true; if (schoon) maakVies(); else if (weinigBeweging()) setSchoon(true); else baan(Math.ceil(doek.current!.clientHeight / 48), 3000, false); }}
          className="font-lato min-h-[40px] rounded-full bg-white px-4 text-sm font-bold text-[#0b1220] shadow transition hover:bg-slate-100"
        >
          {schoon ? t.vies : t.doe}
        </button>
      </div>
    </div>
  );
}
