"use client";
import { useId, useState } from "react";
import { Send } from "lucide-react";
import TurnstileWidget from "@/components/forms/TurnstileWidget";
import { KNOP, KNOP_STIL, LINK, VELD } from "@/components/delen/stijl";
import { controleerKeuzes, GEEN_BETALING, TOESTEMMINGEN, type Keuzes, type ToestemmingSoort } from "@/lib/delen/toestemming";

const UITLEG = "/delen/wat-gebeurt-er-met-mijn-tekst";

type Props = {
  soort: string; titel?: string; tekst: string; code: string; onCode: (c: string) => void; bezig: boolean; fout: string; widget: number;
  onTerug: () => void; onInsturen: (k: Keuzes, token: string) => void;
};

/** Laatste scherm: zo staat de tekst er straks, wat mogen wij ermee, insturen. Beide vinkjes staan uit. */
export default function ToestemmingStap({ soort, titel, tekst, code, onCode, bezig, fout, widget, onTerug, onInsturen }: Props) {
  const id = useId();
  const [keuzes, setKeuzes] = useState<Keuzes>({ openbaar: false, ai_licentie: false });
  const [token, setToken] = useState<string | null>(null);
  const [eigen, setEigen] = useState("");
  const melding = eigen || fout;

  function insturen() {
    const f = controleerKeuzes(soort, keuzes) ?? (token ? null : "De controle of je een mens bent is nog bezig. Wacht een tel en probeer het opnieuw.");
    setEigen(f ?? "");
    if (!f) { onInsturen(keuzes, token!); setToken(null); }
  }

  return (
    <div>
      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 md:p-6">
        <p className="font-lato text-sm font-bold text-slate-600">Dit stuur je in</p>
        {titel && <p className="font-sora mt-2 text-xl font-bold text-[#0b1220]">{titel}</p>}
        {tekst && <p className="font-lato mt-2 max-h-80 overflow-y-auto whitespace-pre-line break-words text-lg leading-relaxed text-[#0b1220]">{tekst}</p>}
        <button type="button" onClick={onTerug} className={`font-lato mt-2 min-h-[44px] cursor-pointer ${LINK}`}>Nog iets aanpassen</button>
      </div>

      <fieldset className="mt-8">
        <legend className="font-sora text-xl font-bold text-[#0b1220]">Wat mogen wij ermee doen?</legend>
        <p className="font-lato mt-2 leading-relaxed text-slate-600">Jij kiest. Eén vinkje is genoeg, en je kunt je later bedenken.</p>
        <div className="mt-4 space-y-3">
          {(Object.keys(TOESTEMMINGEN) as ToestemmingSoort[]).map((s) => {
            const t = TOESTEMMINGEN[s];
            return (
              <div key={s} className="rounded-2xl border border-slate-300 p-5 has-[:checked]:border-primary has-[:checked]:bg-[#F4F8EC]">
                <label className="font-lato flex cursor-pointer items-start gap-4">
                  <input type="checkbox" checked={keuzes[s]} onChange={(e) => { setKeuzes({ ...keuzes, [s]: e.target.checked }); setEigen(""); }} aria-describedby={`${id}${s}`} className="mt-0.5 h-7 w-7 shrink-0 cursor-pointer accent-primary" />
                  <span className="text-lg font-bold leading-snug text-[#0b1220]">{t.label}</span>
                </label>
                <p id={`${id}${s}`} className="font-lato mt-2 pl-11 leading-relaxed text-slate-600">
                  {t.uitleg}{" "}
                  <a href={`${UITLEG}#${t.anker}`} target="_blank" className={LINK}>Meer uitleg<span className="sr-only"> over {s === "openbaar" ? "openbaar tonen" : "de AI-licentie"}, opent in een nieuw tabblad</span></a>
                </p>
              </div>
            );
          })}
        </div>
      </fieldset>
      <p className="font-lato mt-4 leading-relaxed text-slate-600">{GEEN_BETALING}</p>

      <details open={!!code || undefined} className="font-lato mt-5">
        <summary className="min-h-[44px] cursor-pointer py-2 font-bold text-[#0b1220]">Ik heb al een intrekcode van een eerdere bijdrage</summary>
        <label htmlFor={`${id}c`} className="mt-2 block text-slate-600">Vul hem in, dan vallen al je bijdragen onder dezelfde code. Niet verplicht.</label>
        <input id={`${id}c`} value={code} onChange={(e) => onCode(e.target.value)} placeholder="ABCD-EFGH-JKMN-PQRS" autoComplete="off" autoCapitalize="characters" spellCheck={false} className={`${VELD} mt-2 uppercase placeholder:normal-case`} />
      </details>

      <div className="mt-6"><TurnstileWidget key={widget} onToken={setToken} /></div>
      <div aria-live="assertive">{melding && <p role="alert" className="font-lato mt-4 rounded-xl border border-red-300 bg-red-50 px-4 py-3 leading-relaxed text-red-900">{melding}</p>}</div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row-reverse sm:justify-end">
        <button type="button" onClick={insturen} disabled={bezig} className={KNOP}><Send className="h-4 w-4" aria-hidden />{bezig ? "Even nakijken…" : "Insturen"}</button>
        <button type="button" onClick={onTerug} disabled={bezig} className={KNOP_STIL}>Terug</button>
      </div>
      <p className="font-lato mt-4 text-sm leading-relaxed text-slate-600">
        Met insturen bevestig je dat je 16 jaar of ouder bent, dat je de tekst zelf schreef en dat er niemand in te herkennen is. Je gaat ook akkoord met de <a href="/voorwaarden#delen" target="_blank" className="underline">spelregels</a>. Hoe we met gegevens omgaan staat in de <a href="/privacy#delen" target="_blank" className="underline">privacyverklaring</a>. Voor een automatische controle kan je tekst naar een AI-dienst in de Verenigde Staten gaan, zonder gegevens over jou.
      </p>
    </div>
  );
}
