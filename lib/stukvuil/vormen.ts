/* Getekend afval voor op het canvas. Elke vorm past in een cirkel met straal 1. Er zit geen groen in, en dat is expres. */
type C = CanvasRenderingContext2D;
const INKT = "#16141B";
const af = (c: C, kleur: string) => { c.fillStyle = kleur; c.fill(); c.stroke(); };
const rond = (c: C, x: number, y: number, b: number, h: number, r: number, kleur: string) => { c.beginPath(); c.roundRect(x, y, b, h, r); af(c, kleur); };
const lijn = (c: C, ...p: number[]) => { c.beginPath(); c.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); c.stroke(); };
const cirkel = (c: C, x: number, y: number, r: number, kleur: string) => { c.beginPath(); c.arc(x, y, r, 0, 7); af(c, kleur); };

export const VORMEN: { slug: string; maat: number; teken: (c: C) => void }[] = [
  { slug: "blikje-cola", maat: 0.9, teken: (c) => { rond(c, -0.5, -0.86, 1, 1.72, 0.16, "#E23D5B"); rond(c, -0.5, -0.3, 1, 0.55, 0, "#fff"); lijn(c, -0.36, -0.7, 0.36, -0.7); } },
  { slug: "flesje-bronwater", maat: 1.05, teken: (c) => { c.beginPath(); c.moveTo(-0.16, -0.8); c.lineTo(0.16, -0.8); c.quadraticCurveTo(0.16, -0.5, 0.38, -0.35); c.lineTo(0.38, 0.85); c.quadraticCurveTo(0, 1, -0.38, 0.85); c.lineTo(-0.38, -0.35); c.quadraticCurveTo(-0.16, -0.5, -0.16, -0.8); af(c, "#A8DDEB"); rond(c, -0.2, -0.98, 0.4, 0.2, 0.05, "#2F5BFF"); rond(c, -0.38, 0, 0.76, 0.42, 0, "#2F5BFF"); } },
  { slug: "banaan", maat: 1, teken: (c) => { for (const h of [-0.9, 0, 0.9]) { c.save(); c.rotate(h); c.beginPath(); c.moveTo(-0.13, -0.15); c.quadraticCurveTo(-0.34, 0.5, 0, 0.95); c.quadraticCurveTo(0.34, 0.5, 0.13, -0.15); af(c, "#FFD21E"); c.restore(); } rond(c, -0.14, -0.72, 0.28, 0.62, 0.1, "#FFE58A"); } },
  { slug: "pakketje-van-een-webwinkel", maat: 1.2, teken: (c) => { rond(c, -0.78, -0.6, 1.56, 1.25, 0.06, "#D9A766"); rond(c, -0.14, -0.6, 0.28, 1.25, 0, "#F3DDB8"); lijn(c, 0.3, 0.4, 0.62, 0.4); } },
  { slug: "paar-sokken", maat: 0.95, teken: (c) => { c.beginPath(); c.moveTo(-0.45, -0.85); c.lineTo(0.15, -0.85); c.lineTo(0.15, 0.1); c.quadraticCurveTo(0.9, 0.15, 0.85, 0.55); c.quadraticCurveTo(0.8, 0.85, 0.3, 0.82); c.lineTo(-0.2, 0.75); c.quadraticCurveTo(-0.5, 0.65, -0.45, 0.2); c.closePath(); af(c, "#FF6B1A"); rond(c, -0.5, -0.92, 0.7, 0.28, 0.08, "#fff"); } },
  { slug: "smartphone", maat: 0.85, teken: (c) => { rond(c, -0.48, -0.9, 0.96, 1.8, 0.16, INKT); rond(c, -0.38, -0.74, 0.76, 1.44, 0.06, "#7A4BE0"); c.strokeStyle = "#fff"; lijn(c, 0.3, -0.7, -0.05, -0.15, 0.15, 0.05, -0.25, 0.6); c.strokeStyle = INKT; } },
  { slug: "koffie-om-mee-te-nemen", maat: 0.95, teken: (c) => { c.beginPath(); c.moveTo(-0.52, -0.55); c.lineTo(0.52, -0.55); c.lineTo(0.36, 0.9); c.lineTo(-0.36, 0.9); c.closePath(); af(c, "#fff"); rond(c, -0.6, -0.8, 1.2, 0.28, 0.1, INKT); c.beginPath(); c.moveTo(-0.47, -0.1); c.lineTo(0.47, -0.1); c.lineTo(0.41, 0.42); c.lineTo(-0.41, 0.42); c.closePath(); af(c, "#D9A766"); } },
  { slug: "vuilniszak", maat: 1.45, teken: (c) => { c.beginPath(); c.moveTo(-0.14, -0.55); c.quadraticCurveTo(-0.95, -0.3, -0.85, 0.4); c.quadraticCurveTo(-0.75, 0.92, 0, 0.9); c.quadraticCurveTo(0.8, 0.92, 0.86, 0.35); c.quadraticCurveTo(0.9, -0.3, 0.14, -0.55); c.closePath(); af(c, "#2B2833"); c.beginPath(); c.moveTo(-0.1, -0.55); c.lineTo(-0.36, -0.95); c.lineTo(0, -0.78); c.lineTo(0.36, -0.95); c.lineTo(0.1, -0.55); c.closePath(); af(c, "#2B2833"); c.strokeStyle = "#8d8899"; c.beginPath(); c.moveTo(-0.55, 0.05); c.quadraticCurveTo(-0.55, -0.2, -0.3, -0.3); c.stroke(); c.strokeStyle = INKT; } },
  { slug: "set-autobanden", maat: 1.25, teken: (c) => { cirkel(c, 0, 0, 0.95, "#3A3642"); cirkel(c, 0, 0, 0.5, "#A9AFBA"); cirkel(c, 0, 0, 0.16, INKT); for (let i = 0; i < 8; i++) { const h = (i * Math.PI) / 4; c.strokeStyle = "#8d8899"; lijn(c, Math.cos(h) * 0.66, Math.sin(h) * 0.66, Math.cos(h) * 0.84, Math.sin(h) * 0.84); } c.strokeStyle = INKT; } },
  { slug: "appel", maat: 0.8, teken: (c) => { c.beginPath(); c.moveTo(-0.5, -0.6); c.quadraticCurveTo(0, -0.85, 0.5, -0.6); c.quadraticCurveTo(-0.05, 0, 0.5, 0.6); c.quadraticCurveTo(0, 0.85, -0.5, 0.6); c.quadraticCurveTo(0.05, 0, -0.5, -0.6); af(c, "#FFF1D0"); c.beginPath(); c.moveTo(-0.5, -0.6); c.quadraticCurveTo(0, -0.95, 0.5, -0.6); c.quadraticCurveTo(0, -0.4, -0.5, -0.6); af(c, "#E23D5B"); c.beginPath(); c.moveTo(-0.5, 0.6); c.quadraticCurveTo(0, 0.95, 0.5, 0.6); c.quadraticCurveTo(0, 0.4, -0.5, 0.6); af(c, "#E23D5B"); lijn(c, 0, -0.72, 0.1, -1); } },
  { slug: "rol-wc-papier", maat: 0.95, teken: (c) => { c.beginPath(); c.moveTo(0.2, -0.3); c.lineTo(0.9, -0.3); c.lineTo(0.9, 0.95); c.lineTo(0.55, 0.85); c.lineTo(0.2, 0.95); c.closePath(); af(c, "#fff"); cirkel(c, -0.05, -0.1, 0.75, "#fff"); cirkel(c, -0.05, -0.1, 0.26, "#D9A766"); } },
  { slug: "gekookt-ei", maat: 0.7, teken: (c) => { c.beginPath(); c.moveTo(-0.7, 0.05); c.lineTo(-0.42, -0.2); c.lineTo(-0.15, 0.08); c.lineTo(0.12, -0.2); c.lineTo(0.42, 0.06); c.lineTo(0.7, -0.15); c.quadraticCurveTo(0.7, 0.85, 0, 0.9); c.quadraticCurveTo(-0.7, 0.85, -0.7, 0.05); af(c, "#FFE3CC"); } },
  { slug: "fles-wijn", maat: 1.15, teken: (c) => { c.beginPath(); c.moveTo(-0.13, -0.98); c.lineTo(0.13, -0.98); c.lineTo(0.13, -0.45); c.quadraticCurveTo(0.34, -0.3, 0.34, 0); c.lineTo(0.34, 0.95); c.lineTo(-0.34, 0.95); c.lineTo(-0.34, 0); c.quadraticCurveTo(-0.34, -0.3, -0.13, -0.45); c.closePath(); af(c, "#6B1E3A"); rond(c, -0.34, 0.15, 0.68, 0.5, 0, "#FFF1D0"); } },
  { slug: "oplaadkabel", maat: 0.85, teken: (c) => { const w = c.lineWidth; for (const [b, k] of [[w * 3.4, INKT], [w * 1.6, "#fff"]] as const) { c.lineWidth = b; c.strokeStyle = k; c.beginPath(); c.moveTo(-0.7, 0.6); c.bezierCurveTo(-1, -0.9, 0.3, -1, 0.2, 0); c.bezierCurveTo(0.1, 0.9, -0.6, 0.3, 0, -0.1); c.bezierCurveTo(0.5, -0.4, 0.9, 0.1, 0.7, 0.6); c.stroke(); } c.lineWidth = w; c.strokeStyle = INKT; rond(c, 0.55, 0.55, 0.3, 0.38, 0.05, "#fff"); rond(c, -0.85, 0.55, 0.3, 0.38, 0.05, "#fff"); } },
];

/** Losse brokken per materiaal, voor de stapel op een productpagina. */
export function brok(c: C, i: number, kleur: string) {
  c.beginPath();
  const n = 5 + (i % 4);
  for (let k = 0; k < n; k++) { const h = (k / n) * Math.PI * 2, r = 0.82 + 0.2 * Math.sin(i * 7.3 + k * 2.1); c[k ? "lineTo" : "moveTo"](Math.cos(h) * r, Math.sin(h) * r); }
  c.closePath();
  af(c, kleur);
}
