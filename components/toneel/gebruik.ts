"use client";
import { useEffect, type RefObject } from "react";

/** Roept `teken(dt, tijd)` aan zolang het element in beeld is. Buiten beeld en in een verborgen tabblad staat alles stil. */
export function useLus(el: RefObject<HTMLElement | null>, teken: (dt: number, tijd: number) => void, deps: unknown[] = []) {
  useEffect(() => {
    const e = el.current;
    if (!e) return;
    let id = 0, vorige = 0, zichtbaar = false;
    const lus = (t: number) => {
      teken(Math.min(0.05, vorige ? (t - vorige) / 1000 : 0.016), t / 1000);
      vorige = t;
      id = requestAnimationFrame(lus);
    };
    const zet = () => {
      cancelAnimationFrame(id);
      vorige = 0;
      if (zichtbaar && !document.hidden) id = requestAnimationFrame(lus);
    };
    const kijker = new IntersectionObserver(([x]) => { zichtbaar = x.isIntersecting; zet(); });
    kijker.observe(e);
    document.addEventListener("visibilitychange", zet);
    return () => { cancelAnimationFrame(id); kijker.disconnect(); document.removeEventListener("visibilitychange", zet); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

export const weinigBeweging = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
