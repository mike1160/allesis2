"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, X, Loader2 } from "lucide-react";

type Check = { id: string; naam: string; ok: boolean; waarde?: string; uitleg: string };
type Resultaat = { domein: string; eindUrl: string; score: number; checks: Check[] };

export default function BeveiligingsCheck() {
  const [domein, setDomein] = useState("");
  const [bezig, setBezig] = useState(false);
  const [fout, setFout] = useState("");
  const [res, setRes] = useState<Resultaat | null>(null);

  async function check(e: React.FormEvent) {
    e.preventDefault();
    setBezig(true);
    setFout("");
    setRes(null);
    try {
      const r = await fetch("/api/beveiligingscheck", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ domein }),
      });
      const data = await r.json();
      if (!r.ok) setFout(data.error ?? "Er ging iets mis.");
      else setRes(data);
    } catch {
      setFout("Er ging iets mis. Probeer het opnieuw.");
    } finally {
      setBezig(false);
    }
  }

  const kleur = res ? (res.score >= 80 ? "text-primary" : res.score >= 50 ? "text-amber-600" : "text-red-600") : "";

  return (
    <div>
      <form onSubmit={check} className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor="bc-domein" className="sr-only">Domeinnaam</label>
        <input
          id="bc-domein"
          value={domein}
          onChange={(e) => setDomein(e.target.value)}
          placeholder="uwbedrijf.nl"
          required
          inputMode="url"
          autoComplete="url"
          className="font-lato flex-1 rounded-xl border border-slate-300 bg-white px-4 py-3.5 text-[16px] text-[#0b1220] outline-none focus:border-slate-500"
        />
        <button
          type="submit"
          disabled={bezig}
          className="font-lato inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 font-bold text-white transition hover:bg-primary-dark disabled:opacity-60"
        >
          {bezig && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
          {bezig ? "Controleren…" : "Check mijn website"}
        </button>
      </form>
      <p className="font-lato mt-2 text-xs text-slate-500">
        Wij lezen alleen de openbare headers van uw homepage. Er wordt niets opgeslagen.
      </p>

      {fout && <p role="alert" className="font-lato mt-5 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{fout}</p>}

      {res && (
        <div className="mt-8" aria-live="polite">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-5">
            <div>
              <p className="font-lato text-sm text-slate-500">Resultaat voor</p>
              <p className="font-sora text-xl font-bold text-[#0b1220]">{res.domein}</p>
            </div>
            <p className={`font-sora text-5xl font-bold ${kleur}`}>
              {res.score}
              <span className="text-xl text-slate-400">/100</span>
            </p>
          </div>
          <ul className="divide-y divide-slate-100">
            {res.checks.map((c) => (
              <li key={c.id} className="flex gap-3 py-4">
                {c.ok ? (
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-label="In orde" />
                ) : (
                  <X className="mt-0.5 h-5 w-5 shrink-0 text-red-600" aria-label="Ontbreekt" />
                )}
                <div className="min-w-0">
                  <p className="font-sora font-bold text-[#0b1220]">{c.naam}</p>
                  <p className="font-lato mt-0.5 text-[15px] leading-relaxed text-slate-600">{c.uitleg}</p>
                  {c.waarde && <code className="mt-1 block break-all text-xs text-slate-500">{c.waarde}</code>}
                </div>
              </li>
            ))}
          </ul>
          {res.score < 100 && (
            <div className="mt-6 rounded-xl bg-slate-50 p-5">
              <p className="font-sora font-bold text-[#0b1220]">Wilt u dit laten oplossen?</p>
              <p className="font-lato mt-1 text-[15px] text-slate-600">
                Bij hosting Zorgeloos bouwen wij uw website gratis opnieuw, met alle beveiliging standaard goed ingesteld.
              </p>
              <Link href="/hosting?pakket=zorgeloos#hosting-bestellen" className="font-lato mt-3 inline-block font-bold text-primary underline underline-offset-4">
                Bekijk hosting met gratis website
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
