"use client";

import { useRef } from "react";
import { gewicht } from "@/lib/stukvuil/getal";
import type { Taal } from "@/lib/stukvuil/model";
import { useGezien } from "./gebruik";
import Zak from "./Zak";

/** Het ding naast het afval achter de schermen. De oppervlakken kloppen met het gewicht. */
export default function Verhouding({ taal, naam, ding, puin }: { taal: Taal; naam: string; ding: number; puin: number }) {
  const ref = useRef<HTMLDivElement>(null), gezien = useGezien(ref);
  const groot = Math.max(ding, puin), d = Math.sqrt(ding / groot), p = Math.sqrt(puin / groot);
  return (
    <div className="sv-verhouding" ref={ref} data-aan={gezien || undefined} key={naam}>
      <figure>
        <div className="sv-zakvak"><Zak kleur="#FF6B1A" style={{ width: `${Math.max(1.6, d * 100)}%` }} /></div>
        <figcaption><b>{gewicht(ding, taal)}</b>{naam}</figcaption>
      </figure>
      <figure>
        <div className="sv-zakvak"><Zak style={{ width: `${Math.max(1.6, p * 100)}%` }} /></div>
        <figcaption><b>{gewicht(puin, taal)}</b>{taal === "nl" ? "afval om het te maken" : "waste to make it"}</figcaption>
      </figure>
    </div>
  );
}
