"use client";
import { useEffect, useState } from "react";
import { Download, Share2 } from "lucide-react";
import { KNOP_STIL } from "@/components/delen/stijl";
import type { Quote } from "@/lib/delen/quotes";

/** Maakt een plaatje van één zin uit de eigen tekst. Er staat geen link naar de bijdrage op, zodat niemand de kaart aan de pagina koppelt. */
export default function KaartMaker({ quotes }: { quotes: Quote[] }) {
  const [gekozen, setGekozen] = useState(0);
  const [bestand, setBestand] = useState<File | null>(null);
  const [adres, setAdres] = useState("");
  const [bezig, setBezig] = useState(false);
  const [fout, setFout] = useState("");
  useEffect(() => () => { if (adres) URL.revokeObjectURL(adres); }, [adres]);

  async function maak() {
    setBezig(true); setFout("");
    try {
      const r = await fetch("/api/delen/kaart", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(quotes[gekozen]) });
      if (!r.ok) throw new Error((await r.json()).fout);
      const f = new File([await r.blob()], "allesis-delen.png", { type: "image/png" });
      setBestand(f);
      setAdres(URL.createObjectURL(f));
    } catch (e) {
      setFout(e instanceof Error && e.message && !/fetch/i.test(e.message) ? e.message : "De kaart maken lukte niet. Probeer het zo nog eens.");
    }
    setBezig(false);
  }
  const kanDelen = !!bestand && typeof navigator !== "undefined" && !!navigator.canShare?.({ files: [bestand] });

  return (
    <div>
      <fieldset>
        <legend className="font-lato leading-relaxed text-slate-700">Kies een zin. Zet je hem op sociale media, dan ziet iedereen daar natuurlijk wel dat hij van jou komt.</legend>
        <div className="mt-3 space-y-2">
          {quotes.map((q, i) => (
            <label key={q.handtekening} className="font-lato flex min-h-[48px] cursor-pointer items-start gap-3 rounded-xl border border-slate-300 px-4 py-3 leading-relaxed text-[#0b1220] has-[:checked]:border-primary has-[:checked]:bg-[#F4F8EC]">
              <input type="radio" name="kaart" checked={gekozen === i} onChange={() => { setGekozen(i); setAdres(""); setBestand(null); }} className="mt-1 h-5 w-5 shrink-0 accent-primary" />{q.tekst}
            </label>
          ))}
        </div>
      </fieldset>
      {adres ? (
        <div className="mt-5">
          {/* eslint-disable-next-line @next/next/no-img-element -- plaatje bestaat alleen in de browser */}
          <img src={adres} width={1080} height={1080} alt={`Kaart met de tekst: ${quotes[gekozen].tekst}`} className="h-auto w-full max-w-sm rounded-2xl border border-slate-200" />
          <div className="mt-4 flex flex-wrap gap-3">
            {kanDelen && <button type="button" onClick={() => void navigator.share({ files: [bestand] }).catch(() => {})} className={KNOP_STIL}><Share2 className="h-4 w-4" aria-hidden />Deel</button>}
            <a href={adres} download="allesis-delen.png" className={KNOP_STIL}><Download className="h-4 w-4" aria-hidden />Bewaar</a>
          </div>
        </div>
      ) : <button type="button" onClick={maak} disabled={bezig} className={`${KNOP_STIL} mt-4`}>{bezig ? "Kaart maken…" : "Maak een kaart"}</button>}
      {fout && <p role="alert" className="font-lato mt-3 text-red-800">{fout}</p>}
    </div>
  );
}
