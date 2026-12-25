"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { REGEL_TEKST, type ToneelTaal } from "@/lib/toneel-teksten";

const NL = { klaar: "U bent klaar voor 2027", geteld: (n: number, t: number) => `${n} van ${t} geregeld`, bewaar: "Uw vinkjes blijven in dit scherm. Wij slaan niets op." };

export default function Checklist({ punten, taal = "nl" }: { punten: string[]; taal?: ToneelTaal }) {
  const [aan, setAan] = useState<boolean[]>(() => punten.map(() => false));
  const t = taal === "nl" ? NL : REGEL_TEKST[taal];
  const n = aan.filter(Boolean).length;
  return (
    <div>
      <div className="flex items-end justify-between gap-4" role="status">
        <p className="font-sora text-xl font-bold text-[#0b1220]">{n === punten.length ? t.klaar : t.geteld(n, punten.length)}</p>
      </div>
      <div className="mt-3 h-3 overflow-hidden rounded-full bg-slate-200" aria-hidden>
        <div className="h-full origin-left rounded-full bg-actie transition-transform duration-500" style={{ transform: `scaleX(${n / punten.length})` }} />
      </div>
      <ul className="mt-6 divide-y divide-slate-200 border-y border-slate-200">
        {punten.map((p, i) => (
          <li key={p}>
            <label className="font-lato flex min-h-[60px] cursor-pointer items-center gap-4 py-3 text-lg text-[#0b1220]">
              <input type="checkbox" className="peer sr-only" checked={aan[i]} onChange={() => setAan((a) => a.map((x, j) => (j === i ? !x : x)))} />
              <span aria-hidden className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border-2 transition peer-focus-visible:ring-4 peer-focus-visible:ring-primary/40 ${aan[i] ? "border-primary bg-primary text-white" : "border-slate-400 bg-white text-transparent"}`}>
                <Check className="h-5 w-5" strokeWidth={3} />
              </span>
              <span className={aan[i] ? "text-slate-500 line-through decoration-2" : ""}>{p}</span>
            </label>
          </li>
        ))}
      </ul>
      <p className="font-lato mt-3 text-sm text-slate-600">{t.bewaar}</p>
    </div>
  );
}
