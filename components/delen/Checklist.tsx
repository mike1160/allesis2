"use client";
import { useDeferredValue, useMemo } from "react";
import { Check, CircleAlert } from "lucide-react";
import { zoekPii } from "@/lib/delen/pii";

/** Staat naast het formulier en kijkt live mee. De vierde regel verandert als er iets herkenbaars in de tekst staat. */
export default function Checklist({ tekst = "", className = "" }: { tekst?: string; className?: string }) {
  const traag = useDeferredValue(tekst);
  const gevonden = useMemo(() => zoekPii(traag).length, [traag]);
  const regels = ["Geen naam nodig", "Geen e-mail nodig", "Jij kiest wie het mag gebruiken"];
  return (
    <ul className={`font-lato flex flex-wrap gap-x-6 gap-y-2 text-[15px] text-slate-700 ${className}`} aria-label="Goed om te weten">
      {regels.map((r) => <li key={r} className="flex items-center gap-2"><Check className="h-4 w-4 shrink-0 text-primary" aria-hidden />{r}</li>)}
      {traag.trim() && (
        <li className={`flex items-center gap-2 ${gevonden ? "font-bold text-amber-900" : ""}`}>
          {gevonden ? <CircleAlert className="h-4 w-4 shrink-0 text-amber-700" aria-hidden /> : <Check className="h-4 w-4 shrink-0 text-primary" aria-hidden />}
          {gevonden ? "Kijk even naar de melding bij je tekst" : "Geen adres, nummer of naam gevonden"}
        </li>
      )}
    </ul>
  );
}
