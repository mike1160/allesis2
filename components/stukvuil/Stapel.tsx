"use client";

import { useEffect, useRef } from "react";
import { stap, type Lijf } from "@/lib/stukvuil/natuurkunde";
import { brok } from "@/lib/stukvuil/vormen";

/** Wat er van één product overblijft, als hoopje. Elke kleur is een materiaal. */
export default function Stapel({ delen, label }: { delen: { kleur: string; deel: number }[]; label: string }) {
  const doek = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = doek.current!, c = cv.getContext("2d")!, r0 = cv.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1);
    const B = r0.width, H = r0.height, rustig = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    cv.width = B * dpr; cv.height = H * dpr; c.setTransform(dpr, 0, 0, dpr, 0, 0);
    const kleuren = delen.flatMap((d) => Array<string>(Math.max(1, Math.round(d.deel * 54))).fill(d.kleur));
    const volgorde = kleuren.map((k, i) => ({ k, s: (i * 37) % kleuren.length })).sort((a, b) => a.s - b.s).map((x) => x.k);
    const lijven: Lijf[] = [], r = Math.min(24, Math.max(13, B / 24));
    let frame = 0, vorige = 0, wacht = 0;
    const nieuw = () => { const i = lijven.length; lijven.push({ x: B / 2 + Math.sin(i * 2.4) * B * 0.26, y: -30, vx: Math.cos(i * 5) * 60, vy: 0, r: r * (0.8 + ((i * 13) % 7) / 14), hoek: i, draai: Math.sin(i) * 4, vorm: i, rust: 0 }); };
    const teken = () => { c.clearRect(0, 0, B, H); c.strokeStyle = "#16141B"; c.lineJoin = "round"; for (const l of lijven) { c.save(); c.translate(l.x, l.y); c.rotate(l.hoek); c.scale(l.r, l.r); c.lineWidth = 2 / l.r; brok(c, l.vorm, volgorde[l.vorm]); c.restore(); } };
    const lus = (nu: number) => {
      const dt = Math.min(0.033, (nu - vorige) / 1000 || 0.016); vorige = nu; wacht -= dt;
      if (lijven.length < volgorde.length && wacht <= 0) { nieuw(); wacht = 0.04; }
      stap(lijven, B, H - 2, [], dt / 2); const leeft = stap(lijven, B, H - 2, [], dt / 2); teken();
      frame = leeft || lijven.length < volgorde.length ? requestAnimationFrame(lus) : 0;
    };
    if (rustig) { while (lijven.length < volgorde.length) { nieuw(); for (let i = 0; i < 5; i++) stap(lijven, B, H - 2, [], 0.016); } for (let i = 0; i < 200; i++) stap(lijven, B, H - 2, [], 0.016); teken(); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); vorige = performance.now(); frame = requestAnimationFrame(lus); } });
    io.observe(cv);
    return () => { io.disconnect(); cancelAnimationFrame(frame); };
  }, [delen]);
  return <canvas ref={doek} className="sv-stapel" role="img" aria-label={label} />;
}
