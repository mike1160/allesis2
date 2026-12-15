"use client";
import { useState } from "react";
import Link from "next/link";
import { Copy, Download } from "lucide-react";
import { KNOP, KNOP_STIL, LINK } from "@/components/delen/stijl";
import type { Keuzes } from "@/lib/delen/toestemming";

export type Ontvangst = { code: string; bestaandeCode: boolean };

export default function Klaar({ ontvangst, keuzes, nogEen }: { ontvangst: Ontvangst; keuzes: Keuzes; nogEen: () => void }) {
  const [gekopieerd, setGekopieerd] = useState(false);
  const { code } = ontvangst;

  async function kopieer() {
    try { await navigator.clipboard.writeText(code); setGekopieerd(true); } catch { setGekopieerd(false); }
  }
  const bestand = `data:text/plain;charset=utf-8,${encodeURIComponent(`Intrekcode Allesis Delen: ${code}\n\nHiermee bekijk je je bijdragen of trek je ze in: https://allesis.nl/delen/mijn\nBewaar deze code goed. Wij kunnen hem niet opnieuw geven.\n`)}`;

  return (
    <div>
      <div className="rounded-2xl border-2 border-primary bg-[#F4F8EC] p-5 md:p-7">
        <h3 className="font-sora text-xl font-bold text-[#0b1220]">{ontvangst.bestaandeCode ? "Toegevoegd aan je intrekcode" : "Bewaar je intrekcode"}</h3>
        <p className="font-mono mt-3 select-all break-words text-[clamp(1.35rem,5.5vw,2rem)] font-bold tracking-wider text-[#0b1220]">{code}</p>
        <p className="font-lato mt-3 leading-relaxed text-slate-700">
          Hiermee bekijk je je bijdrage of trek je hem in. We weten niet wie je bent en bewaren de code zelf niet, dus we kunnen hem niet opnieuw sturen.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <button type="button" onClick={kopieer} className={KNOP_STIL}><Copy className="h-4 w-4" aria-hidden />{gekopieerd ? "Gekopieerd" : "Kopieer"}</button>
          <a href={bestand} download="intrekcode-allesis-delen.txt" className={KNOP_STIL}><Download className="h-4 w-4" aria-hidden />Bewaar als bestand</a>
        </div>
        <p className="sr-only" role="status">{gekopieerd ? "Intrekcode gekopieerd" : ""}</p>
      </div>

      <h3 className="font-sora mt-10 text-xl font-bold text-[#0b1220]">Wat er nu gebeurt</h3>
      <p className="font-lato mt-2 text-lg leading-relaxed text-slate-700">
        Iemand van ons leest je tekst. {keuzes.openbaar ? "Is hij goed, dan verschijnt hij op Allesis Delen." : "Hij komt niet op de site, want daar koos je niet voor."}{" "}
        {keuzes.ai_licentie ? "Je gaf ook toestemming voor de AI-licentie. Bedenk je je, dan zet je dat uit met je code." : "Zonder AI-vinkje is je bijdrage net zo welkom. We gebruiken hem dan ook echt niet voor een dataset."}
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <button type="button" onClick={nogEen} className={KNOP}>Nog iets delen</button>
        <Link href="/delen" className={KNOP_STIL}>Lees wat anderen deelden</Link>
      </div>
      <p className="font-lato mt-6"><Link href="/delen/mijn" className={LINK}>Naar mijn bijdragen</Link></p>
    </div>
  );
}
