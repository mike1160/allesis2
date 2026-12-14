"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ShieldCheck, ShieldAlert } from "lucide-react";
import { createClient } from "@/lib/supabase";

type Factor = { id: string; status: string; friendly_name?: string; factor_type: string };

/**
 * Tweestapsverificatie (2FA) via een authenticator-app (TOTP: Google Authenticator, Microsoft Authenticator,
 * 1Password, Authy). Gebouwd op Supabase Auth MFA.
 */
export default function TweeStapsInstellingen({ verplicht = false }: { verplicht?: boolean }) {
  const supabase = createClient();
  const router = useRouter();
  const [factoren, setFactoren] = useState<Factor[] | null>(null);
  const [nieuw, setNieuw] = useState<{ id: string; qr: string; secret: string } | null>(null);
  const [code, setCode] = useState("");
  const [bezig, setBezig] = useState(false);
  const [melding, setMelding] = useState("");

  const laad = useCallback(async () => {
    const { data } = await supabase.auth.mfa.listFactors();
    setFactoren((data?.all ?? []) as Factor[]);
  }, [supabase]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- eenmalig laden bij openen
    laad();
  }, [laad]);

  const actief = factoren?.find((f) => f.factor_type === "totp" && f.status === "verified");

  async function start() {
    setBezig(true);
    setMelding("");
    // Oude, nooit afgemaakte koppelingen opruimen.
    for (const f of factoren ?? []) {
      if (f.status !== "verified") await supabase.auth.mfa.unenroll({ factorId: f.id });
    }
    const { data, error } = await supabase.auth.mfa.enroll({ factorType: "totp", friendlyName: `Authenticator ${Date.now()}` });
    setBezig(false);
    if (error || !data) {
      setMelding("Instellen lukte niet. Probeer het opnieuw of mail info@allesis.nl.");
      return;
    }
    setNieuw({ id: data.id, qr: data.totp.qr_code, secret: data.totp.secret });
  }

  async function bevestig(e: React.FormEvent) {
    e.preventDefault();
    if (!nieuw) return;
    setBezig(true);
    setMelding("");
    const { error } = await supabase.auth.mfa.challengeAndVerify({ factorId: nieuw.id, code: code.trim() });
    setBezig(false);
    if (error) {
      setMelding("Die code klopt niet. Kijk of de tijd op uw telefoon goed staat en probeer de nieuwste code.");
      return;
    }
    setNieuw(null);
    setCode("");
    await laad();
    router.refresh();
  }

  async function uitschakelen() {
    if (!actief || !confirm("Weet u zeker dat u tweestapsverificatie wilt uitzetten? Uw account is dan minder goed beveiligd.")) return;
    setBezig(true);
    const { error } = await supabase.auth.mfa.unenroll({ factorId: actief.id });
    setBezig(false);
    if (error) {
      setMelding("Uitzetten lukte niet. Log opnieuw in met uw code en probeer het nog eens.");
      return;
    }
    await laad();
    router.refresh();
  }

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 md:p-7">
      <div className="flex items-start gap-3">
        {actief ? (
          <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-primary" aria-hidden />
        ) : (
          <ShieldAlert className="mt-0.5 h-6 w-6 shrink-0 text-amber-600" aria-hidden />
        )}
        <div className="min-w-0 flex-1">
          <h2 className="font-sora text-lg font-bold text-[#0b1220]">Tweestapsverificatie (2FA)</h2>
          {factoren === null ? (
            <p className="font-lato mt-1 text-sm text-slate-500">Laden…</p>
          ) : actief ? (
            <>
              <p className="font-lato mt-1 text-[15px] text-slate-600">
                Staat aan. Bij het inloggen vragen wij naast uw wachtwoord een code uit uw authenticator-app.
              </p>
              <button
                type="button"
                onClick={uitschakelen}
                disabled={bezig}
                className="font-lato mt-4 text-sm font-bold text-slate-500 underline hover:text-slate-800"
              >
                2FA uitzetten
              </button>
            </>
          ) : (
            <>
              <p className="font-lato mt-1 text-[15px] text-slate-600">
                {verplicht
                  ? "Voor dit onderdeel is tweestapsverificatie verplicht. Zet het hieronder in twee minuten aan."
                  : "Beveilig uw account extra: ook met uw wachtwoord kan niemand inloggen zonder de code op uw telefoon."}
              </p>
              {!nieuw && (
                <button
                  type="button"
                  onClick={start}
                  disabled={bezig}
                  className="font-lato mt-4 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-white transition hover:bg-primary-dark disabled:opacity-60"
                >
                  {bezig ? "Bezig…" : "2FA instellen"}
                </button>
              )}
            </>
          )}

          {nieuw && (
            <form onSubmit={bevestig} className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-5">
              <ol className="font-lato list-decimal space-y-1 pl-5 text-sm text-slate-700">
                <li>Open uw authenticator-app (bijv. Google of Microsoft Authenticator, 1Password).</li>
                <li>Scan de QR-code, of voer de sleutel handmatig in.</li>
                <li>Vul de 6-cijferige code in die de app toont.</li>
              </ol>
              <div className="mt-4 flex flex-wrap items-center gap-5">
                {/* eslint-disable-next-line @next/next/no-img-element -- QR is een data-URL van Supabase */}
                <img src={nieuw.qr} alt="QR-code voor uw authenticator-app" width={168} height={168} className="rounded-lg bg-white p-2" />
                <div className="min-w-0">
                  <p className="font-lato text-xs font-bold uppercase tracking-wider text-slate-500">Sleutel</p>
                  <code className="mt-1 block break-all rounded bg-white px-2 py-1 font-mono text-sm text-slate-800">{nieuw.secret}</code>
                </div>
              </div>
              <label htmlFor="totp-code" className="font-lato mt-5 block text-sm font-bold text-slate-700">
                Code uit de app
              </label>
              <div className="mt-2 flex gap-2">
                <input
                  id="totp-code"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  pattern="[0-9]{6}"
                  maxLength={6}
                  required
                  value={code}
                  onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
                  className="font-lato w-36 rounded-lg border border-slate-300 px-3 py-2.5 text-lg tracking-[0.3em] outline-none focus:border-slate-500"
                />
                <button
                  type="submit"
                  disabled={bezig || code.length !== 6}
                  className="font-lato rounded-lg bg-[#0b1220] px-5 font-bold text-white disabled:opacity-50"
                >
                  Bevestigen
                </button>
              </div>
            </form>
          )}

          {melding && (
            <p role="alert" className="font-lato mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
              {melding}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
