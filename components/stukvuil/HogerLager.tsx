"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { kilo, rond } from "@/lib/stukvuil/getal";
import { productPad } from "@/lib/stukvuil/paden";
import type { Taal } from "@/lib/stukvuil/model";

export type Kaart = { s: string; n: string; z: string; r: number };
const T = {
  nl: {
    vraag: "Waar komt de meeste rook bij vrij?", goed: ["Klopt.", "Je hebt hier duidelijk een neus voor.", "Goed. Verdacht goed.", "Juist. Vertel het op een verjaardag."], fout: ["Nee. En je wist het zo zeker.", "Mis. Niemand heeft dit goed.", "Fout, maar met overtuiging.", "Helaas. De ander."],
    reeks: "Op rij goed", best: "Record", door: "Volgende twee", keer: (a: string) => `Scheelt een factor ${a}.`, begin: "Kies er een. Maken, inpakken en gebruiken tellen mee.",
  },
  en: {
    vraag: "Which one makes more smoke?", goed: ["Correct.", "You clearly have a nose for this.", "Right. Suspiciously right.", "Yes. Use it at a party."], fout: ["No. And you were so sure.", "Wrong. Nobody gets this one.", "Wrong, but with conviction.", "Sadly not. The other one."],
    reeks: "In a row", best: "Best", door: "Next two", keer: (a: string) => `That is a factor of ${a}.`, begin: "Pick one. Making, packing and using all count.",
  },
};

export default function HogerLager({ taal, kaarten }: { taal: Taal; kaarten: Kaart[] }) {
  const t = T[taal];
  const [paar, zetPaar] = useState<[Kaart, Kaart]>([kaarten[0], kaarten[1]]);
  const [keus, kies] = useState<number | null>(null);
  const [reeks, zetReeks] = useState(0), [best, zetBest] = useState(0), [ronde, zetRonde] = useState(0);
  const winnaar = paar[0].r >= paar[1].r ? 0 : 1;

  useEffect(() => { const f = requestAnimationFrame(() => zetBest(Number(localStorage.getItem("sv-record") || 0))); return () => cancelAnimationFrame(f); }, []);

  const volgende = () => {
    let a: Kaart, b: Kaart, poging = 0;
    do { a = kaarten[Math.floor(Math.random() * kaarten.length)]; b = kaarten[Math.floor(Math.random() * kaarten.length)]; poging++; }
    // Niet te dicht bij elkaar (dan is het gokken) en niet te ver uit elkaar (dan is het flauw).
    while (poging < 200 && (a.s === b.s || Math.max(a.r, b.r) / Math.min(a.r, b.r) < 1.6 || Math.max(a.r, b.r) / Math.min(a.r, b.r) > 60));
    zetPaar([a, b]); kies(null); zetRonde(ronde + 1);
  };
  const klik = (i: number) => {
    if (keus !== null) return;
    kies(i);
    if (i === winnaar) { const n = reeks + 1; zetReeks(n); if (n > best) { zetBest(n); localStorage.setItem("sv-record", String(n)); } } else zetReeks(0);
  };
  const goed = keus === winnaar;
  return (
    <div className="sv-spel">
      <p className="sv-spel-vraag">{t.vraag}</p>
      <div className="sv-spel-paar" key={ronde}>
        {paar.map((k, i) => (
          <button key={k.s} type="button" onClick={() => klik(i)} aria-disabled={keus !== null} data-uit={keus === null ? undefined : i === winnaar ? "meer" : "minder"}>
            <span className="sv-spel-naam">{k.n}</span>
            {keus !== null && <span className="sv-spel-rook">{kilo(k.r, taal)}</span>}
          </button>
        ))}
      </div>
      <div className="sv-spel-uitslag" aria-live="polite">
        {keus === null ? <p>{t.begin}</p> : (
          <>
            <p><b>{(goed ? t.goed : t.fout)[ronde % 4]}</b> {t.keer(rond(paar[winnaar].r / paar[1 - winnaar].r, taal))} <Link href={productPad(paar[winnaar].s, taal)}>{paar[winnaar].n}</Link>: {paar[winnaar].z}</p>
            <button type="button" className="sv-knop" onClick={volgende}>{t.door}</button>
          </>
        )}
      </div>
      <p className="sv-klein">{t.reeks}: {reeks}. {t.best}: {best}.</p>
    </div>
  );
}
