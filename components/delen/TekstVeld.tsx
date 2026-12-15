"use client";
import { useDeferredValue, useId, useMemo, type Ref } from "react";
import ZorgKaart from "@/components/delen/ZorgKaart";
import { VELD } from "@/components/delen/stijl";
import { BIJZONDER_UITLEG, zoekBijzonder } from "@/lib/delen/bijzonder";
import { PII_UITLEG, zoekPii } from "@/lib/delen/pii";
import { heeftZorgsignaal } from "@/lib/delen/zorgsignaal";

type Props = {
  label: string; waarde: string; onWaarde: (v: string) => void;
  hulp?: string; min?: number; max: number; rijen?: number; voorbeeld?: string; veldRef?: Ref<HTMLTextAreaElement>; labelVerborgen?: boolean;
};

/** Tekstvak met teller en meteen een seintje als er iets herkenbaars in staat. Die controle gebeurt in de browser. */
export default function TekstVeld({ label, waarde, onWaarde, hulp, min = 0, max, rijen = 5, voorbeeld, veldRef, labelVerborgen }: Props) {
  const id = useId();
  const traag = useDeferredValue(waarde);
  const { pii, gevoelig, zorg } = useMemo(() => ({ pii: zoekPii(traag), gevoelig: zoekBijzonder(traag).length > 0, zorg: heeftZorgsignaal(traag) }), [traag]);
  const lengte = waarde.trim().length;
  const teLang = lengte > max;
  const soorten = [...new Map(pii.map((p) => [p.soort, p])).values()];

  return (
    <div>
      <label htmlFor={id} className={labelVerborgen ? "sr-only" : "font-sora mb-2 block text-lg font-bold text-[#0b1220]"}>{label}</label>
      {hulp && <p id={`${id}h`} className="font-lato mb-3 leading-relaxed text-slate-600">{hulp}</p>}
      <textarea ref={veldRef} id={id} value={waarde} onChange={(e) => onWaarde(e.target.value)} rows={rijen} placeholder={voorbeeld} autoComplete="off" spellCheck lang="nl" className={VELD}
        aria-describedby={`${hulp ? `${id}h ` : ""}${id}t ${id}m`} aria-invalid={teLang || pii.some((p) => p.hard) || undefined} />
      <p id={`${id}t`} className={`font-lato mt-1.5 text-right text-sm tabular-nums ${teLang ? "font-bold text-red-700" : "text-slate-600"}`}>
        {lengte < min ? `${lengte} tekens, nog ${min - lengte} te gaan` : teLang ? `${lengte - max} tekens te lang` : `Nog ${max - lengte} tekens over`}
      </p>
      <div id={`${id}m`} aria-live="polite" className="space-y-3">
        {soorten.map((p) => (
          <p key={p.soort} className={`font-lato mt-3 rounded-xl border px-4 py-3 leading-relaxed ${p.hard ? "border-red-300 bg-red-50 text-red-900" : "border-amber-300 bg-amber-50 text-amber-950"}`}>
            {PII_UITLEG[p.soort]} <span className="break-words font-bold">({p.tekst})</span>
          </p>
        ))}
        {gevoelig && !zorg && <p className="font-lato mt-3 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 leading-relaxed text-amber-950">{BIJZONDER_UITLEG}</p>}
        {zorg && <div className="mt-3"><ZorgKaart kort /></div>}
      </div>
    </div>
  );
}
