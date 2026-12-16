"use client";
import { useState } from "react";
import Link from "next/link";
import { Copy, Download } from "lucide-react";
import BijdrageKaart from "@/components/delen/BijdrageKaart";
import KaartMaker from "@/components/delen/KaartMaker";
import { KNOP, KNOP_STIL, LINK } from "@/components/delen/stijl";
import { dankVoor } from "@/lib/delen/dank";
import type { Bijdrage } from "@/lib/delen/opslag";
import type { Quote } from "@/lib/delen/quotes";
import type { Soort } from "@/lib/delen/soorten";
import type { Keuzes } from "@/lib/delen/toestemming";

export type Ontvangst = { code: string; bestaandeCode: boolean; quotes: Quote[]; verwant: Bijdrage[] };

export default function Klaar({ ontvangst, keuzes, soort, thema, nogEen }: { ontvangst: Ontvangst; keuzes: Keuzes; soort: Soort; thema: string; nogEen: () => void }) {
  const [gekopieerd, setGekopieerd] = useState(false);
  const { code, quotes, verwant } = ontvangst;

  async function kopieer() {
    try { await navigator.clipboard.writeText(code); setGekopieerd(true); } catch { setGekopieerd(false); }
  }
  const bestand = `data:text/plain;charset=utf-8,${encodeURIComponent(`Intrekcode Allesis Delen: ${code}\n\nHiermee bekijk je je bijdragen of trek je ze in: https://allesis.nl/delen/mijn\nBewaar deze code goed. Wij kunnen hem niet opnieuw geven.\n`)}`;

  return (
    <div>
      <p className="font-lato mb-7 text-xl leading-relaxed text-[#0b1220]">{keuzes.openbaar ? dankVoor(soort, thema) : "Fijn dat je dit wilde meegeven. Het komt niet op de site, want daar koos je niet voor."}</p>

      <div className="rounded-2xl border-2 border-primary bg-[#F4F8EC] p-5 md:p-7">
        <h2 className="font-sora text-xl font-bold text-[#0b1220]">{ontvangst.bestaandeCode ? "Toegevoegd aan je intrekcode" : "Bewaar je intrekcode"}</h2>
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

      <h2 className="font-sora mt-10 text-xl font-bold text-[#0b1220]">Wat er nu gebeurt</h2>
      <p className="font-lato mt-2 text-lg leading-relaxed text-slate-700">
        Iemand van ons leest je tekst. {keuzes.openbaar && "Is hij goed, dan verschijnt hij op Allesis Delen. "}
        {keuzes.ai_licentie ? "Je gaf ook toestemming voor de AI-licentie. Bedenk je je, dan zet je dat uit met je code." : "Zonder AI-vinkje is je bijdrage net zo welkom. We gebruiken hem dan ook echt niet voor een dataset."}
      </p>
      <div className="mt-7 flex flex-col gap-3 sm:flex-row">
        <button type="button" onClick={nogEen} className={KNOP}>Nog iets delen</button>
        <Link href="/delen/mijn" className={KNOP_STIL}>Naar mijn bijdragen</Link>
      </div>

      {quotes.length > 0 && (
        <section className="mt-12">
          <h2 className="font-sora mb-2 text-xl font-bold text-[#0b1220]">Een kaart van je eigen woorden</h2>
          <KaartMaker quotes={quotes} />
        </section>
      )}

      {verwant.length > 0 && (
        <section className="mt-12">
          <h2 className="font-sora text-xl font-bold text-[#0b1220]">Jij gaf iets, dit krijg je terug</h2>
          <ul className="mt-4 space-y-4">{verwant.map((b) => <li key={b.id}><BijdrageKaart b={b} metThema /></li>)}</ul>
          <p className="font-lato mt-5"><Link href="/delen" className={LINK}>Lees meer</Link></p>
        </section>
      )}
    </div>
  );
}
