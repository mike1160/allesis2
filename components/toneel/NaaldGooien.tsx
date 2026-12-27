"use client";

import { useRef, useState, type PointerEvent } from "react";
import { useLus, weinigBeweging } from "./gebruik";

/** Punten op de rug, in maten van de tekening (x: -1..1 vanaf het midden, y: 0..1 van nek tot heup). */
const PUNTEN = [
  { naam: "Dazhui", zh: "大椎", x: 0, y: 0.24 },
  { naam: "Jianjing", zh: "肩井", x: -0.42, y: 0.29 },
  { naam: "Feishu", zh: "肺俞", x: 0.16, y: 0.4 },
  { naam: "Xinshu", zh: "心俞", x: -0.16, y: 0.5 },
  { naam: "Shenshu", zh: "肾俞", x: 0.24, y: 0.69 },
  { naam: "Mingmen", zh: "命门", x: 0, y: 0.79 },
];

/** Een naald: van (vx,vy) naar (x,y); t loopt van 0 tot 1, daarna trilt hij na. */
type Naald = { x: number; y: number; vx: number; vy: number; t: number; na: number; punt: number };
type Warmte = { x: number; y: number; leven: number };

/** Gooi naalden naar de acupunctuurpunten, of zet massage aan en veeg de rug warm. */
export default function NaaldGooien() {
  const doek = useRef<HTMLCanvasElement>(null);
  const spel = useRef({ naalden: [] as Naald[], raak: new Set<number>(), warmte: [] as Warmte[], zelf: false, wacht: 1.2, klaar: 0, maat: { cx: 0, top: 0, b: 1, h: 1, w: 1, hoog: 1 } });
  const [massage, setMassage] = useState(false);
  const [melding, setMelding] = useState("Raak het juiste punt");
  const [aantal, setAantal] = useState(0);

  const plek = (i: number) => { const m = spel.current.maat; return [m.cx + PUNTEN[i].x * m.b, m.top + PUNTEN[i].y * m.h] as const; };

  const gooi = (x: number, y: number) => {
    const s = spel.current, m = s.maat;
    let punt = -1, best = Math.max(26, m.b * 0.13);
    PUNTEN.forEach((_, i) => { const [px, py] = plek(i); const d = Math.hypot(px - x, py - y); if (d < best && !s.raak.has(i)) { best = d; punt = i; } });
    const [dx, dy] = punt >= 0 ? plek(punt) : [x, y];
    s.naalden.push({ x: dx, y: dy, vx: m.w * (dx < m.cx ? 0.06 : 0.94), vy: m.hoog * 0.96, t: 0, na: 0, punt });
    if (s.naalden.length > 24) s.naalden.shift();
  };

  const volgende = () => PUNTEN.findIndex((_, i) => !spel.current.raak.has(i) && !spel.current.naalden.some((n) => n.punt === i));
  const opnieuw = () => { const s = spel.current; s.naalden = []; s.raak.clear(); s.klaar = 0; setAantal(0); setMelding("Raak het juiste punt"); };
  const gooiVolgende = () => { spel.current.zelf = true; let i = volgende(); if (i < 0) { opnieuw(); i = 0; } gooi(...plek(i)); };

  useLus(doek, (dt, tijd) => {
    const c = doek.current!, s = spel.current, dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = c.clientWidth, h = c.clientHeight;
    if (!w || !h) return;
    if (c.width !== Math.round(w * dpr) || c.height !== Math.round(h * dpr)) { c.width = Math.round(w * dpr); c.height = Math.round(h * dpr); }
    const b = Math.min(w * 0.36, h * 0.42), top = h * 0.1, H = h * 0.86, cx = w / 2;
    s.maat = { cx, top, b, h: H, w, hoog: h };
    const rustig = weinigBeweging();

    /* zolang niemand meedoet, gooit de scène zelf */
    if (!s.zelf && !rustig && !massage) {
      s.wacht -= dt;
      if (s.wacht <= 0) { const i = volgende(); if (i >= 0) { gooi(...plek(i)); s.wacht = 1.1; } else { s.klaar += 1; s.wacht = 1; if (s.klaar > 2) opnieuw(); } }
    }

    const g = c.getContext("2d")!;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);

    /* kamer: warme wand, ronde maanpoort, bamboe */
    const wand = g.createLinearGradient(0, 0, 0, h);
    wand.addColorStop(0, "#5c1512"); wand.addColorStop(1, "#2a0b0a");
    g.fillStyle = wand; g.fillRect(0, 0, w, h);
    g.strokeStyle = "rgba(232,190,110,.35)"; g.lineWidth = 10;
    g.beginPath(); g.arc(cx, h * 0.48, Math.min(w * 0.46, h * 0.47), 0, 7); g.stroke();
    g.lineWidth = 2; g.beginPath(); g.arc(cx, h * 0.48, Math.min(w * 0.46, h * 0.47) - 14, 0, 7); g.stroke();
    for (const [bx, k] of [[w * 0.05, 1], [w * 0.11, -1], [w * 0.91, 1], [w * 0.97, -1]] as const) {
      const zwaai = rustig ? 0 : Math.sin(tijd * 0.7 + bx) * 4;
      g.strokeStyle = "#3f6b3a"; g.lineWidth = 7; g.beginPath(); g.moveTo(bx, h); g.quadraticCurveTo(bx, h * 0.5, bx + zwaai, h * 0.08); g.stroke();
      g.fillStyle = "#4f8246";
      for (let i = 0; i < 6; i++) { const ly = h * (0.14 + i * 0.12); g.beginPath(); g.ellipse(bx + zwaai * (1 - i / 6) + k * 20, ly, 24, 6, k * -0.5, 0, 7); g.fill(); }
    }
    g.fillStyle = "rgba(247,222,170,.5)"; g.textAlign = "center"; g.textBaseline = "middle";
    g.font = `700 ${Math.max(22, h * 0.055)}px "Noto Serif SC", "Songti SC", serif`;
    if (w > 640) { [..."针灸推拿"].forEach((t, i) => g.fillText(t, cx - b * 1.55, h * 0.26 + i * h * 0.1)); [..."东方医学"].forEach((t, i) => g.fillText(t, cx + b * 1.55, h * 0.26 + i * h * 0.1)); }

    /* de rug */
    const huid = g.createLinearGradient(cx - b, 0, cx + b, 0);
    huid.addColorStop(0, "#c98f68"); huid.addColorStop(0.5, "#eebd93"); huid.addColorStop(1, "#c98f68");
    g.fillStyle = huid;
    g.beginPath();
    g.moveTo(cx - b * 0.17, top + H * 0.08);
    g.bezierCurveTo(cx - b * 0.2, top + H * 0.22, cx - b * 0.55, top + H * 0.22, cx - b * 0.9, top + H * 0.34);
    g.bezierCurveTo(cx - b * 1.05, top + H * 0.5, cx - b * 0.72, top + H * 0.55, cx - b * 0.5, top + H * 0.72);
    g.bezierCurveTo(cx - b * 0.48, top + H * 0.82, cx - b * 0.66, top + H * 0.9, cx - b * 0.66, h);
    g.lineTo(cx + b * 0.66, h);
    g.bezierCurveTo(cx + b * 0.66, top + H * 0.9, cx + b * 0.48, top + H * 0.82, cx + b * 0.5, top + H * 0.72);
    g.bezierCurveTo(cx + b * 0.72, top + H * 0.55, cx + b * 1.05, top + H * 0.5, cx + b * 0.9, top + H * 0.34);
    g.bezierCurveTo(cx + b * 0.55, top + H * 0.22, cx + b * 0.2, top + H * 0.22, cx + b * 0.17, top + H * 0.08);
    g.fill();
    g.save(); g.clip();
    /* massage: warme sporen */
    for (const v of s.warmte) {
      v.leven -= dt * 0.55;
      const r = b * 0.26, gloed = g.createRadialGradient(v.x, v.y, 0, v.x, v.y, r);
      gloed.addColorStop(0, `rgba(255,120,40,${Math.max(0, v.leven) * 0.28})`); gloed.addColorStop(1, "rgba(255,120,40,0)");
      g.fillStyle = gloed; g.fillRect(v.x - r, v.y - r, r * 2, r * 2);
    }
    s.warmte = s.warmte.filter((v) => v.leven > 0);
    g.restore();
    g.strokeStyle = "rgba(130,70,40,.4)"; g.lineWidth = 2.5;
    g.beginPath(); g.moveTo(cx, top + H * 0.2); g.quadraticCurveTo(cx - 3, top + H * 0.55, cx, top + H * 0.86); g.stroke();
    for (const k of [-1, 1]) { g.beginPath(); g.moveTo(cx + k * b * 0.2, top + H * 0.34); g.quadraticCurveTo(cx + k * b * 0.55, top + H * 0.4, cx + k * b * 0.3, top + H * 0.54); g.stroke(); }
    /* hoofd met knot en handdoek */
    g.fillStyle = "#1d130f";
    g.beginPath(); g.ellipse(cx, top + H * 0.05, b * 0.23, H * 0.09, 0, 0, 7); g.fill();
    g.beginPath(); g.arc(cx, top - H * 0.035, b * 0.1, 0, 7); g.fill();
    g.fillStyle = "#f4efe4"; g.fillRect(cx - b * 0.72, top + H * 0.87, b * 1.44, h);
    g.fillStyle = "#d8cfbd"; g.fillRect(cx - b * 0.72, top + H * 0.87, b * 1.44, 8);

    /* punten */
    const klein = w < 640;
    PUNTEN.forEach((p, i) => {
      const [x, y] = plek(i), raak = s.raak.has(i);
      const puls = rustig ? 0 : (Math.sin(tijd * 3 + i) + 1) / 2;
      if (!raak) { g.strokeStyle = `rgba(140,20,20,${0.75 - puls * 0.45})`; g.lineWidth = 2; g.beginPath(); g.arc(x, y, 9 + puls * 6, 0, 7); g.stroke(); }
      g.fillStyle = raak ? "#f6c453" : "#9c1c1c"; g.beginPath(); g.arc(x, y, 5, 0, 7); g.fill();
      /* naam onder het punt: de naald steekt er naar boven uit */
      g.textAlign = "center";
      g.font = `700 ${klein ? 12 : 14}px Lato, "Noto Sans SC", sans-serif`; g.fillStyle = "#3a140c";
      g.fillText(klein ? p.zh : `${p.zh} ${p.naam}`, x, y + 24);
    });

    /* naalden */
    for (const n of s.naalden) {
      const bezig = n.t < 1;
      if (bezig) {
        n.t = Math.min(1, n.t + dt * (rustig ? 10 : 2.4));
        if (n.t === 1 && n.punt >= 0 && !s.raak.has(n.punt)) {
          s.raak.add(n.punt);
          if (s.zelf) { setAantal(s.raak.size); setMelding(s.raak.size === PUNTEN.length ? "Alle punten geraakt! 太好了" : `Raak: ${PUNTEN[n.punt].zh} ${PUNTEN[n.punt].naam}`); }
        } else if (n.t === 1 && n.punt < 0 && s.zelf) setMelding("Net naast het punt");
      } else n.na += dt;
      if (n.punt < 0 && n.na > 0.9) continue;
      const t = n.t, x = n.vx + (n.x - n.vx) * t, y = n.vy + (n.y - n.vy) * t - Math.sin(t * Math.PI) * h * 0.22;
      const aankomst = Math.atan2(n.y - n.vy + h * 0.22 * Math.PI, n.x - n.vx);
      const vlucht = Math.atan2(n.y - n.vy - Math.cos(t * Math.PI) * h * 0.22 * Math.PI, n.x - n.vx);
      const hoek = bezig ? vlucht : aankomst + (rustig ? 0 : Math.sin(n.na * 34) * 0.16 * Math.exp(-n.na * 4));
      const L = Math.max(46, b * 0.32);
      g.save(); g.translate(x, y); g.rotate(hoek);
      g.globalAlpha = n.punt < 0 && !bezig ? Math.max(0, 1 - n.na / 0.9) : 1;
      g.strokeStyle = "#eef2f6"; g.lineWidth = 1.8; g.beginPath(); g.moveTo(0, 0); g.lineTo(-L * 0.68, 0); g.stroke();
      g.strokeStyle = "#c98a2b"; g.lineWidth = 5; g.beginPath(); g.moveTo(-L * 0.68, 0); g.lineTo(-L, 0); g.stroke();
      g.strokeStyle = "#f6d58a"; g.lineWidth = 1;
      for (let k = 0.72; k < 1; k += 0.06) { g.beginPath(); g.moveTo(-L * k, -2.5); g.lineTo(-L * k, 2.5); g.stroke(); }
      g.restore(); g.globalAlpha = 1;
      if (!bezig && n.punt >= 0 && n.na < 0.7) { g.strokeStyle = `rgba(246,196,83,${1 - n.na / 0.7})`; g.lineWidth = 3; g.beginPath(); g.arc(n.x, n.y, 8 + n.na * 55, 0, 7); g.stroke(); }
    }
    s.naalden = s.naalden.filter((n) => n.punt >= 0 || n.na <= 0.9);
  }, [massage]);

  const positie = (e: PointerEvent<HTMLCanvasElement>) => { const r = e.currentTarget.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top] as const; };
  const warm = (x: number, y: number) => { const s = spel.current; s.warmte.push({ x, y, leven: 1 }); if (s.warmte.length > 90) s.warmte.shift(); };
  const knop = "font-lato min-h-[48px] rounded-full px-5 text-sm font-bold text-[#0b1220] shadow-lg transition active:scale-95";

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#2a0b0a]">
      <canvas
        ref={doek}
        tabIndex={0}
        role="img"
        aria-label="Een rug met zes acupunctuurpunten. Klik op een punt om er een naald naartoe te gooien, of gebruik de spatiebalk."
        className={`absolute inset-0 h-full w-full focus-visible:outline focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-[#ff7a00] ${massage ? "cursor-grab touch-none" : "cursor-crosshair touch-manipulation"}`}
        onClick={(e) => {
          if (massage) return;
          const s = spel.current;
          if (s.raak.size === PUNTEN.length || !s.zelf) opnieuw();
          s.zelf = true;
          const r = e.currentTarget.getBoundingClientRect();
          gooi(e.clientX - r.left, e.clientY - r.top);
        }}
        onPointerDown={(e) => { if (massage) warm(...positie(e)); }}
        onPointerMove={(e) => { if (massage && (e.pointerType === "mouse" || e.buttons)) warm(...positie(e)); }}
        onKeyDown={(e) => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); if (massage) { const m = spel.current.maat; warm(m.cx + (Math.random() - 0.5) * m.b, m.top + m.h * (0.3 + Math.random() * 0.45)); } else gooiVolgende(); } }}
      />
      <div className="font-lato absolute left-4 top-4 max-w-[70%] rounded-full bg-[#0b1220]/85 px-4 py-2 text-sm font-bold text-white" role="status">
        {massage ? "Veeg over de rug 推拿" : aantal ? `${melding} · ${aantal}/${PUNTEN.length}` : melding}
      </div>
      <div className="absolute inset-x-4 bottom-4 flex flex-wrap justify-center gap-2">
        <button type="button" className={`${knop} bg-actie`} onClick={() => { setMassage(false); gooiVolgende(); }}>Gooi een naald</button>
        <button type="button" className={`${knop} ${massage ? "bg-[#f6c453]" : "bg-white"}`} aria-pressed={massage} onClick={() => { spel.current.zelf = true; setMassage(!massage); }}>Massage</button>
        <button type="button" className={`${knop} bg-white`} onClick={() => { spel.current.zelf = true; opnieuw(); }}>Opnieuw</button>
      </div>
    </div>
  );
}
