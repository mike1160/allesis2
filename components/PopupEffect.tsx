"use client";

import { useEffect, useRef } from "react";
import type { PopupEffectSoort } from "@/lib/popup-themas";

const AANTAL: Record<PopupEffectSoort, number> = { vuurwerk: 4, mist: 7, bloemen: 16, regen: 70, bloesem: 26, onweer: 60, zee: 3, sterren: 60, zon: 14, bladeren: 20, avondregen: 70, sneeuw: 45 };

/** Het weer van de maand achter de kop van de pop-up. Wie minder beweging wil, krijgt een stilstaand beeld. */
export default function PopupEffect({ soort }: { soort: PopupEffectSoort }) {
  const doek = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = doek.current!, g = c.getContext("2d")!;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const stil = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const d = Array.from({ length: AANTAL[soort] }, (_, i) => ({ x: Math.random(), y: Math.random(), r: Math.random(), f: Math.random() * 6.3, i }));
    let id = 0;
    const teken = (ms: number) => {
      const w = c.clientWidth, h = c.clientHeight, s = ms / 1000;
      if (c.width !== Math.round(w * dpr) || c.height !== Math.round(h * dpr)) { c.width = Math.round(w * dpr); c.height = Math.round(h * dpr); }
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.clearRect(0, 0, w, h);
      const rond = (x: number, y: number, r: number, kleur: string) => { g.fillStyle = kleur; g.beginPath(); g.arc(x, y, Math.max(0.1, r), 0, 7); g.fill(); };
      const val = (p: (typeof d)[number], snelheid: number) => ((p.y * h + s * snelheid * (0.7 + p.r * 0.6)) % (h + 20)) - 10;
      if (soort === "zon") { g.save(); g.translate(w * 0.86, h * 0.16); g.rotate(s * 0.15); g.fillStyle = "rgba(255,214,102,.22)"; for (let i = 0; i < 12; i++) { g.rotate(Math.PI / 6); g.beginPath(); g.moveTo(34, -5); g.lineTo(150, -16); g.lineTo(150, 16); g.lineTo(34, 5); g.fill(); } g.restore(); rond(w * 0.86, h * 0.16, 30, "rgba(255,214,102,.75)"); }
      if (soort === "onweer" && s % 4 < 0.18) { g.fillStyle = "rgba(255,255,255,.22)"; g.fillRect(0, 0, w, h); g.strokeStyle = "#fde047"; g.lineWidth = 3; g.beginPath(); let x = w * (0.25 + (Math.floor(s / 4) % 3) * 0.25); g.moveTo(x, 0); for (let i = 1; i < 6; i++) { x += i % 2 ? 18 : -10; g.lineTo(x, i * h * 0.13); } g.stroke(); }
      for (const p of d) {
        const x = p.x * w;
        if (soort === "sneeuw") rond(x + Math.sin(s + p.f) * 8, val(p, 28), 1 + p.r * 2, "rgba(255,255,255,.8)");
        else if (soort === "regen" || soort === "avondregen" || soort === "onweer") { const y = val(p, 260); g.strokeStyle = "rgba(191,219,254,.5)"; g.lineWidth = 1.2; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 3, y + 11); g.stroke(); if (soort === "avondregen" && p.i < 8) rond(x, h * (0.6 + p.r * 0.4), 7 + p.r * 9, "rgba(251,191,36,.16)"); }
        else if (soort === "bloesem" || soort === "bladeren") { const kleur = soort === "bloesem" ? ["#fbcfe8", "#f9a8d4", "#fdf2f8"] : ["#f59e0b", "#dc2626", "#d97706"]; g.save(); g.translate(x + Math.sin(s * 0.9 + p.f) * 26 + (soort === "bladeren" ? ((s * 22) % w) - w / 2 : 0), val(p, soort === "bloesem" ? 24 : 42)); g.rotate(s * (0.5 + p.r) + p.f); g.fillStyle = kleur[p.i % 3]; g.beginPath(); g.ellipse(0, 0, 4 + p.r * 4, 2.5 + p.r * 2, 0, 0, 7); g.fill(); g.restore(); }
        else if (soort === "bloemen") { const bx = (p.i + 0.5) / d.length * w, top = h - 9 - p.r * 14 + Math.sin(s + p.f) * 2; g.strokeStyle = "#86efac"; g.lineWidth = 2; g.beginPath(); g.moveTo(bx, h); g.lineTo(bx, top); g.stroke(); g.fillStyle = ["#f87171", "#facc15", "#f9a8d4", "#fff"][p.i % 4]; g.beginPath(); g.moveTo(bx - 6, top - 8); g.lineTo(bx - 3, top - 3); g.lineTo(bx, top - 9); g.lineTo(bx + 3, top - 3); g.lineTo(bx + 6, top - 8); g.arc(bx, top - 2, 6, 0, Math.PI); g.fill(); }
        else if (soort === "mist") { const mx = ((p.x * w + s * (6 + p.r * 10)) % (w + 240)) - 120; g.fillStyle = "rgba(255,255,255,.09)"; g.beginPath(); g.ellipse(mx, p.y * h, 90 + p.r * 80, 16 + p.r * 18, 0, 0, 7); g.fill(); }
        else if (soort === "sterren") { rond(x, p.y * h, 0.6 + p.r * 1.4, `rgba(255,255,255,${0.35 + 0.55 * Math.abs(Math.sin(s * (0.6 + p.r) + p.f))})`); if (p.i === 0 && s % 5 < 0.7) { const k = (s % 5) / 0.7; g.strokeStyle = `rgba(255,255,255,${1 - k})`; g.lineWidth = 2; g.beginPath(); g.moveTo(w * (0.2 + k * 0.5), h * (0.1 + k * 0.3)); g.lineTo(w * (0.13 + k * 0.5), h * (0.058 + k * 0.3)); g.stroke(); } }
        else if (soort === "zee") { g.fillStyle = `rgba(186,230,253,${0.16 + p.i * 0.08})`; g.beginPath(); g.moveTo(0, h); for (let gx = 0; gx <= w + 12; gx += 12) g.lineTo(gx, h - 46 + p.i * 14 + Math.sin(gx / 38 + s * (1 + p.i * 0.35) + p.i * 2) * 6); g.lineTo(w, h); g.fill(); }
        else if (soort === "zon") rond(x, p.y * h, 1 + p.r * 1.5, `rgba(255,237,180,${0.2 + 0.3 * Math.abs(Math.sin(s + p.f))})`);
        else if (soort === "vuurwerk") { const k = ((s + p.i * 0.9) % 2.6) / 1.4; if (k < 1) for (let j = 0; j < 16; j++) { const a = (j / 16) * 6.283; rond(w * (0.15 + p.i * 0.23) + Math.cos(a) * k * 46, h * (0.2 + (p.i % 2) * 0.3) + Math.sin(a) * k * 46 + k * k * 14, 2 * (1 - k) + 0.4, ["#fbbf24", "#f472b6", "#67e8f9", "#fde68a"][p.i % 4]); } }
      }
      if (!stil) id = requestAnimationFrame(teken);
    };
    id = requestAnimationFrame(teken);
    return () => cancelAnimationFrame(id);
  }, [soort]);
  return <canvas ref={doek} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" />;
}
