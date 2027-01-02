"use client";

import { useEffect, useState, useSyncExternalStore, type RefObject } from "react";

/** 0 als het blok net vastplakt bovenin beeld, 1 als het weer loslaat. */
export function useVoortgang(ref: RefObject<HTMLElement | null>) {
  const [v, zet] = useState(0);
  useEffect(() => {
    let frame = 0;
    const meet = () => {
      frame = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect(), ruimte = r.height - window.innerHeight;
      zet(ruimte > 0 ? Math.min(1, Math.max(0, -r.top / ruimte)) : 0);
    };
    const vraag = () => { if (!frame) frame = requestAnimationFrame(meet); };
    vraag();
    window.addEventListener("scroll", vraag, { passive: true });
    window.addEventListener("resize", vraag);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", vraag); window.removeEventListener("resize", vraag); };
  }, [ref]);
  return v;
}

/** True zodra het blok voor het eerst in beeld komt. */
export function useGezien(ref: RefObject<HTMLElement | null>, marge = "-15% 0px") {
  const [gezien, zet] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { zet(true); io.disconnect(); } }, { rootMargin: marge });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, marge]);
  return gezien;
}

const RUSTIG = "(prefers-reduced-motion: reduce)";
export const useRustig = () =>
  useSyncExternalStore((f) => { const m = window.matchMedia(RUSTIG); m.addEventListener("change", f); return () => m.removeEventListener("change", f); }, () => window.matchMedia(RUSTIG).matches, () => false);
