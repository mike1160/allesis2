"use client";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Checklist from "@/components/delen/Checklist";
import Klaar, { type Ontvangst } from "@/components/delen/Klaar";
import { meet, stuur } from "@/components/delen/meet";
import { SchrijfContext } from "@/components/delen/schrijf";
import { KNOP, KNOP_STIL, KOP1 } from "@/components/delen/stijl";
import SchrijfVoorbeeld from "@/components/delen/SchrijfVoorbeeld";
import TekstVeld from "@/components/delen/TekstVeld";
import ToestemmingStap from "@/components/delen/ToestemmingStap";
import ZorgKaart from "@/components/delen/ZorgKaart";
import { BIJZONDER_MET_NAAM, zoekBijzonder } from "@/lib/delen/bijzonder";
import { PII_UITLEG, zoekPii } from "@/lib/delen/pii";
import { SOORT_INFO, type Soort } from "@/lib/delen/soorten";
import { THEMAS, themaVan } from "@/lib/delen/themas";
import type { Keuzes } from "@/lib/delen/toestemming";
import { heeftZorgsignaal } from "@/lib/delen/zorgsignaal";

type Stap = "onderwerp" | "schrijven" | "toestemming" | "zorg" | "klaar";
type Props = {
  soort: Soort;
  thema?: string;
  vraagId?: string;
  /** Kop van het eerste scherm (onderwerp kiezen). */
  kop: string;
  intro?: string;
  /** Kop van het schrijfscherm. Leeg = de vraag van het gekozen thema. */
  schrijfKop?: string;
  schrijfHulp?: string;
  /** Vervangt het gewone tekstvak, bijvoorbeeld door het gesprek of de microfoon. */
  children?: ReactNode;
  /** De knop "Verder" komt pas als het eigen scherm daarom vraagt. */
  eigenKnoppen?: boolean;
};

const CODE_SLEUTEL = "delen-code";

/** Het hele pad van de eerste tik tot de intrekcode, voor alle soorten bijdragen. Steeds één ding per scherm. */
export default function DeelFlow({ soort, thema: vastThema, vraagId, kop, intro, schrijfKop, schrijfHulp, children, eigenKnoppen = false }: Props) {
  const info = SOORT_INFO[soort];
  const [stap, setStap] = useState<Stap>(vastThema ? "schrijven" : "onderwerp");
  const [thema, setThema] = useState(vastThema ?? "");
  const [tekst, setTekst] = useState("");
  const [titel, setTitel] = useState("");
  const [code, setCode] = useState("");
  const [fout, setFout] = useState("");
  const [bezig, setBezig] = useState(false);
  const [widget, setWidget] = useState(0);
  const [keuzes, setKeuzes] = useState<Keuzes>({ openbaar: false, ai_licentie: false });
  const [ontvangst, setOntvangst] = useState<Ontvangst | null>(null);
  const [stand, setStand] = useState<unknown>(null);
  const [metVerder, setMetVerder] = useState(!eigenKnoppen);
  const kopRef = useRef<HTMLHeadingElement>(null);
  const veld = useRef<HTMLTextAreaElement>(null);
  const eerste = useRef(true);

  useEffect(() => meet(soort, "bezoek"), [soort]);
  // Bij elk nieuw scherm gaat de focus naar de kop, zodat ook een schermlezer weet waar je bent.
  useEffect(() => {
    if (eerste.current) { eerste.current = false; return; }
    kopRef.current?.focus({ preventScroll: true });
    // Pas na het tekenen scrollen: het nieuwe scherm is vaak korter, en dan verschuift de browser zelf nog.
    const f = requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: "instant" }));
    return () => cancelAnimationFrame(f);
  }, [stap]);

  const schrijf = useCallback((t: string) => { setTekst(t); if (t.trim()) meet(soort, "gestart"); }, [soort]);

  function kiesThema(slug: string) {
    setThema(slug);
    meet(soort, "gestart");
    setStap("schrijven");
  }

  function verder() {
    const alles = `${titel}\n${tekst}`;
    const n = tekst.trim().length;
    const pii = zoekPii(alles);
    const hard = pii.find((p) => p.hard);
    let f = "";
    if (soort === "vraag" && titel.trim().length < 15) f = "Maak je vraag iets langer, dan begrijpen anderen wat je bedoelt.";
    else if (soort === "vraag" && !titel.trim().endsWith("?")) f = "Eindig je vraag met een vraagteken.";
    else if (n < info.min) f = n ? `Nog ${info.min - n} tekens erbij, dan heeft een ander er ook echt iets aan.` : "Schrijf eerst iets op. Eén zin is al een mooi begin.";
    else if (n > info.max) f = `Je tekst is ${n - info.max} tekens te lang.`;
    else if (hard) f = `${PII_UITLEG[hard.soort]} Haal dat weg, dan kun je verder.`;
    else if (pii.length && zoekBijzonder(alles).length) f = BIJZONDER_MET_NAAM;
    if (heeftZorgsignaal(alles)) { setStap("zorg"); return; }
    setFout(f);
    if (f) { veld.current?.focus(); return; }
    meet(soort, "tekst_klaar");
    // Binnen dit tabblad gebruiken we de code van zonet opnieuw. Tabblad dicht = weg.
    try { setCode((c) => c || (sessionStorage.getItem(CODE_SLEUTEL) ?? "")); } catch {}
    setStap("toestemming");
  }

  async function insturen(k: Keuzes, turnstileToken: string) {
    setBezig(true);
    setFout("");
    const r = await stuur<Ontvangst>("bijdrage", { soort, thema, titel, tekst, vraagId, openbaar: k.openbaar, aiLicentie: k.ai_licentie, code: code.trim() || undefined, turnstileToken });
    setBezig(false);
    if (!r.ok) {
      setWidget((w) => w + 1); // een Turnstile-token werkt maar één keer
      if (r.reden === "zorg") { setStap("zorg"); return; }
      let onthouden = "";
      try { onthouden = sessionStorage.getItem(CODE_SLEUTEL) ?? ""; } catch {}
      if (r.reden === "code" && code === onthouden) {
        // Deze code vulden wij zelf in. Dan hoort de bezoeker er geen last van te hebben.
        try { sessionStorage.removeItem(CODE_SLEUTEL); } catch {}
        setCode("");
        setFout("Je vorige intrekcode werkt niet meer. Druk nog een keer op Insturen, dan krijg je een nieuwe.");
        return;
      }
      setFout(r.fout);
      return;
    }
    try { sessionStorage.setItem(CODE_SLEUTEL, r.code); } catch {}
    setKeuzes(k);
    setOntvangst(r);
    setStap("klaar");
  }

  function nogEen() {
    setTekst(""); setTitel(""); setFout(""); setOntvangst(null); setWidget((w) => w + 1); setStand(null); setMetVerder(!eigenKnoppen);
    if (!vastThema) setThema("");
    setStap(vastThema ? "schrijven" : "onderwerp");
  }

  const t = themaVan(thema);
  const koppen: Record<Stap, string> = {
    onderwerp: kop,
    schrijven: schrijfKop ?? t?.vraag ?? kop,
    toestemming: "Bijna klaar",
    zorg: "Fijn dat je dit opschreef",
    klaar: "Dankjewel!",
  };

  return (
    <div className="mx-auto max-w-2xl">
      {stap === "schrijven" && !vastThema && (
        <button type="button" onClick={() => setStap("onderwerp")} className="font-lato -ml-2 mb-3 inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg px-2 font-bold text-slate-700 hover:text-[#0b1220]">
          <ArrowLeft className="h-4 w-4" aria-hidden /> {t?.naam}<span className="sr-only">, ander onderwerp kiezen</span>
        </button>
      )}
      <h1 ref={kopRef} tabIndex={-1} className={`${KOP1} outline-none`}>{koppen[stap]}</h1>

      {stap === "onderwerp" && (
        <>
          {intro && <p className="font-lato mt-4 text-lg leading-relaxed text-slate-600">{intro}</p>}
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {THEMAS.map((x) => (
              <li key={x.slug}>
                <button type="button" onClick={() => kiesThema(x.slug)} className="group flex h-full min-h-[84px] w-full cursor-pointer items-center justify-between gap-3 rounded-2xl border border-slate-300 bg-white px-5 py-4 text-left transition hover:border-primary hover:bg-[#EFF5FF] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary">
                  <span>
                    <span className="font-sora block text-lg font-bold leading-snug text-[#0b1220]">{x.naam}</span>
                    <span className="font-lato mt-0.5 block text-base leading-snug text-slate-600">{x.kort}</span>
                  </span>
                  <ArrowRight className="h-5 w-5 shrink-0 text-slate-500 transition group-hover:translate-x-0.5 group-hover:text-primary" aria-hidden />
                </button>
              </li>
            ))}
          </ul>
          <Checklist className="mt-8" />
        </>
      )}

      {stap === "schrijven" && (
        <div className="mt-6">
          {schrijfHulp && <p className="font-lato mb-5 text-lg leading-relaxed text-slate-600">{schrijfHulp}</p>}
          {children ? <SchrijfContext value={{ soort, thema, tekst, setTekst: schrijf, titel, setTitel, stand, setStand, toonVerder: setMetVerder, naarZorg: () => setStap("zorg") }}>{children}</SchrijfContext> : (
            <>
              {soort === "tip" && t && !tekst && (
                <div className="mb-5">
                  <p className="font-lato mb-2 text-slate-600">Tik op een begin, of schrijf meteen je eigen zin.</p>
                  <div className="flex flex-col items-start gap-2">
                    {t.starters.map((s) => (
                      <button key={s} type="button" onClick={() => { schrijf(s); requestAnimationFrame(() => { veld.current?.focus(); veld.current?.setSelectionRange(s.length, s.length); }); }}
                        className="font-lato min-h-[48px] cursor-pointer rounded-full border border-primary/50 bg-[#EFF5FF] px-5 py-2 text-left text-base font-bold text-primary-dark transition hover:border-primary hover:bg-[#DCE9FF] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary">
                        {s.trim().replace(/:$/, "")}…
                      </button>
                    ))}
                  </div>
                </div>
              )}
              <TekstVeld label={soort === "antwoord" ? "Jouw antwoord" : "Jouw tip"} labelVerborgen waarde={tekst} onWaarde={schrijf} min={info.min} max={info.max} rijen={5} voorbeeld="Schrijf zoals je het een vriend zou vertellen" veldRef={veld} />
            </>
          )}
          {metVerder && (
            <>
              <div aria-live="assertive">{fout && <p role="alert" className="font-lato mt-4 rounded-xl border border-red-300 bg-red-50 px-4 py-3 leading-relaxed text-red-900">{fout}</p>}</div>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <button type="button" onClick={verder} className={KNOP}>Verder <ArrowRight className="h-4 w-4" aria-hidden /></button>
              </div>
            </>
          )}
          <SchrijfVoorbeeld soort={soort} thema={thema} />
          <Checklist tekst={`${titel}\n${tekst}`} className="mt-8 border-t border-slate-200 pt-6" />
        </div>
      )}

      {stap === "toestemming" && (
        <div className="mt-6">
          <ToestemmingStap soort={soort} titel={titel.trim() || undefined} tekst={tekst.trim()} code={code} onCode={setCode} bezig={bezig} fout={fout} widget={widget} onTerug={() => { setFout(""); setStap("schrijven"); }} onInsturen={insturen} />
        </div>
      )}

      {stap === "zorg" && (
        <div className="mt-6 space-y-6">
          <p className="font-lato text-lg leading-relaxed text-slate-700">We plaatsen deze tekst niet en hebben hem ook niet bewaard. Wel willen we je iets meegeven: je hoeft hier niet alleen mee te blijven.</p>
          <ZorgKaart />
          <p className="font-lato leading-relaxed text-slate-600">Hebben we je verkeerd begrepen? Dan kun je je tekst aanpassen, of hem mailen naar info@allesis.nl.</p>
          <button type="button" onClick={() => setStap("schrijven")} className={KNOP_STIL}>Terug naar mijn tekst</button>
        </div>
      )}

      {stap === "klaar" && ontvangst && <div className="mt-6"><Klaar ontvangst={ontvangst} keuzes={keuzes} soort={soort} thema={thema} nogEen={nogEen} /></div>}
    </div>
  );
}
