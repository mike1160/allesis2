"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { stuur } from "@/components/delen/meet";
import { KNOP, KNOP_STIL } from "@/components/delen/stijl";
import type { BeheerRij } from "@/components/delen/beheer/types";
import { MELDREDENEN } from "@/lib/delen/meldredenen";
import { padVan, SOORT_INFO } from "@/lib/delen/soorten";
import { themaVan } from "@/lib/delen/themas";

const MODERATIE = {
  schoon: { tekst: "Automatische controle: niets gevonden", stijl: "bg-[#EAF3DE] text-[#24420c]" },
  twijfel: { tekst: "Automatische controle: twijfel", stijl: "bg-amber-100 text-amber-950" },
  niet_gecontroleerd: { tekst: "Niet automatisch gecontroleerd", stijl: "bg-slate-200 text-slate-800" },
};

/** Vaste redenen: de deler ziet ze bij zijn intrekcode. */
const AFWIJZINGEN = [
  "Er staat iets in waardoor iemand herkenbaar is.",
  "De tekst past niet bij de spelregels.",
  "Het is reclame.",
  "Er staat te weinig in waar een ander iets aan heeft.",
  "Het advies kan gevaarlijk zijn voor een ander.",
];

type Uitslag = "goedgekeurd" | "afgewezen" | "in_wacht";
const KNOPTEKST: Record<Uitslag, string> = { goedgekeurd: "Goedkeuren", afgewezen: "Afwijzen", in_wacht: "Offline, terug in de wachtrij" };

export default function Wachtrij({ rijen, acties, leeg }: { rijen: BeheerRij[]; acties: Uitslag[]; leeg: string }) {
  const router = useRouter();
  const [gekozen, setGekozen] = useState<string[]>([]);
  const [reden, setReden] = useState(AFWIJZINGEN[0]);
  const [bezig, setBezig] = useState(false);
  const [melding, setMelding] = useState("");
  const [fout, setFout] = useState("");
  const ids = gekozen.filter((id) => rijen.some((r) => r.id === id));

  async function doe(body: object, klaar: (aantal: number) => string) {
    setBezig(true); setFout(""); setMelding("");
    const r = await stuur<{ aantal: number }>("beheer", body);
    setBezig(false);
    if (!r.ok) { setFout(r.fout); return; }
    setMelding(klaar(r.aantal));
    setGekozen([]);
    router.refresh();
  }
  const beoordeel = (welke: string[], status: Uitslag) =>
    doe({ actie: "beoordelen", ids: welke, status, reden: status === "afgewezen" ? reden : null }, (n) => `${n} ${n === 1 ? "bijdrage" : "bijdragen"} ${status === "in_wacht" ? "teruggezet in de wachtrij" : status}.`);

  return (
    <div>
      <div className="sticky top-20 z-10 rounded-2xl border border-slate-300 bg-white p-4">
        <div className="font-lato flex flex-wrap items-center gap-3">
          <label className="flex min-h-[44px] cursor-pointer items-center gap-3 font-bold text-[#0b1220]">
            <input type="checkbox" className="h-5 w-5 accent-[#3B6D11]" checked={ids.length > 0 && ids.length === rijen.length} disabled={!rijen.length} onChange={(e) => setGekozen(e.target.checked ? rijen.map((r) => r.id) : [])} />
            {ids.length ? `${ids.length} gekozen` : "Alles kiezen"}
          </label>
          {acties.map((a) => <button key={a} type="button" disabled={bezig || !ids.length} onClick={() => beoordeel(ids, a)} className={`${a === "goedgekeurd" ? KNOP : KNOP_STIL} !min-h-[44px] !px-4`}>{KNOPTEKST[a]}</button>)}
          {acties.includes("afgewezen") && (
            <label className="flex flex-1 flex-wrap items-center gap-2 text-slate-700">Reden bij afwijzen
              <select value={reden} onChange={(e) => setReden(e.target.value)} className="min-h-[44px] min-w-0 flex-1 rounded-lg border border-slate-400 bg-white px-3">{AFWIJZINGEN.map((r) => <option key={r}>{r}</option>)}</select>
            </label>
          )}
        </div>
        <div aria-live="polite" className="font-lato">
          {melding && <p className="mt-2 font-bold text-[#24420c]">{melding}</p>}
          {fout && <p role="alert" className="mt-2 font-bold text-red-800">{fout}</p>}
        </div>
      </div>

      {!rijen.length && <p className="font-lato mt-6 text-lg text-slate-700">{leeg}</p>}
      <ul className="mt-5 space-y-4">
        {rijen.map((r) => (
          <li key={r.id} className={`rounded-2xl border bg-white p-5 ${ids.includes(r.id) ? "border-primary" : "border-slate-200"}`}>
            <div className="flex gap-4">
              <input type="checkbox" aria-label={`Kies: ${r.titel}`} className="mt-1 h-5 w-5 shrink-0 cursor-pointer accent-[#3B6D11]" checked={ids.includes(r.id)} onChange={(e) => setGekozen((g) => (e.target.checked ? [...g, r.id] : g.filter((x) => x !== r.id)))} />
              <div className="min-w-0 flex-1">
                <p className="font-lato flex flex-wrap items-center gap-2 text-sm text-slate-700">
                  <strong>{SOORT_INFO[r.soort].naam}</strong> {themaVan(r.thema)?.naam}
                  <span className={`rounded-full px-2.5 py-0.5 font-bold ${MODERATIE[r.moderatie].stijl}`}>{MODERATIE[r.moderatie].tekst}</span>
                  {r.signalen.map((s) => <span key={s} className="rounded-full bg-amber-100 px-2.5 py-0.5 font-bold text-amber-950">{s.replace(/_/g, " ")}</span>)}
                  {r.herkomst === "team" && <span className="rounded-full bg-[#0b1220] px-2.5 py-0.5 font-bold text-white">Team</span>}
                </p>
                {r.vraag && <p className="font-lato mt-2 text-slate-700">Antwoord op: {r.vraag.titel}</p>}
                {!r.tekst.startsWith(r.titel.replace(/…$/, "")) && <h2 className="font-sora mt-2 text-lg font-bold text-[#0b1220]">{r.titel}</h2>}
                <p className="font-lato mt-2 whitespace-pre-line break-words text-lg leading-relaxed text-[#0b1220]">{r.tekst}</p>
                <p className="font-lato mt-3 text-sm text-slate-600">
                  Openbaar: <strong>{r.openbaar ? "ja" : "nee"}</strong>. AI-licentie: <strong>{r.ai_licentie ? "ja" : "nee"}</strong>. Kwaliteit {r.kwaliteit} van 100. Ontvangen {new Date(r.ontvangen_op).toLocaleDateString("nl-NL", { day: "numeric", month: "long", timeZone: "Europe/Amsterdam" })}.
                  {r.reden ? ` Reden: ${r.reden}` : ""}
                </p>
                {!!r.meldingen?.length && (
                  <div className="mt-4 rounded-xl border border-amber-300 bg-amber-50 p-4">
                    <ul className="font-lato space-y-1 text-[#0b1220]">{r.meldingen.map((m, i) => <li key={i}><strong>{MELDREDENEN[m.reden as keyof typeof MELDREDENEN] ?? m.reden}</strong>{m.toelichting ? `: ${m.toelichting}` : ""}</li>)}</ul>
                    <button type="button" disabled={bezig} onClick={() => doe({ actie: "meldingen_afhandelen", id: r.id }, () => "Meldingen afgehandeld.")} className={`${KNOP_STIL} mt-3 !min-h-[44px] !px-4`}>Meldingen afhandelen</button>
                  </div>
                )}
                <div className="font-lato mt-3 flex flex-wrap items-center gap-x-5">
                  {acties.map((a) => <button key={a} type="button" disabled={bezig} onClick={() => beoordeel([r.id], a)} className="min-h-[44px] cursor-pointer font-bold text-primary underline underline-offset-4 disabled:text-slate-500">{KNOPTEKST[a]}</button>)}
                  {r.status === "goedgekeurd" && r.openbaar && r.slug && <a href={padVan({ soort: r.soort, slug: r.slug })} target="_blank" rel="noopener" className="inline-flex min-h-[44px] items-center text-slate-700 underline underline-offset-4">Bekijk de pagina</a>}
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
