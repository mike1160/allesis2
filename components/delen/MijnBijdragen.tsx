"use client";
import { useId, useState } from "react";
import Link from "next/link";
import { stuur } from "@/components/delen/meet";
import { KNOP, KNOP_STIL, LINK, VELD } from "@/components/delen/stijl";
import { padVan, SOORT_INFO, type Soort } from "@/lib/delen/soorten";

type Eigen = {
  id: string; slug: string | null; soort: Soort; titel: string; tekst: string; status: "in_wacht" | "goedgekeurd" | "afgewezen"; reden: string | null;
  openbaar: boolean; ai_licentie: boolean; aantal_hielp: number; aantal_herken: number; aantal_dank: number; ontvangen_op: string; geleverd: boolean;
};
type Actie = "intrekken" | "ai_uit" | "openbaar_uit";
type Vraag = { actie: Actie; id: string | null };

const STATUS = {
  in_wacht: "Wacht op controle",
  goedgekeurd: "Goedgekeurd",
  afgewezen: "Niet geplaatst",
} as const;

const BEVESTIG: Record<Actie, { kop: string; tekst: string; knop: string }> = {
  intrekken: {
    kop: "Deze tekst intrekken?",
    tekst: "We halen hem direct van de site en wissen de tekst. Dat kan niet ongedaan worden gemaakt. Zat hij al in een dataset die geleverd is, dan kunnen we hem daar niet meer uithalen. In nieuwe datasets komt hij niet meer.",
    knop: "Ja, intrekken",
  },
  ai_uit: {
    kop: "AI-licentie uitzetten?",
    tekst: "Je tekst komt niet meer in nieuwe datasets. Wat al geleverd is, kunnen we niet terughalen. Staat hij ook niet openbaar, dan wissen we hem helemaal.",
    knop: "Ja, uitzetten",
  },
  openbaar_uit: {
    kop: "Niet meer openbaar tonen?",
    tekst: "We halen de pagina direct weg. Zoekmachines kunnen nog een tijdje een oude versie laten zien. Gaf je geen toestemming voor de AI-licentie, dan wissen we de tekst helemaal.",
    knop: "Ja, van de site halen",
  },
};

export default function MijnBijdragen() {
  const id = useId();
  const [code, setCode] = useState("");
  const [lijst, setLijst] = useState<Eigen[] | null>(null);
  const [fout, setFout] = useState("");
  const [klaar, setKlaar] = useState("");
  const [bezig, setBezig] = useState(false);
  const [vraag, setVraag] = useState<Vraag | null>(null);

  async function haal(actie: "bekijk" | Actie, welke: string | null = null) {
    setBezig(true); setFout(""); setKlaar("");
    const r = await stuur<{ bijdragen: Eigen[]; geraakt: number }>("mijn", { code, actie, id: welke });
    setBezig(false); setVraag(null);
    if (!r.ok) { setFout(r.fout); return; }
    setLijst(r.bijdragen);
    if (actie !== "bekijk") setKlaar(actie === "intrekken" ? "Ingetrokken. De tekst is gewist." : "Aangepast. Je keuze geldt vanaf nu.");
  }

  const bevestiging = (v: Vraag) => (
    <div className="mt-4 rounded-2xl border-2 border-slate-400 bg-slate-50 p-5" role="alertdialog" aria-label={BEVESTIG[v.actie].kop}>
      <p className="font-sora text-lg font-bold text-[#0b1220]">{v.id ? BEVESTIG[v.actie].kop : "Alles intrekken?"}</p>
      <p className="font-lato mt-2 leading-relaxed text-slate-700">{BEVESTIG[v.actie].tekst}</p>
      <div className="mt-4 flex flex-wrap gap-3">
        <button type="button" autoFocus disabled={bezig} onClick={() => haal(v.actie, v.id)} className={KNOP}>{bezig ? "Bezig…" : v.id ? BEVESTIG[v.actie].knop : "Ja, alles intrekken"}</button>
        <button type="button" disabled={bezig} onClick={() => setVraag(null)} className={KNOP_STIL}>Laat maar staan</button>
      </div>
    </div>
  );

  return (
    <div>
      <form onSubmit={(e) => { e.preventDefault(); void haal("bekijk"); }} className="rounded-2xl border border-slate-200 bg-slate-50 p-5 md:p-7">
        <label htmlFor={id} className="font-sora block text-lg font-bold text-[#0b1220]">Je intrekcode</label>
        <p className="font-lato mt-1 text-slate-600">De 16 letters en cijfers die je na het insturen kreeg. Streepjes maken niet uit.</p>
        <input id={id} value={code} onChange={(e) => setCode(e.target.value)} placeholder="ABCD-EFGH-JKMN-PQRS" autoComplete="off" autoCapitalize="characters" spellCheck={false} className={`${VELD} mt-3 uppercase tracking-wider placeholder:normal-case`} aria-invalid={!!fout || undefined} />
        <button type="submit" disabled={bezig || !code.trim()} className={`${KNOP} mt-4 w-full sm:w-auto`}>{bezig ? "Zoeken…" : "Laat mijn bijdragen zien"}</button>
      </form>
      <div aria-live="polite">
        {fout && <p role="alert" className="font-lato mt-4 rounded-xl border border-red-300 bg-red-50 px-4 py-3 leading-relaxed text-red-900">{fout}</p>}
        {klaar && <p role="status" className="font-lato mt-4 rounded-xl border border-primary/50 bg-[#EFF5FF] px-4 py-3 font-bold text-[#0b1220]">{klaar}</p>}
      </div>

      {lijst && (
        <section className="mt-10" aria-label="Jouw bijdragen">
          <h2 className="font-sora text-2xl font-bold text-[#0b1220]">{lijst.length === 0 ? "Er staat niets meer van je" : lijst.length === 1 ? "Jouw bijdrage" : `Jouw ${lijst.length} bijdragen`}</h2>
          <ul className="mt-5 space-y-5">
            {lijst.map((b) => (
              <li key={b.id} className="rounded-2xl border border-slate-200 p-5 md:p-6">
                <p className="font-lato text-sm font-bold text-slate-600">{SOORT_INFO[b.soort].naam} · {STATUS[b.status]}</p>
                <p className="font-sora mt-2 text-lg font-bold text-[#0b1220]">{b.titel}</p>
                {b.tekst && b.tekst !== b.titel && <p className="font-lato mt-2 line-clamp-4 whitespace-pre-line break-words text-slate-700">{b.tekst}</p>}
                {b.status === "afgewezen" && <p className="font-lato mt-3 text-slate-700">{b.reden ? `Reden: ${b.reden}` : "Hij past niet bij de spelregels."} We wissen de tekst 30 dagen na de beoordeling.</p>}
                {b.status === "goedgekeurd" && b.openbaar && (
                  <p className="font-lato mt-3 text-[#0b1220]">
                    {b.aantal_hielp + b.aantal_herken + b.aantal_dank === 0 ? "Nog geen reacties. Dat zegt niets: de meeste mensen lezen en nemen het gewoon mee." : `Dit hielp mij: ${b.aantal_hielp} · Ik herken dit: ${b.aantal_herken} · Dankjewel: ${b.aantal_dank}`}
                  </p>
                )}
                <p className="font-lato mt-3 text-sm text-slate-600">Openbaar tonen: {b.openbaar ? "ja" : "nee"} · AI-licentie: {b.ai_licentie ? "ja" : "nee"}{b.geleverd ? " · Zat al in een geleverde dataset" : ""}</p>
                {vraag?.id === b.id ? bevestiging(vraag) : (
                  <div className="font-lato mt-3 flex flex-wrap gap-x-6">
                    {b.status === "goedgekeurd" && b.openbaar && b.slug && <Link href={padVan({ soort: b.soort, slug: b.slug })} className={`inline-flex min-h-[44px] items-center ${LINK}`}>Bekijk de pagina</Link>}
                    {b.ai_licentie && <button type="button" onClick={() => setVraag({ actie: "ai_uit", id: b.id })} className={`min-h-[44px] cursor-pointer ${LINK}`}>AI-licentie uitzetten</button>}
                    {b.openbaar && b.ai_licentie && <button type="button" onClick={() => setVraag({ actie: "openbaar_uit", id: b.id })} className={`min-h-[44px] cursor-pointer ${LINK}`}>Niet meer openbaar</button>}
                    <button type="button" onClick={() => setVraag({ actie: "intrekken", id: b.id })} className={`min-h-[44px] cursor-pointer ${LINK}`}>Intrekken</button>
                  </div>
                )}
              </li>
            ))}
          </ul>
          {lijst.length > 1 && (vraag && !vraag.id ? bevestiging(vraag) : <button type="button" onClick={() => setVraag({ actie: "intrekken", id: null })} className={`${KNOP_STIL} mt-6`}>Alles intrekken</button>)}
        </section>
      )}
    </div>
  );
}
