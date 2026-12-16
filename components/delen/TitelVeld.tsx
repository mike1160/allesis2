"use client";
import { useId } from "react";
import { VELD } from "@/components/delen/stijl";
import { TITEL_MAX } from "@/lib/delen/soorten";

export default function TitelVeld({ label, hulp, waarde, onWaarde, voorbeeld }: { label: string; hulp?: string; waarde: string; onWaarde: (v: string) => void; voorbeeld?: string }) {
  const id = useId();
  return (
    <div className="mb-6">
      <label htmlFor={id} className="font-sora mb-2 block text-lg font-bold text-[#0b1220]">{label}</label>
      {hulp && <p id={`${id}h`} className="font-lato mb-3 leading-relaxed text-slate-600">{hulp}</p>}
      <input id={id} value={waarde} onChange={(e) => onWaarde(e.target.value)} maxLength={TITEL_MAX} placeholder={voorbeeld} autoComplete="off" className={VELD} aria-describedby={hulp ? `${id}h` : undefined} />
    </div>
  );
}
