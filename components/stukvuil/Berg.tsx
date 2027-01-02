"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { stap, type Blok, type Lijf } from "@/lib/stukvuil/natuurkunde";
import { VORMEN } from "@/lib/stukvuil/vormen";
import { productPad } from "@/lib/stukvuil/paden";
import type { Taal } from "@/lib/stukvuil/model";

export type Label = { slug: string; naam: string; zin: string };

/** De vuilnishoop: valt op de kop van de pagina, en je kunt ermee gooien. */
export default function Berg({ taal, labels, children }: { taal: Taal; labels: Label[]; children: React.ReactNode }) {
  const vak = useRef<HTMLDivElement>(null);
  const doek = useRef<HTMLCanvasElement>(null);
  const [gekozen, kies] = useState<Label | null>(null);

  useEffect(() => {
    const el = vak.current!, cv = doek.current!, c = cv.getContext("2d")!;
    const rustig = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lijven: Lijf[] = [];
    let B = 0, H = 0, blokken: Blok[] = [], frame = 0, vorige = 0, zichtbaar = true, gemaakt = 0, wacht = 0;
    let vast: Lijf | null = null, muis = { x: 0, y: 0, vx: 0, vy: 0, t: 0 }, start = { x: 0, y: 0 };
    let zaad = 7;
    const kans = () => ((zaad = (zaad * 16807) % 2147483647) / 2147483647);

    const meet = () => {
      const r = el.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1);
      B = r.width; H = r.height;
      cv.width = B * dpr; cv.height = H * dpr;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      // Op een breed scherm blijft het vuil op de tekst liggen; op een telefoon valt het erachter langs.
      blokken = B < 900 ? [] : [...el.querySelectorAll<HTMLElement>("[data-blok]")].map((b) => { const q = b.getBoundingClientRect(); return { x: q.left - r.left, y: q.top - r.top + 6, b: q.width, h: q.height - 8 }; });
    };
    const doel = () => (B < 600 ? 34 : B < 900 ? 46 : 78);
    const nieuw = () => {
      const vorm = gemaakt % VORMEN.length, basis = B < 600 ? 25 : 35;
      const r = basis * VORMEN[vorm].maat * (0.9 + kans() * 0.3);
      lijven.push({ x: B < 900 ? kans() * B : kans() < 0.3 ? kans() * B * 0.5 : B * (0.45 + kans() * 0.52), y: -r - kans() * 120, vx: (kans() - 0.5) * 160, vy: 0, r, hoek: kans() * 6, draai: (kans() - 0.5) * 5, vorm, rust: 0 });
      gemaakt++;
    };
    const teken = () => {
      c.clearRect(0, 0, B, H);
      c.lineJoin = "round"; c.lineCap = "round"; c.strokeStyle = "#16141B";
      for (const l of lijven) {
        c.save(); c.translate(l.x, l.y); c.rotate(l.hoek); c.scale(l.r * 1.06, l.r * 1.06); c.lineWidth = 2.4 / l.r;
        VORMEN[l.vorm].teken(c); c.restore();
      }
    };
    const lus = (nu: number) => {
      frame = 0;
      const dt = Math.min(0.033, (nu - vorige) / 1000 || 0.016); vorige = nu;
      wacht -= dt;
      if (gemaakt < doel() && wacht <= 0) { nieuw(); wacht = 0.085; }
      if (vast) { const k = vast; k.vx = (muis.x - k.x) * 18; k.vy = (muis.y - k.y) * 18; k.x += k.vx * dt; k.y += k.vy * dt; }
      stap(lijven, B, H, blokken, dt / 2, vast);
      const leeft = stap(lijven, B, H, blokken, dt / 2, vast);
      teken();
      if ((leeft || vast || gemaakt < doel()) && zichtbaar) frame = requestAnimationFrame(lus);
    };
    const wek = () => { if (!frame && zichtbaar && !rustig) { vorige = performance.now(); frame = requestAnimationFrame(lus); } };
    const pak = (x: number, y: number) => lijven.findLast((l) => (l.x - x) ** 2 + (l.y - y) ** 2 < l.r * l.r * 1.1) ?? null;
    const plek = (e: PointerEvent) => { const r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };

    const neer = (e: PointerEvent) => {
      if ((e.target as HTMLElement).closest("a,button,input")) return;
      const p = plek(e), l = pak(p.x, p.y);
      if (!l) { kies(null); return; }
      // Met een vinger kun je tikken; slepen blijft scrollen, anders zit je vast in de vuilnis.
      if (e.pointerType !== "touch") { vast = l; el.setPointerCapture(e.pointerId); e.preventDefault(); } else l.vy -= 620;
      start = p; muis = { ...p, vx: 0, vy: 0, t: performance.now() };
      for (const q of lijven) q.rust = 0;
      wek();
      if (e.pointerType === "touch" || rustig) kies(labels.find((q) => q.slug === VORMEN[l.vorm].slug) ?? null);
    };
    const beweeg = (e: PointerEvent) => {
      const p = plek(e);
      if (vast) { const nu = performance.now(), dt = Math.max(8, nu - muis.t) / 1000; muis = { ...p, vx: (p.x - muis.x) / dt, vy: (p.y - muis.y) / dt, t: nu }; }
      else if (e.pointerType !== "touch") el.style.cursor = (e.target as HTMLElement).closest("a,button") ? "" : pak(p.x, p.y) ? "grab" : "";
    };
    const los = () => {
      if (!vast) return;
      const l = vast, max = 1500; vast = null;
      l.vx = Math.max(-max, Math.min(max, muis.vx)); l.vy = Math.max(-max, Math.min(max, muis.vy));
      if (Math.hypot(muis.x - start.x, muis.y - start.y) < 6) { l.vx = 0; l.vy = -420; kies(labels.find((q) => q.slug === VORMEN[l.vorm].slug) ?? null); }
      for (const q of lijven) q.rust = 0;
      wek();
    };

    meet();
    if (rustig) { while (gemaakt < doel()) { nieuw(); for (let i = 0; i < 6; i++) stap(lijven, B, H, blokken, 0.016); } for (let i = 0; i < 300; i++) stap(lijven, B, H, blokken, 0.016); teken(); }
    const io = new IntersectionObserver(([e]) => { zichtbaar = e.isIntersecting; if (zichtbaar) wek(); });
    io.observe(el);
    let breedte = B;
    const ro = new ResizeObserver(() => { meet(); if (breedte !== B) { breedte = B; for (const l of lijven) { l.x = Math.min(l.x, B - l.r); l.rust = 0; } } teken(); wek(); });
    ro.observe(el);
    document.fonts?.ready.then(() => { meet(); wek(); });
    el.addEventListener("pointerdown", neer); el.addEventListener("pointermove", beweeg); el.addEventListener("pointerup", los); el.addEventListener("pointercancel", los);
    return () => { cancelAnimationFrame(frame); io.disconnect(); ro.disconnect(); el.removeEventListener("pointerdown", neer); el.removeEventListener("pointermove", beweeg); el.removeEventListener("pointerup", los); el.removeEventListener("pointercancel", los); };
  }, [labels]);

  return (
    <div className="sv-berg" ref={vak}>
      <canvas ref={doek} aria-hidden="true" />
      <div className="sv-berg-tekst">{children}</div>
      {gekozen && (
        <p className="sv-berg-label" role="status">
          <b>{gekozen.naam}</b> {gekozen.zin} <Link href={productPad(gekozen.slug, taal)}>{taal === "nl" ? "Alles over dit ding" : "All about this thing"}</Link>
        </p>
      )}
    </div>
  );
}
