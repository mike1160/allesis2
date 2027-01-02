"use client";

import { useState } from "react";
import { heel, rond } from "@/lib/stukvuil/getal";
import type { Taal } from "@/lib/stukvuil/model";

/** Hoeveel heb jij al op je geweten? */
export default function Leeftijd({ taal, poep, plas }: { taal: Taal; poep: number; plas: number }) {
  const [j, zet] = useState(38), dagen = j * 365.25, kg = (dagen * poep) / 1000, liter = dagen * plas, nl = taal === "nl";
  const auto = kg / 1355, bad = liter / 130;
  return (
    <div className="sv-leeftijd">
      <label htmlFor="sv-jaar">{nl ? "Ik ben" : "I am"} <output htmlFor="sv-jaar">{j}</output> {nl ? "jaar" : "years old"}</label>
      <input id="sv-jaar" type="range" min={1} max={100} value={j} onChange={(e) => zet(Number(e.target.value))} />
      <dl>
        <div><dt>{nl ? "Grote boodschappen" : "Number twos"}</dt><dd>{heel(kg, taal)} kg</dd><p>{auto >= 0.95 ? (nl ? `Dat is ongeveer ${rond(auto, taal)} keer een gezinsauto.` : `About ${rond(auto, taal)} family cars' worth.`) : nl ? "Nog geen hele gezinsauto. Het komt." : "Not yet a whole family car. Give it time."}</p></div>
        <div><dt>{nl ? "Kleine boodschappen" : "Number ones"}</dt><dd>{heel(liter, taal)} liter</dd><p>{nl ? `Goed voor ${heel(bad, taal)} badkuipen. Niet doen.` : `Enough for ${heel(bad, taal)} bathtubs. Please do not.`}</p></div>
      </dl>
    </div>
  );
}
