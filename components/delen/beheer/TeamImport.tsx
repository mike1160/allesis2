"use client";
import { useState } from "react";
import { stuur } from "@/components/delen/meet";
import { KNOP, KNOP_STIL, VELD } from "@/components/delen/stijl";
import { THEMAS } from "@/lib/delen/themas";

const SJABLOON = "soort;thema;titel;tekst;ai_licentie\n";

export default function TeamImport() {
  const [csv, setCsv] = useState("");
  const [bezig, setBezig] = useState(false);
  const [fout, setFout] = useState("");
  const [fouten, setFouten] = useState<{ regel: number; fout: string }[]>([]);
  const [klaar, setKlaar] = useState("");

  async function importeer() {
    setBezig(true); setFout(""); setFouten([]); setKlaar("");
    const r = await stuur<{ aantal: number; gelezen: number }>("beheer", { actie: "importeren", csv });
    setBezig(false);
    if (!r.ok) { setFout(r.fout); setFouten((r as { fouten?: typeof fouten }).fouten ?? []); return; }
    setKlaar(`${r.aantal} ${r.aantal === 1 ? "tekst staat" : "teksten staan"} in de wachtrij.${r.gelezen > r.aantal ? ` ${r.gelezen - r.aantal} bestonden al en zijn overgeslagen.` : ""}`);
    setCsv("");
  }

  return (
    <div className="font-lato rounded-2xl border border-slate-200 bg-white p-5 md:p-7">
      <h2 className="font-sora text-xl font-bold text-[#0b1220]">Teksten van het team invoeren</h2>
      <div className="mt-2 max-w-3xl space-y-3 leading-relaxed text-slate-700">
        <p>Voor echte ervaringen van jou en je collega&apos;s. Ze krijgen op de site het label &quot;Van het Allesis-team&quot; en gaan net als de rest eerst door de wachtrij. Verzin geen bezoekers en laat AI geen ervaringen bedenken.</p>
        <p>Maak een spreadsheet met de kolommen soort, thema, titel, tekst en ai_licentie, en bewaar die als CSV. Soort is tip, verhaal, brief, wijsheid of vraag. Een tip is 40 tot 280 tekens. De titel mag leeg, behalve bij een vraag. Zet bij ai_licentie alleen &quot;ja&quot; als de schrijver dat goed vindt.</p>
        <details><summary className="min-h-[44px] cursor-pointer py-2 font-bold text-[#0b1220]">Namen van de thema&apos;s in het bestand</summary><p>{THEMAS.map((t) => t.slug).join(", ")}</p></details>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <a href={`data:text/csv;charset=utf-8,${encodeURIComponent(SJABLOON)}`} download="allesis-delen-team.csv" className={KNOP_STIL}>Leeg bestand downloaden</a>
        <label className={`${KNOP_STIL} focus-within:outline-3 focus-within:outline-primary`}>Kies een CSV-bestand<input type="file" accept=".csv,text/csv" className="sr-only" onChange={async (e) => { const f = e.target.files?.[0]; if (f) setCsv(await f.text()); e.target.value = ""; }} /></label>
      </div>
      <label className="mt-5 block font-bold text-[#0b1220]">Of plak de inhoud hier<textarea value={csv} onChange={(e) => setCsv(e.target.value)} rows={8} spellCheck={false} placeholder={SJABLOON} className={`${VELD} mt-1 !text-base`} /></label>
      <button type="button" onClick={importeer} disabled={bezig || !csv.trim()} className={`${KNOP} mt-4`}>{bezig ? "Bezig…" : "Zet in de wachtrij"}</button>
      {fout && <div role="alert" className="mt-4 text-red-900"><p className="font-bold">{fout}</p><ul className="mt-1">{fouten.map((f) => <li key={f.regel}>Tekst {f.regel}: {f.fout}</li>)}</ul></div>}
      {klaar && <p role="status" className="mt-4 font-bold text-[#24420c]">{klaar}</p>}
    </div>
  );
}
