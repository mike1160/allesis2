"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { stuur } from "@/components/delen/meet";
import { KNOP, KNOP_STIL, VELD } from "@/components/delen/stijl";
import { SOORT_INFO, SOORTEN } from "@/lib/delen/soorten";
import { THEMAS } from "@/lib/delen/themas";
import { leverbaar, WACHTDAGEN } from "@/lib/delen/toestemming";

type Voorbeeld = { aantal: number; aantalUitgesloten: number; uitgesloten: { id: string; titel: string; reden: string }[] };
const KIES = `${VELD} mt-1 !py-2.5 !text-base`;

export default function Export() {
  const router = useRouter();
  const [thema, setThema] = useState("");
  const [soort, setSoort] = useState("");
  const [minKwaliteit, setMin] = useState(0);
  const [afnemer, setAfnemer] = useState("");
  const [doel, setDoel] = useState("");
  const [voorbeeld, setVoorbeeld] = useState<Voorbeeld | null>(null);
  const [bezig, setBezig] = useState(false);
  const [fout, setFout] = useState("");
  const [klaar, setKlaar] = useState("");
  const afnemers = leverbaar();
  const filter = { thema: thema || null, soort: soort || null, minKwaliteit };
  const wijzig = <T,>(f: (v: T) => void) => (v: T) => { f(v); setVoorbeeld(null); setKlaar(""); };

  async function bekijk() {
    setBezig(true); setFout(""); setKlaar("");
    const r = await stuur<Voorbeeld>("beheer", { actie: "export_voorbeeld", ...filter });
    setBezig(false);
    if (r.ok) setVoorbeeld(r); else setFout(r.fout);
  }
  async function maak() {
    setBezig(true); setFout("");
    try {
      const r = await fetch("/api/delen/beheer", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ actie: "export", ...filter, afnemer, doel }) });
      if (!r.ok) throw new Error((await r.json()).fout);
      const naam = r.headers.get("content-disposition")?.match(/filename="([^"]+)"/)?.[1] ?? "allesis-delen.jsonl";
      const url = URL.createObjectURL(await r.blob());
      Object.assign(document.createElement("a"), { href: url, download: naam }).click();
      setTimeout(() => URL.revokeObjectURL(url), 10_000);
      setKlaar(`${naam} staat bij je downloads. De export staat in het logboek hieronder.`);
      setVoorbeeld(null);
      router.refresh();
    } catch (e) {
      setFout(e instanceof Error && e.message ? e.message : "De export lukte niet.");
    }
    setBezig(false);
  }

  return (
    <div className="font-lato rounded-2xl border border-slate-200 bg-white p-5 md:p-7">
      <h2 className="font-sora text-xl font-bold text-[#0b1220]">Nieuwe export</h2>
      <p className="mt-2 max-w-3xl leading-relaxed text-slate-700">Alleen goedgekeurde teksten waarbij de schrijver zelf het AI-vinkje zette. Een tweede controle haalt teksten eruit met een mogelijke naam of een gevoelig onderwerp. In het bestand staan nummer, soort, thema, titel en tekst.</p>
      <div className="mt-5 grid gap-4 md:grid-cols-3">
        <label className="font-bold text-[#0b1220]">Thema<select value={thema} onChange={(e) => wijzig(setThema)(e.target.value)} className={KIES}><option value="">Alle thema&apos;s</option>{THEMAS.map((t) => <option key={t.slug} value={t.slug}>{t.naam}</option>)}</select></label>
        <label className="font-bold text-[#0b1220]">Soort<select value={soort} onChange={(e) => wijzig(setSoort)(e.target.value)} className={KIES}><option value="">Alle soorten</option>{SOORTEN.map((s) => <option key={s} value={s}>{SOORT_INFO[s].naam}</option>)}</select></label>
        <label className="font-bold text-[#0b1220]">Kwaliteit vanaf<input type="number" min={0} max={100} value={minKwaliteit} onChange={(e) => wijzig(setMin)(Math.min(100, Math.max(0, Math.round(Number(e.target.value)) || 0)))} className={KIES} /></label>
      </div>
      <button type="button" onClick={bekijk} disabled={bezig} className={`${KNOP_STIL} mt-5`}>Controleer wat er meegaat</button>

      {voorbeeld && (
        <div className="mt-6 border-t border-slate-200 pt-6">
          <p className="text-lg text-[#0b1220]"><strong>{voorbeeld.aantal}</strong> {voorbeeld.aantal === 1 ? "tekst gaat" : "teksten gaan"} mee, <strong>{voorbeeld.aantalUitgesloten}</strong> niet.</p>
          {voorbeeld.uitgesloten.length > 0 && (
            <details className="mt-2"><summary className="min-h-[44px] cursor-pointer py-2 font-bold">Wat valt af en waarom</summary>
              <ul className="mt-1 max-h-72 space-y-1 overflow-y-auto text-slate-700">{voorbeeld.uitgesloten.map((u) => <li key={u.id}>{u.titel}: {u.reden}</li>)}</ul>
            </details>
          )}
          {!afnemers.length && <p className="mt-4 max-w-3xl rounded-xl bg-amber-50 px-4 py-3 leading-relaxed text-amber-950">Leveren kan nog niet. Eerst moet er een getekend licentiecontract zijn, en moet de afnemer {WACHTDAGEN} dagen op de transparantiepagina staan. Zo kan een schrijver zich nog bedenken.</p>}
          {voorbeeld.aantal > 0 && afnemers.length > 0 && (
            <form onSubmit={(e) => { e.preventDefault(); void maak(); }} className="mt-5 space-y-4">
              <label className="block font-bold text-[#0b1220]">Aan wie lever je dit?<select required value={afnemer} onChange={(e) => setAfnemer(e.target.value)} className={KIES}><option value="">Kies een afnemer</option>{afnemers.map((a) => <option key={a.naam}>{a.naam}</option>)}</select></label>
              <label className="block font-bold text-[#0b1220]">Waarvoor mag de afnemer het gebruiken?<input required minLength={2} maxLength={500} value={doel} onChange={(e) => setDoel(e.target.value)} className={KIES} /></label>
              <p className="text-slate-700">Deze export wordt vastgelegd met jouw naam, het moment en de afnemer. Dat kun je later niet wissen.</p>
              <button type="submit" disabled={bezig} className={KNOP}>{bezig ? "Bezig…" : `Leg vast en download ${voorbeeld.aantal}`}</button>
            </form>
          )}
        </div>
      )}
      {fout && <p role="alert" className="mt-4 font-bold text-red-800">{fout}</p>}
      {klaar && <p role="status" className="mt-4 font-bold text-[#062A73]">{klaar}</p>}
    </div>
  );
}
