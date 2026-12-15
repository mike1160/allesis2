"use client";
import { useId, useRef, useState } from "react";
import { Flag } from "lucide-react";
import TurnstileWidget from "@/components/forms/TurnstileWidget";
import { stuur } from "@/components/delen/meet";
import { KNOP, KNOP_STIL, VELD } from "@/components/delen/stijl";
import { MELDREDENEN } from "@/lib/delen/meldredenen";

export default function MeldKnop({ id }: { id: string }) {
  const veldId = useId();
  const dialoog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [reden, setReden] = useState("");
  const [toelichting, setToelichting] = useState("");
  const [token, setToken] = useState<string | null>(null);
  const [widget, setWidget] = useState(0);
  const [fout, setFout] = useState("");
  const [bezig, setBezig] = useState(false);
  const [klaar, setKlaar] = useState(false);

  async function meld(e: React.FormEvent) {
    e.preventDefault();
    if (!reden) return setFout("Kies wat er aan de hand is.");
    if (!token) return setFout("De controle of je een mens bent is nog bezig. Wacht een tel.");
    setBezig(true);
    const r = await stuur("melden", { id, reden, toelichting, turnstileToken: token });
    setBezig(false);
    if (r.ok) { setKlaar(true); setFout(""); } else { setFout(r.fout); setToken(null); setWidget((w) => w + 1); }
  }

  return (
    <>
      <button type="button" onClick={() => { setOpen(true); dialoog.current?.showModal(); }} className="font-lato inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg px-2 text-base text-slate-600 underline-offset-4 hover:text-[#0b1220] hover:underline">
        <Flag className="h-4 w-4" aria-hidden /> Meld deze tekst
      </button>
      <dialog ref={dialoog} onClose={() => setOpen(false)} aria-labelledby={`${veldId}k`} className="m-auto w-[min(34rem,calc(100vw-2rem))] rounded-2xl p-6 backdrop:bg-black/50 md:p-8">
        {klaar ? (
          <div role="status">
            <h2 id={`${veldId}k`} className="font-sora text-2xl font-bold text-[#0b1220]">Dankjewel, we kijken ernaar</h2>
            <p className="font-lato mt-3 leading-relaxed text-slate-700">Iemand van ons leest deze tekst nog eens na. Bij drie meldingen halen we een tekst meteen offline tot dat gebeurd is.</p>
            <button type="button" onClick={() => dialoog.current?.close()} className={`${KNOP} mt-6`}>Sluiten</button>
          </div>
        ) : (
          <form onSubmit={meld}>
            <h2 id={`${veldId}k`} className="font-sora text-2xl font-bold text-[#0b1220]">Wat is er aan de hand?</h2>
            <fieldset className="mt-4">
              <legend className="sr-only">Reden</legend>
              {Object.entries(MELDREDENEN).map(([k, v]) => (
                <label key={k} className="font-lato flex min-h-[48px] cursor-pointer items-center gap-3 text-[#0b1220]">
                  <input type="radio" name="reden" value={k} checked={reden === k} onChange={() => setReden(k)} className="h-5 w-5 accent-primary" />{v}
                </label>
              ))}
            </fieldset>
            <label htmlFor={`${veldId}t`} className="font-lato mt-3 block font-bold text-[#0b1220]">Toelichting, als je wilt</label>
            <textarea id={`${veldId}t`} value={toelichting} onChange={(e) => setToelichting(e.target.value)} maxLength={500} rows={2} className={`${VELD} mt-1.5 text-base`} />
            {open && <div className="mt-3"><TurnstileWidget key={widget} onToken={setToken} /></div>}
            {fout && <p role="alert" className="font-lato mt-3 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-red-900">{fout}</p>}
            <div className="mt-5 flex flex-wrap gap-3">
              <button type="submit" disabled={bezig} className={KNOP}>{bezig ? "Versturen…" : "Melden"}</button>
              <button type="button" onClick={() => dialoog.current?.close()} className={KNOP_STIL}>Toch niet</button>
            </div>
          </form>
        )}
      </dialog>
    </>
  );
}
