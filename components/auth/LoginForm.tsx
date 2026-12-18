"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase";
import { useRouter, useSearchParams } from "next/navigation";

/** Inloggen met wachtwoord, daarna (als ingesteld) een tweede stap met de code uit de authenticator-app. */
export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [stap, setStap] = useState<"wachtwoord" | "code" | "vergeten">("wachtwoord");
  const [verstuurd, setVerstuurd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();
  const searchParams = useSearchParams();
  const supabase = createClient();

  // Doorgestuurd vanaf het dashboard omdat de 2FA-code nog ontbreekt.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- eenmalig op basis van de URL
    if (searchParams.get("stap") === "2fa") setStap("code");
    else if (searchParams.get("stap") === "vergeten") setStap("vergeten");
  }, [searchParams]);

  const naarDashboard = () => {
    const terug = searchParams.get("terug");
    router.push(terug && terug.startsWith("/") && !terug.startsWith("//") ? terug : "/dashboard");
    router.refresh();
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      setError("Onjuist e-mailadres of wachtwoord.");
      setLoading(false);
      return;
    }
    const { data: aal } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
    setLoading(false);
    if (aal?.nextLevel === "aal2" && aal.currentLevel !== "aal2") {
      setStap("code");
      return;
    }
    naarDashboard();
  };

  // Altijd dezelfde melding, zodat niemand kan uitzoeken welke e-mailadressen een account hebben.
  const handleVergeten = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo: `${window.location.origin}/nieuw-wachtwoord`,
    });
    setLoading(false);
    if (error && error.status === 429) {
      setError("U heeft het net al geprobeerd. Wacht een paar minuten en probeer het opnieuw.");
      return;
    }
    setVerstuurd(true);
  };

  const handleCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    const { data } = await supabase.auth.mfa.listFactors();
    const factor = data?.totp?.find((f) => f.status === "verified");
    if (!factor) {
      setLoading(false);
      setError("Geen authenticator gekoppeld. Log opnieuw in.");
      setStap("wachtwoord");
      return;
    }
    const { error } = await supabase.auth.mfa.challengeAndVerify({ factorId: factor.id, code: code.trim() });
    setLoading(false);
    if (error) {
      setError("Die code klopt niet. Probeer de nieuwste code uit uw app.");
      return;
    }
    naarDashboard();
  };

  const inputStyle = { width: "100%", padding: "12px 14px", border: "1px solid #e2e6f0", borderRadius: 8, fontFamily: "Lato, sans-serif", fontSize: 15, color: "#0f172a", outline: "none", background: "#f8f9fc", boxSizing: "border-box" as const };
  const labelStyle = { fontFamily: "Lato, sans-serif", fontSize: 13, fontWeight: 700, color: "#374151", display: "block", marginBottom: 6 };
  const knop = { padding: "13px", background: "#0B4FD0", color: "white", border: "none", borderRadius: 8, fontFamily: "Lato, sans-serif", fontWeight: 700, fontSize: 15, cursor: loading ? "not-allowed" : "pointer", opacity: loading ? 0.7 : 1 } as const;
  const fout = error ? <p role="alert" style={{ fontFamily: "Lato, sans-serif", fontSize: 14, color: "#dc2626", background: "#fef2f2", padding: "10px 14px", borderRadius: 8, margin: 0 }}>{error}</p> : null;

  return (
    <div style={{ background: "white", border: "1px solid #e2e6f0", borderRadius: 16, padding: "36px 32px", boxShadow: "0 4px 24px rgba(0,0,0,0.06)" }}>
      {stap === "vergeten" ? (
        verstuurd ? (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <p style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 18, color: "#0f172a", margin: 0 }}>Kijk in uw mail</p>
            <p style={{ fontFamily: "Lato, sans-serif", fontSize: 15, lineHeight: 1.6, color: "#475569", margin: 0 }}>
              Heeft dit e-mailadres een account bij Allesis, dan krijgt u binnen enkele minuten een mail met een link. Via die link kiest u een nieuw wachtwoord. Niets ontvangen? Kijk ook in uw spam-map.
            </p>
            <button type="button" onClick={() => { setStap("wachtwoord"); setVerstuurd(false); }} style={knop}>Terug naar inloggen</button>
          </div>
        ) : (
          <form onSubmit={handleVergeten} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div>
              <p style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 18, color: "#0f172a", margin: "0 0 6px" }}>Wachtwoord vergeten</p>
              <p style={{ fontFamily: "Lato, sans-serif", fontSize: 14, color: "#64748b", margin: 0 }}>Vul uw e-mailadres in. U krijgt een mail met een link om een nieuw wachtwoord te kiezen.</p>
            </div>
            <div>
              <label style={labelStyle} htmlFor="vergeten-email">E-mailadres</label>
              <input id="vergeten-email" type="email" autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="u@bedrijf.nl" required style={inputStyle} />
            </div>
            {fout}
            <button type="submit" disabled={loading} style={knop}>
              {loading ? "Bezig..." : "Stuur mij een link →"}
            </button>
            <button type="button" onClick={() => { setStap("wachtwoord"); setError(""); }} style={{ background: "none", border: "none", fontFamily: "Lato, sans-serif", fontSize: 13, color: "#64748b", textDecoration: "underline", cursor: "pointer" }}>
              Terug naar inloggen
            </button>
          </form>
        )
      ) : stap === "wachtwoord" ? (
        <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div>
            <label style={labelStyle} htmlFor="login-email">E-mailadres</label>
            <input id="login-email" type="email" autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="u@bedrijf.nl" required style={inputStyle} />
          </div>
          <div>
            <label style={labelStyle} htmlFor="login-wachtwoord">Wachtwoord</label>
            <input id="login-wachtwoord" type="password" autoComplete="current-password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" required style={inputStyle} />
            <button type="button" onClick={() => { setStap("vergeten"); setError(""); }} style={{ marginTop: 8, background: "none", border: "none", padding: 0, fontFamily: "Lato, sans-serif", fontSize: 13, fontWeight: 700, color: "#0B4FD0", cursor: "pointer" }}>
              Wachtwoord vergeten?
            </button>
          </div>
          {fout}
          <button type="submit" disabled={loading} style={knop}>
            {loading ? "Bezig..." : "Inloggen →"}
          </button>
        </form>
      ) : (
        <form onSubmit={handleCode} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div>
            <p style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 18, color: "#0f172a", margin: "0 0 6px" }}>Tweestapsverificatie</p>
            <p style={{ fontFamily: "Lato, sans-serif", fontSize: 14, color: "#64748b", margin: 0 }}>Vul de 6-cijferige code in uit uw authenticator-app.</p>
          </div>
          <div>
            <label style={labelStyle} htmlFor="login-code">Code</label>
            <input
              id="login-code"
              inputMode="numeric"
              autoComplete="one-time-code"
              pattern="[0-9]{6}"
              maxLength={6}
              autoFocus
              required
              value={code}
              onChange={e => setCode(e.target.value.replace(/\D/g, ""))}
              style={{ ...inputStyle, fontSize: 22, letterSpacing: "0.35em", textAlign: "center" }}
            />
          </div>
          {fout}
          <button type="submit" disabled={loading || code.length !== 6} style={knop}>
            {loading ? "Controleren..." : "Bevestigen →"}
          </button>
          <button
            type="button"
            onClick={async () => { await supabase.auth.signOut(); setStap("wachtwoord"); setCode(""); setError(""); }}
            style={{ background: "none", border: "none", fontFamily: "Lato, sans-serif", fontSize: 13, color: "#64748b", textDecoration: "underline", cursor: "pointer" }}
          >
            Andere gebruiker / opnieuw inloggen
          </button>
        </form>
      )}
      <div style={{ marginTop: 24, textAlign: "center" }}>
        <p style={{ fontFamily: "Lato, sans-serif", fontSize: 14, color: "#64748b" }}>
          Nog geen account?{" "}
          <Link href="/registreren" style={{ color: "#0B4FD0", fontWeight: 700, textDecoration: "none" }}>Registreer hier</Link>
        </p>
      </div>
    </div>
  );
}
