"use client";

import { useRef, useState } from "react";
import { useLus, weinigBeweging } from "./gebruik";
import { TONEEL, type ToneelTaal } from "@/lib/toneel-teksten";

type Ding = { z: number; x: number; soort: "pion" | "boom"; geteld?: boolean };
const VER = 26;

/** Een korte rijles: stuur met de muis, uw vinger of de knoppen langs de pionnen over een dijkweg. */
export default function RitSturen({ taal = "nl" }: { taal?: ToneelTaal }) {
  const t = TONEEL[taal].scene;
  const doek = useRef<HTMLCanvasElement>(null);
  const spel = useRef({ x: 0, doel: 0, zelf: false, afstand: 0, stuur: 0, schok: 0, volgende: 9, bomen: 0, dingen: [] as Ding[] });
  const [stand, setStand] = useState({ goed: 0, raak: 0 });

  useLus(doek, (dt, tijd) => {
    const c = doek.current!, s = spel.current, dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = c.clientWidth, h = c.clientHeight;
    if (!w || !h) return;
    if (c.width !== Math.round(w * dpr) || c.height !== Math.round(h * dpr)) { c.width = Math.round(w * dpr); c.height = Math.round(h * dpr); }
    const rijdt = s.zelf || !weinigBeweging();
    const v = rijdt ? 6.5 : 0;
    s.afstand += v * dt;
    const bocht = Math.sin(s.afstand * 0.035) * 0.9 + Math.sin(s.afstand * 0.013) * 0.5;

    if (!s.zelf) { const p = s.dingen.filter((d) => d.soort === "pion" && d.z > 1.2 && d.z < 11).sort((a, b) => a.z - b.z)[0]; s.doel = p ? (p.x > 0 ? -0.42 : 0.42) : 0; }
    const oud = s.x;
    s.x += (s.doel - s.x) * Math.min(1, dt * 4.2);
    s.stuur += ((s.x - oud) / Math.max(dt, 0.001) * 0.9 + bocht * 0.25 - s.stuur) * Math.min(1, dt * 8);
    s.schok = Math.max(0, s.schok - dt * 2.4);
    if (s.afstand > s.volgende) { s.dingen.push({ z: VER, x: (Math.random() < 0.5 ? -1 : 1) * (0.28 + Math.random() * 0.3), soort: "pion" }); s.volgende = s.afstand + 7 + Math.random() * 4; }
    if (s.afstand > s.bomen) { for (const k of [-1, 1]) s.dingen.push({ z: VER, x: k * 1.75, soort: "boom" }); s.bomen = s.afstand + 4.2; }
    for (const d of s.dingen) {
      d.z -= v * dt;
      if (d.soort === "pion" && !d.geteld && d.z < 1.25) {
        d.geteld = true;
        const raak = Math.abs(d.x - s.x) < 0.27;
        if (raak) s.schok = 1;
        if (s.zelf) setStand((q) => (raak ? { ...q, raak: q.raak + 1 } : { ...q, goed: q.goed + 1 }));
      }
    }
    s.dingen = s.dingen.filter((d) => d.z > 0.75);

    const g = c.getContext("2d")!;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (s.schok) g.translate((Math.random() - 0.5) * 14 * s.schok, (Math.random() - 0.5) * 9 * s.schok);
    const hor = h * 0.46, half = Math.max(w * 0.42, h * 0.5);
    const punt = (x: number, z: number) => { const k = 1 / z; return [w / 2 + (x - s.x) * half * 1.25 * k + bocht * (1 - k) ** 2 * w * 0.26, hor + (h - hor) * k, k] as const; };

    /* lucht */
    const lucht = g.createLinearGradient(0, 0, 0, hor);
    lucht.addColorStop(0, "#4d93d6"); lucht.addColorStop(0.65, "#b9d9ee"); lucht.addColorStop(1, "#ffe6bd");
    g.fillStyle = lucht; g.fillRect(-20, -20, w + 40, hor + 21);
    for (let i = 0; i < 6; i++) {
      const wx = ((i * 0.23 * w + tijd * 5 - bocht * 60) % (w * 1.4) + w * 1.4) % (w * 1.4) - w * 0.2, wy = hor * (0.18 + (i * 37 % 50) / 100), r = 24 + (i * 29 % 30);
      g.fillStyle = "rgba(255,255,255,.8)";
      for (const [a, b, q] of [[0, 0, 1], [0.9, 0.12, 0.8], [-0.95, 0.16, 0.7], [1.7, 0.3, 0.5]]) { g.beginPath(); g.ellipse(wx + a * r, wy + b * r, r * q * 1.2, r * q * 0.62, 0, 0, 7); g.fill(); }
    }
    /* molen */
    const mx = w * 0.7 + bocht * w * 0.2 - s.x * 30, m = Math.min(h * 0.17, 110);
    g.fillStyle = "#4b3b30"; g.beginPath(); g.moveTo(mx - m * 0.2, hor + 2); g.lineTo(mx - m * 0.11, hor - m * 0.72); g.lineTo(mx + m * 0.11, hor - m * 0.72); g.lineTo(mx + m * 0.2, hor + 2); g.fill();
    g.fillStyle = "#2c241f"; g.beginPath(); g.arc(mx, hor - m * 0.72, m * 0.13, Math.PI, 0); g.fill();
    g.save(); g.translate(mx, hor - m * 0.74); g.rotate(tijd * 0.7);
    for (let i = 0; i < 4; i++) { g.rotate(Math.PI / 2); g.fillStyle = "#3a2f28"; g.fillRect(-1.5, 0, 3, m * 0.66); g.fillStyle = "rgba(255,250,236,.92)"; g.fillRect(1.5, m * 0.14, m * 0.11, m * 0.5); }
    g.restore();
    /* weiland en sloten */
    const wei = g.createLinearGradient(0, hor, 0, h);
    wei.addColorStop(0, "#9cc06a"); wei.addColorStop(1, "#3f7d31");
    g.fillStyle = wei; g.fillRect(-20, hor, w + 40, h - hor + 20);
    const strook = (a: number, b: number, kleur: string | ((i: number) => string)) => {
      const n = 46;
      for (let i = 0; i < n; i++) {
        const z1 = 0.9 * (VER * 2) ** ((n - i) / n), z2 = 0.9 * (VER * 2) ** ((n - i - 1) / n);
        const [ax, ay] = punt(a, z1), [bx] = punt(b, z1), [cx, cy] = punt(b, z2), [dx] = punt(a, z2);
        g.fillStyle = typeof kleur === "string" ? kleur : kleur(i);
        g.beginPath(); g.moveTo(ax, ay - 0.6); g.lineTo(bx, ay - 0.6); g.lineTo(cx, cy + 0.6); g.lineTo(dx, cy + 0.6); g.fill();
      }
    };
    strook(-3.4, -2.35, "#7fb4cf"); strook(2.35, 3.4, "#7fb4cf");
    strook(-1.12, 1.12, "#c9bfa8"); strook(-1, 1, "#4c525b");
    strook(-0.95, -0.9, "#f4f4ee"); strook(0.9, 0.95, "#f4f4ee");
    g.fillStyle = "#f4f4ee";
    for (let z = VER - (s.afstand % 2); z > 0.9; z -= 2) {
      const [ax, ay, k1] = punt(0, z), [bx, by, k2] = punt(0, Math.max(0.85, z - 0.9));
      g.beginPath(); g.moveTo(ax - half * 0.022 * k1, ay); g.lineTo(ax + half * 0.022 * k1, ay); g.lineTo(bx + half * 0.022 * k2, by); g.lineTo(bx - half * 0.022 * k2, by); g.fill();
    }
    /* bomen en pionnen, van achter naar voren */
    for (const d of [...s.dingen].sort((a, b) => b.z - a.z)) {
      const [x, y, k] = punt(d.x, d.z), m2 = half * k;
      g.globalAlpha = Math.min(1, (VER - d.z) / 4);
      if (d.soort === "boom") {
        g.fillStyle = "#5d4630"; g.fillRect(x - m2 * 0.045, y - m2 * 0.7, m2 * 0.09, m2 * 0.7);
        for (const [a, b, r, f] of [[0, -1, 0.34, "#3c7330"], [-0.2, -0.86, 0.24, "#467f36"], [0.2, -0.88, 0.25, "#356829"], [0.05, -1.14, 0.22, "#5b9647"]] as const) { g.fillStyle = f; g.beginPath(); g.arc(x + a * m2, y + b * m2, r * m2, 0, 7); g.fill(); }
      } else {
        const b = m2 * 0.13, t = m2 * 0.42;
        g.fillStyle = "rgba(0,0,0,.28)"; g.beginPath(); g.ellipse(x, y, b * 1.6, b * 0.35, 0, 0, 7); g.fill();
        g.fillStyle = "#ff6a00"; g.fillRect(x - b * 1.25, y - b * 0.28, b * 2.5, b * 0.28);
        g.beginPath(); g.moveTo(x - b, y - b * 0.2); g.lineTo(x - b * 0.18, y - t); g.lineTo(x + b * 0.18, y - t); g.lineTo(x + b, y - b * 0.2); g.fill();
        g.fillStyle = "#fff"; g.beginPath(); g.moveTo(x - b * 0.72, y - t * 0.38); g.lineTo(x - b * 0.45, y - t * 0.65); g.lineTo(x + b * 0.45, y - t * 0.65); g.lineTo(x + b * 0.72, y - t * 0.38); g.fill();
      }
      g.globalAlpha = 1;
    }
    /* motorkap en stuur */
    g.fillStyle = "#0b4fd0"; g.beginPath(); g.moveTo(-20, h + 30); g.lineTo(-20, h * 0.93); g.quadraticCurveTo(w / 2, h * 0.79, w + 20, h * 0.93); g.lineTo(w + 20, h + 30); g.fill();
    g.fillStyle = "rgba(255,255,255,.16)"; g.beginPath(); g.moveTo(w * 0.12, h * 0.905); g.quadraticCurveTo(w / 2, h * 0.8, w * 0.88, h * 0.905); g.quadraticCurveTo(w / 2, h * 0.835, w * 0.12, h * 0.905); g.fill();
    const r = Math.min(h * 0.27, w * 0.24);
    g.save(); g.translate(w / 2, h + r * 0.3); g.rotate(Math.max(-1.1, Math.min(1.1, s.stuur * 0.8)));
    g.strokeStyle = "#12161d"; g.lineWidth = r * 0.17; g.beginPath(); g.arc(0, 0, r, 0, 7); g.stroke();
    g.strokeStyle = "#39414d"; g.lineWidth = r * 0.035; g.beginPath(); g.arc(0, 0, r * 1.02, Math.PI * 1.12, Math.PI * 1.88); g.stroke();
    g.fillStyle = "#1c222c"; g.fillRect(-r, -r * 0.1, r * 2, r * 0.22); g.beginPath(); g.arc(0, 0, r * 0.34, 0, 7); g.fill();
    g.fillStyle = "#fff"; g.font = `800 ${r * 0.34}px Sora, sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("L", 0, r * 0.02);
    g.restore();
  });

  const stuur = (x: number) => { spel.current.zelf = true; spel.current.doel = Math.max(-0.82, Math.min(0.82, x)); };
  const knop = "flex h-14 w-14 select-none items-center justify-center rounded-full bg-white text-2xl font-bold text-[#0b1220] shadow-lg transition active:scale-95";
  const totaal = stand.goed + stand.raak;
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#3f7d31]">
      <canvas
        ref={doek}
        tabIndex={0}
        role="img"
        aria-label={t.rijAlt}
        className="absolute inset-0 h-full w-full cursor-ew-resize touch-pan-y focus-visible:outline focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-[#ff7a00]"
        onPointerDown={(e) => { const r = e.currentTarget.getBoundingClientRect(); stuur(((e.clientX - r.left) / r.width - 0.5) * 2.2); }}
        onPointerMove={(e) => { if (e.pointerType !== "mouse" && !e.buttons) return; const r = e.currentTarget.getBoundingClientRect(); stuur(((e.clientX - r.left) / r.width - 0.5) * 2.2); }}
        onKeyDown={(e) => { const k = e.key === "ArrowLeft" ? -1 : e.key === "ArrowRight" ? 1 : 0; if (k) { e.preventDefault(); stuur(spel.current.doel + k * 0.35); } }}
      />
      <div className="font-lato absolute right-4 top-4 rounded-full bg-[#0b1220]/85 px-4 py-2 text-sm font-bold text-white" role="status">
        {totaal === 0 ? t.pionnen : t.stand(stand.goed, stand.raak)}
      </div>
      <div className="absolute inset-x-4 bottom-4 flex justify-between md:hidden">
        <button type="button" className={knop} aria-label={t.links} onClick={() => stuur(spel.current.doel > 0.1 ? 0 : -0.45)}>←</button>
        <button type="button" className={knop} aria-label={t.rechts} onClick={() => stuur(spel.current.doel < -0.1 ? 0 : 0.45)}>→</button>
      </div>
    </div>
  );
}
