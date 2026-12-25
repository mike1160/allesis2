// Hulpjes voor de scènes. Elke scène: start(host, taal) → stop(). De host is relatief geplaatst en heeft een hoogte.
export const rustig = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
export const klem = (x, a, b) => Math.max(a, Math.min(b, x));
export const meng = (a, b, t) => a + (b - a) * t;
export const kleur = (a, b, t) => { const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), x = p(a), y = p(b); return `rgb(${x.map((v, i) => Math.round(meng(v, y[i], t))).join(',')})`; };
export function el(tag, cls, ouder, tekst) { const e = document.createElement(tag); if (cls) e.className = cls; if (tekst != null) e.textContent = tekst; ouder?.append(e); return e; }
export function stijl(id, css) { if (document.getElementById(id)) return; const s = el('style', '', document.head, css); s.id = id; }
/** Tekent zolang de host in beeld is. */
export function lus(host, teken) {
  let id = 0, vorige = 0, zicht = false;
  const f = t => { teken(Math.min(.05, vorige ? (t - vorige) / 1000 : .016), t / 1000); vorige = t; id = requestAnimationFrame(f); };
  const zet = () => { cancelAnimationFrame(id); vorige = 0; if (zicht && !document.hidden) id = requestAnimationFrame(f); };
  const io = new IntersectionObserver(([x]) => { zicht = x.isIntersecting; zet(); }); io.observe(host);
  document.addEventListener('visibilitychange', zet);
  return () => { cancelAnimationFrame(id); io.disconnect(); document.removeEventListener('visibilitychange', zet); };
}
export function maat(host, canvas, na) {
  const f = () => { const d = Math.min(2, devicePixelRatio || 1), w = host.clientWidth, h = host.clientHeight; canvas.width = w * d; canvas.height = h * d; na(w, h, d); };
  const ro = new ResizeObserver(f); ro.observe(host); f(); return () => ro.disconnect();
}
export const LOCALE = { nl: 'nl-NL', en: 'en-GB', de: 'de-DE', fr: 'fr-FR', th: 'th-TH' };
