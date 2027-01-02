"use client";

import { useState } from "react";
import { kilo, rond } from "@/lib/stukvuil/getal";
import type { Taal } from "@/lib/stukvuil/model";

export type Zet = { id: string; naam: string; rook: number; euro?: number; uitleg: string };
const T = {
  nl: { stap1: "Gok eerst. Welke van deze zes scheelt de meeste rook?", jij: "Jouw gok", juist: "Goed gegokt. Dat lukt bijna niemand.", mis: (g: string, e: string, f: string) => `Jij koos ${g}. ${e} scheelt ${f} keer zoveel.`, per: "per jaar", opnieuw: "Opnieuw gokken", ongeveer: "en ongeveer" },
  en: { stap1: "Guess first. Which of these six saves the most smoke?", jij: "Your guess", juist: "Good guess. Hardly anyone gets this.", mis: (g: string, e: string, f: string) => `You picked ${g}. ${e} saves ${f} times as much.`, per: "a year", opnieuw: "Guess again", ongeveer: "and about" },
};
const klein = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

/** Eerst gokken, dan de echte volgorde. */
export default function Winst({ taal, zetten }: { taal: Taal; zetten: Zet[] }) {
  const t = T[taal], [gok, kies] = useState<string | null>(null);
  const rij = [...zetten].sort((a, b) => b.rook - a.rook), top = rij[0], mijn = zetten.find((z) => z.id === gok);
  if (!mijn) return (
    <div className="sv-winst"><p className="sv-spel-vraag">{t.stap1}</p><div className="sv-gok">{zetten.map((z) => <button type="button" key={z.id} onClick={() => kies(z.id)}>{z.naam}</button>)}</div></div>
  );
  return (
    <div className="sv-winst">
      <p className="sv-spel-vraag" role="status">{mijn.id === top.id ? t.juist : t.mis(klein(mijn.naam), top.naam, rond(top.rook / mijn.rook, taal))}</p>
      <ol>
        {rij.map((z) => (
          <li key={z.id} data-gok={z.id === gok || undefined}>
            <h3>{z.naam}{z.id === gok && <em>{t.jij}</em>}</h3>
            <div className="sv-balk"><i style={{ "--w": `${Math.max(0.5, (z.rook / top.rook) * 100)}%` } as React.CSSProperties} /></div>
            <p className="sv-winst-kg"><b>{kilo(z.rook, taal)}</b> {t.per}{z.euro ? ` ${t.ongeveer} € ${z.euro}` : ""}</p>
            <p>{z.uitleg}</p>
          </li>
        ))}
      </ol>
      <button type="button" className="sv-knop" onClick={() => kies(null)}>{t.opnieuw}</button>
    </div>
  );
}
