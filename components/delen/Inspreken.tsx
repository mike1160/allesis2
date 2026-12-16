"use client";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Mic, Square } from "lucide-react";
import { useSchrijf } from "@/components/delen/schrijf";
import { KNOP, KNOP_STIL } from "@/components/delen/stijl";
import TekstVeld from "@/components/delen/TekstVeld";
import { SOORT_INFO } from "@/lib/delen/soorten";

type Uitslag = { resultIndex: number; results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal: boolean }> };
type Herkenner = {
  lang: string; continuous: boolean; interimResults: boolean;
  onresult: ((e: Uitslag) => void) | null; onerror: ((e: { error: string }) => void) | null; onend: (() => void) | null;
  start: () => void; abort: () => void; stop: () => void;
};
type Maker = new () => Herkenner;

const maker = (): Maker | undefined => {
  const w = window as unknown as { SpeechRecognition?: Maker; webkitSpeechRecognition?: Maker };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition;
};
const niets = () => () => {};

const FOUTEN: Record<string, string> = {
  "not-allowed": "Je browser mag de microfoon niet gebruiken. Zet dat aan bij het slotje naast het adres, of typ je verhaal hieronder.",
  "service-not-allowed": "Spraakherkenning staat uit op dit apparaat. Typ je verhaal hieronder, of gebruik het microfoontje op je toetsenbord.",
  "audio-capture": "We vinden geen microfoon. Typ je verhaal hieronder.",
  network: "De spraakherkenning van je browser heeft nu geen verbinding. Probeer het opnieuw, of typ verder.",
};

/** Spraak naar tekst met de functie van de browser zelf. Wij ontvangen nooit geluid, alleen de tekst die je instuurt. */
export default function Inspreken() {
  const s = useSchrijf();
  // Op de server en bij het eerste tekenen nog onbekend (null).
  const kan = useSyncExternalStore<boolean | null>(niets, () => !!maker(), () => null);
  const [aan, setAan] = useState(false);
  const [tussen, setTussen] = useState("");
  const [fout, setFout] = useState("");
  const herkenner = useRef<Herkenner | null>(null);
  const actief = useRef(false);
  const tekst = useRef(s.tekst);

  useEffect(() => { tekst.current = s.tekst; }, [s.tekst]);
  useEffect(() => () => { actief.current = false; herkenner.current?.abort(); }, []);

  function start() {
    const M = maker();
    if (!M) return;
    setFout("");
    const h = new M();
    h.lang = "nl-NL";
    h.interimResults = true;
    // Niet "continuous": op Android geeft dat dubbele zinnen. We starten na elke pauze zelf opnieuw.
    h.continuous = false;
    h.onresult = (e) => {
      let voorlopig = "", af = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        if (e.results[i].isFinal) af += e.results[i][0].transcript; else voorlopig += e.results[i][0].transcript;
      }
      if (af.trim()) {
        const zin = af.trim();
        const oud = tekst.current.trimEnd();
        tekst.current = `${oud}${oud ? (/[.!?]$/.test(oud) ? " " : ". ") : ""}${zin[0].toUpperCase()}${zin.slice(1)}`;
        s.setTekst(tekst.current);
      }
      setTussen(voorlopig);
    };
    h.onerror = (e) => {
      if (e.error === "no-speech" || e.error === "aborted") return;
      actief.current = false;
      setFout(FOUTEN[e.error] ?? "Het inspreken stopte onverwacht. Wat je al zei staat hieronder. Probeer het opnieuw of typ verder.");
    };
    h.onend = () => {
      setTussen("");
      if (actief.current && tekst.current.length < SOORT_INFO.ingesproken.max) { try { h.start(); return; } catch {} }
      actief.current = false;
      setAan(false);
    };
    herkenner.current = h;
    actief.current = true;
    try { h.start(); setAan(true); } catch { actief.current = false; setFout(FOUTEN["service-not-allowed"]); }
  }
  const stop = () => { actief.current = false; herkenner.current?.stop(); };

  return (
    <div>
      {kan === false ? (
        <p className="font-lato mb-6 rounded-2xl bg-[#F4F8EC] px-5 py-4 text-lg leading-relaxed text-[#0b1220]">Deze browser kan niet meeschrijven. Op een telefoon kun je het microfoontje op je toetsenbord gebruiken: tik in het vak en praat. Typen mag natuurlijk ook.</p>
      ) : (
        <div className="mb-8">
          <button type="button" onClick={aan ? stop : start} disabled={kan === null} className={`${aan ? KNOP_STIL : KNOP} !min-h-[64px] w-full sm:w-auto`}>
            {aan ? <><Square className="h-5 w-5 fill-current" aria-hidden />Stop met luisteren</> : <><Mic className="h-5 w-5" aria-hidden />{s.tekst ? "Verder inspreken" : "Start met inspreken"}</>}
          </button>
          <p role="status" className="font-lato mt-3 min-h-[3.5rem] text-lg leading-relaxed text-slate-700">{aan ? tussen || "Ik luister. Vertel maar." : ""}</p>
          <p className="font-lato leading-relaxed text-slate-600">Je browser zet je stem om in tekst. Sommige browsers, zoals Chrome, sturen het geluid daarvoor naar hun eigen maker. Wij krijgen of bewaren geen geluid.</p>
        </div>
      )}
      <div aria-live="assertive">{fout && <p role="alert" className="font-lato mb-5 rounded-xl border border-red-300 bg-red-50 px-4 py-3 leading-relaxed text-red-900">{fout}</p>}</div>
      <TekstVeld label="Jouw tekst" hulp="Kijk hem na: spraakherkenning verstaat je soms verkeerd." waarde={s.tekst} onWaarde={s.setTekst} min={SOORT_INFO.ingesproken.min} max={SOORT_INFO.ingesproken.max} rijen={9} />
    </div>
  );
}
