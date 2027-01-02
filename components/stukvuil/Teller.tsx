"use client";

import { useEffect, useRef } from "react";
import type { Taal } from "@/lib/stukvuil/model";

/** Loopt mee sinds de pagina openging. */
export default function Teller({ perSeconde, taal }: { perSeconde: number; taal: Taal }) {
  const el = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const begin = performance.now(), nf = new Intl.NumberFormat(taal === "nl" ? "nl-NL" : "en-GB");
    const toon = () => { if (el.current) el.current.textContent = nf.format(Math.round(((performance.now() - begin) / 1000) * perSeconde)); };
    const id = window.setInterval(toon, 90);
    return () => clearInterval(id);
  }, [perSeconde, taal]);
  return <span ref={el} className="sv-teller" aria-hidden="true">{Math.round(perSeconde)}</span>;
}
