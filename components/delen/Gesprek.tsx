"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, MessageCircleQuestion } from "lucide-react";
import { meet, stuur } from "@/components/delen/meet";
import { useSchrijf } from "@/components/delen/schrijf";
import { KNOP, KNOP_STIL, LINK } from "@/components/delen/stijl";
import TekstVeld from "@/components/delen/TekstVeld";
import TitelVeld from "@/components/delen/TitelVeld";
import TurnstileWidget from "@/components/forms/TurnstileWidget";
import { MAX_BEURTEN, vasteTekst, vasteVraag, type Beurt, type GesprekSoort } from "@/lib/delen/gesprek-vast";
import { PII_UITLEG, zoekPii } from "@/lib/delen/pii";
import { SOORT_INFO } from "@/lib/delen/soorten";
import { heeftZorgsignaal } from "@/lib/delen/zorgsignaal";

type Stand = { beurten: Beurt[]; vraag: string; ticket: string | null; klaar?: boolean };

/** Het gesprek: één vraag per keer. Met AI die doorvraagt, of met vaste vragen waarbij niets je browser verlaat tot je instuurt. */
export default function Gesprek({ aiAan }: { aiAan: boolean }) {
  const s = useSchrijf();
  const soort = s.soort as GesprekSoort;
  const stand = s.stand as Stand | null;
  const [antwoord, setAntwoord] = useState("");
  const [token, setToken] = useState<string | null>(null);
  const [bezig, setBezig] = useState(false);
  const [fout, setFout] = useState("");
  const vraagRef = useRef<HTMLParagraphElement>(null);

  const nummer = stand?.beurten.length ?? 0;
  useEffect(() => { if (nummer > 0) vraagRef.current?.focus(); }, [nummer]);

  const begin = (ticket: string | null) => { setFout(""); s.setStand({ beurten: [], vraag: vasteVraag(soort, 0, s.thema)!, ticket } satisfies Stand); };

  async function metAi() {
    if (!token) { setFout("De controle of je een mens bent is nog bezig. Wacht een tel en probeer het opnieuw."); return; }
    setBezig(true);
    const r = await stuur<{ ticket: string }>("interview", { actie: "start", turnstileToken: token });
    setBezig(false);
    setToken(null);
    if (r.ok) begin(r.ticket); else setFout(r.fout);
  }

  /** Zet de antwoorden om in een tekst die je daarna zelf aanpast. */
  async function maakTekst(st: Stand) {
    let uit = vasteTekst(soort, st.beurten, s.thema);
    if (st.ticket) {
      setBezig(true);
      const r = await stuur<{ titel: string; tekst: string }>("interview", { actie: "schrijf", ticket: st.ticket, soort, thema: s.thema, beurten: st.beurten });
      setBezig(false);
      if (r.ok) uit = r;
      else if (r.reden === "zorg") { s.naarZorg(); return; }
    }
    s.setTitel(uit.titel);
    s.setTekst(uit.tekst);
    s.setStand({ ...st, klaar: true } satisfies Stand);
    s.toonVerder(true);
  }

  async function volgende(tekst: string, stoppen = false) {
    if (!stand) return;
    setFout("");
    if (heeftZorgsignaal(tekst)) { s.naarZorg(); return; }
    const hard = zoekPii(tekst).find((p) => p.hard);
    if (hard) { setFout(`${PII_UITLEG[hard.soort]} Haal dat weg, dan gaan we verder.`); return; }
    const beurten = [...stand.beurten, { vraag: stand.vraag, antwoord: tekst.trim() }];
    if (tekst.trim()) meet(soort, "gestart");
    if (beurten.length === 2) meet(soort, "halverwege");
    if (!beurten.some((b) => b.antwoord)) { setFout("Geef eerst een kort antwoord. Een halve zin is al genoeg om op door te gaan."); return; }

    let vraag = beurten.length < MAX_BEURTEN && !stoppen ? vasteVraag(soort, beurten.length, s.thema) : null;
    let ticket = stand.ticket;
    if (vraag && ticket) {
      setBezig(true);
      const r = await stuur<{ vraag: string | null }>("interview", { actie: "vraag", ticket, soort, thema: s.thema, beurten });
      setBezig(false);
      if (r.ok) vraag = r.vraag;
      else if (r.reden === "zorg") { s.naarZorg(); return; }
      else if (r.reden === "persoonsgegevens") { setFout(r.fout); return; }
      else ticket = null; // geen verbinding of verlopen: gewoon verder met de vaste vragen
    }
    const nieuw = { beurten, vraag: vraag ?? "", ticket };
    s.setStand(nieuw satisfies Stand);
    setAntwoord("");
    if (!vraag) await maakTekst(nieuw);
  }

  // Klaar: de tekst nakijken en aanpassen.
  if (stand?.klaar) {
    return (
      <div>
        <p className="font-lato mb-6 rounded-2xl bg-[#F4F8EC] px-5 py-4 text-lg leading-relaxed text-[#0b1220]">
          {stand.ticket ? "Dit maakte de AI van jouw antwoorden. Lees het na: klopt alles, en klinkt het als jij? Pas aan wat je wilt." : "Dit zijn jouw antwoorden achter elkaar. Schaaf eraan tot het klopt."}
        </p>
        <TitelVeld label="Titel" waarde={s.titel} onWaarde={s.setTitel} />
        <TekstVeld label="Jouw tekst" waarde={s.tekst} onWaarde={s.setTekst} min={SOORT_INFO[soort].min} max={SOORT_INFO[soort].max} rijen={12} />
      </div>
    );
  }

  if (!stand) {
    return (
      <div>
        <p className="font-lato text-lg leading-relaxed text-slate-700">Wij vragen, jij vertelt. Vier korte vragen hooguit, daarna staat er een tekst die je nog kunt aanpassen.</p>
        {aiAan ? (
          <div className="mt-6 space-y-4">
            <div className="rounded-2xl border border-slate-300 p-5 md:p-6">
              <h2 className="font-sora text-xl font-bold text-[#0b1220]">Met een AI die doorvraagt</h2>
              <p className="font-lato mt-2 leading-relaxed text-slate-700">De vragen sluiten aan op wat je vertelt, en de AI zet je antwoorden in een lopende tekst. Je antwoorden gaan daarvoor naar Anthropic in de Verenigde Staten. Wij bewaren het gesprek niet.</p>
              <div className="-mx-4 mt-4 sm:mx-0"><TurnstileWidget onToken={setToken} /></div>
              <button type="button" onClick={metAi} disabled={bezig} className={`${KNOP} mt-4 w-full sm:w-auto`}>{bezig ? "Even wachten…" : "Begin het gesprek"}</button>
            </div>
            <div className="rounded-2xl border border-slate-300 p-5 md:p-6">
              <h2 className="font-sora text-xl font-bold text-[#0b1220]">Zonder AI</h2>
              <p className="font-lato mt-2 leading-relaxed text-slate-700">Vier vaste vragen. Je antwoorden blijven in je browser tot je zelf iets instuurt.</p>
              <button type="button" onClick={() => begin(null)} className={`${KNOP_STIL} mt-4 w-full sm:w-auto`}>Begin zonder AI</button>
            </div>
          </div>
        ) : <button type="button" onClick={() => begin(null)} className={`${KNOP} mt-6 w-full sm:w-auto`}>Stel de eerste vraag <ArrowRight className="h-4 w-4" aria-hidden /></button>}
        <div aria-live="assertive">{fout && <p role="alert" className="font-lato mt-4 rounded-xl border border-red-300 bg-red-50 px-4 py-3 leading-relaxed text-red-900">{fout}</p>}</div>
      </div>
    );
  }

  const beantwoord = stand.beurten.filter((b) => b.antwoord);
  return (
    <div>
      {beantwoord.length > 0 && (
        <ol className="mb-8 space-y-5" aria-label="Wat je al vertelde">
          {beantwoord.map((b, i) => (
            <li key={i}>
              <p className="font-lato text-slate-600">{b.vraag}</p>
              <p className="font-lato ml-auto mt-2 w-fit max-w-[90%] whitespace-pre-line break-words rounded-2xl rounded-br-md bg-[#EAF3DE] px-4 py-3 leading-relaxed text-[#0b1220]">{b.antwoord}</p>
            </li>
          ))}
        </ol>
      )}
      {bezig || !stand.vraag ? (
        <p role="status" className="font-lato text-lg text-slate-700">{stand.vraag ? "Even nadenken over een vraag…" : "We zetten je antwoorden bij elkaar…"}</p>
      ) : (
        <form onSubmit={(e) => { e.preventDefault(); void volgende(antwoord); }}>
          <p ref={vraagRef} tabIndex={-1} className="font-sora mb-4 flex gap-3 text-2xl font-bold leading-snug text-[#0b1220] outline-none">
            <MessageCircleQuestion className="mt-1 h-6 w-6 shrink-0 text-primary" aria-hidden />{stand.vraag}
          </p>
          <TekstVeld label={stand.vraag} labelVerborgen waarde={antwoord} onWaarde={setAntwoord} max={2000} rijen={4} voorbeeld="Vertel het zoals je het zou zeggen" />
          <div aria-live="assertive">{fout && <p role="alert" className="font-lato mt-4 rounded-xl border border-red-300 bg-red-50 px-4 py-3 leading-relaxed text-red-900">{fout}</p>}</div>
          <div className="font-lato mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
            <button type="submit" disabled={!antwoord.trim()} className={KNOP}>Volgende <ArrowRight className="h-4 w-4" aria-hidden /></button>
            <button type="button" onClick={() => volgende("")} className={`min-h-[44px] cursor-pointer ${LINK}`}>Sla deze over</button>
            {beantwoord.length >= 1 && <button type="button" onClick={() => volgende(antwoord, true)} className={`min-h-[44px] cursor-pointer ${LINK}`}>Dit is genoeg, maak er een tekst van</button>}
          </div>
        </form>
      )}
    </div>
  );
}
