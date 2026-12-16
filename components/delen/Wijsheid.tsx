"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { meet } from "@/components/delen/meet";
import { useSchrijf } from "@/components/delen/schrijf";
import { KNOP, LINK } from "@/components/delen/stijl";
import TekstVeld from "@/components/delen/TekstVeld";
import TitelVeld from "@/components/delen/TitelVeld";
import { titelUit, WIJSHEID_DELEN, wijsheidTekst, type WijsheidVelden } from "@/lib/delen/soorten";
import { heeftZorgsignaal } from "@/lib/delen/zorgsignaal";

type Stand = { stap: number; velden: WijsheidVelden };
const LEEG: Stand = { stap: 0, velden: { situatie: "", fout: "", les: "", tip: "" } };

/** "Wat ik wou dat ik wist": vier kleine vragen na elkaar, daarna alles nakijken. */
export default function Wijsheid() {
  const s = useSchrijf();
  const { stap, velden } = (s.stand as Stand | null) ?? LEEG;
  const [fout, setFout] = useState("");
  const kop = useRef<HTMLHeadingElement>(null);
  const eerste = useRef(true);
  useEffect(() => { if (eerste.current) eerste.current = false; else kop.current?.focus(); }, [stap]);

  const zet = (nieuw: Stand) => { s.setStand(nieuw); s.setTekst(wijsheidTekst(nieuw.velden)); };
  const naar = (n: number) => {
    setFout("");
    if (n === 2) meet("wijsheid", "halverwege");
    if (n === WIJSHEID_DELEN.length && !s.titel) s.setTitel(titelUit(velden.les || velden.tip));
    s.toonVerder(n === WIJSHEID_DELEN.length);
    zet({ stap: n, velden });
  };

  if (stap >= WIJSHEID_DELEN.length) {
    return (
      <div>
        <h2 ref={kop} tabIndex={-1} className="font-sora mb-6 text-2xl font-bold text-[#0b1220] outline-none">Kijk het nog eens na</h2>
        <TitelVeld label="Titel" hulp="Wat is het belangrijkste dat je leerde?" waarde={s.titel} onWaarde={s.setTitel} />
        <div className="space-y-6">
          {WIJSHEID_DELEN.map((d) => <TekstVeld key={d.id} label={d.kop} waarde={velden[d.id]} onWaarde={(v) => zet({ stap, velden: { ...velden, [d.id]: v } })} max={1200} rijen={3} />)}
        </div>
      </div>
    );
  }

  const deel = WIJSHEID_DELEN[stap];
  return (
    <form onSubmit={(e) => {
      e.preventDefault();
      if (heeftZorgsignaal(velden[deel.id])) { s.naarZorg(); return; }
      if (!velden[deel.id].trim()) { setFout("Schrijf hier eerst iets op. Eén zin is genoeg."); return; }
      naar(stap + 1);
    }}>
      <p className="font-lato mb-2 font-bold text-slate-600">{stap + 1} van {WIJSHEID_DELEN.length}</p>
      <h2 ref={kop} tabIndex={-1} className="font-sora mb-4 text-2xl font-bold leading-snug text-[#0b1220] outline-none">{deel.vraag}</h2>
      <TekstVeld key={deel.id} label={deel.vraag} labelVerborgen hulp={deel.hulp} waarde={velden[deel.id]} onWaarde={(v) => { setFout(""); zet({ stap, velden: { ...velden, [deel.id]: v } }); }} max={1200} rijen={4} />
      <div aria-live="assertive">{fout && <p role="alert" className="font-lato mt-4 rounded-xl border border-red-300 bg-red-50 px-4 py-3 leading-relaxed text-red-900">{fout}</p>}</div>
      <div className="font-lato mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
        <button type="submit" className={KNOP}>{stap === 3 ? "Nakijken" : "Volgende"} <ArrowRight className="h-4 w-4" aria-hidden /></button>
        {stap > 0 && <button type="button" onClick={() => naar(stap - 1)} className={`min-h-[44px] cursor-pointer ${LINK}`}>Vorige</button>}
      </div>
    </form>
  );
}
