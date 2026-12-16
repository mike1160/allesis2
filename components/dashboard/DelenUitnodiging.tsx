"use client";
import { useSyncExternalStore } from "react";
import Link from "next/link";

const SLEUTEL = "delen-uitnodiging-weg";
const luisteraars = new Set<() => void>();
const abonneer = (f: () => void) => { luisteraars.add(f); return () => { luisteraars.delete(f); }; };
const weg = () => { try { return localStorage.getItem(SLEUTEL) === "1"; } catch { return false; } };

/** Vrijblijvende uitnodiging. Eén keer wegklikken is genoeg. De link bevat niets over de klant. */
export default function DelenUitnodiging() {
  const verborgen = useSyncExternalStore(abonneer, weg, () => true);
  if (verborgen) return null;
  return (
    <section aria-labelledby="delen-uitnodiging" className="font-lato mt-8 rounded-xl border border-slate-200 bg-white p-6">
      <h2 id="delen-uitnodiging" className="font-sora text-lg font-bold text-slate-900">Wat had u willen weten toen u begon?</h2>
      <p className="mt-2 max-w-2xl leading-relaxed text-slate-600">Op Allesis Delen helpt u een ander met één tip uit uw praktijk. Dat gaat zonder naam en staat los van uw account: wij zien niet dat het van u komt. Meedoen hoeft niet en verandert niets aan uw dienstverlening.</p>
      <div className="mt-4 flex flex-wrap items-center gap-5">
        <Link href="/delen/tip?thema=ondernemen" prefetch={false} className="inline-flex min-h-[44px] items-center rounded-lg bg-primary px-5 font-bold text-white hover:bg-primary-dark">Deel een tip</Link>
        <button type="button" onClick={() => { try { localStorage.setItem(SLEUTEL, "1"); } catch {} luisteraars.forEach((f) => f()); }} className="min-h-[44px] cursor-pointer font-bold text-slate-600 underline underline-offset-4">Niet meer tonen</button>
      </div>
    </section>
  );
}
