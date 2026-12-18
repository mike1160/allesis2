"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase";

type Stap = "laden" | "verlopen" | "code" | "wachtwoord" | "klaar";

/**
 * Landingspagina van de herstelmail. Wisselt de code uit de link in voor een sessie,
 * vraagt bij tweestapsverificatie eerst de code uit de app, en laat dan een nieuw wachtwoord kiezen.
 */
export default function NieuwWachtwoordForm() {
  const [stap, setStap] = useState<Stap>("laden");
  const [code, setCode] = useState("");
  const [wachtwoord, setWachtwoord] = useState("");
  const [herhaal, setHerhaal] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();
  const searchParams = useSearchParams();
  const [supabase] = useState(createClient);

  useEffect(() => {
    let klaar = false;
    (async () => {
      const linkCode = searchParams.get("code");
      if (linkCode) {
        const { error } = await supabase.auth.exchangeCodeForSession(linkCode);
        if (error) {
          const { data } = await supabase.auth.getSession();
          if (!data.session) { if (!klaar) setStap("verlopen"); return; }
        }
        router.replace("/nieuw-wachtwoord");
      }
      const { data } = await supabase.auth.getSession();
      if (klaar) return;
      if (!data.session) { setStap("verlopen"); return; }
      const { data: aal } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
      if (klaar) return;
      setStap(aal?.nextLevel === "aal2" && aal.currentLevel !== "aal2" ? "code" : "wachtwoord");
    })();
    return () => { klaar = true; };
  }, [searchParams, supabase, router]);

  const handleCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    const { data } = await supabase.auth.mfa.listFactors();
    const factor = data?.totp?.find((f) => f.status === "verified");
    if (!factor) { setLoading(false); setStap("wachtwoord"); return; }
    const { error } = await supabase.auth.mfa.challengeAndVerify({ factorId: factor.id, code: code.trim() });
    setLoading(false);
    if (error) { setError("Die code klopt niet. Probeer de nieuwste code uit uw app."); return; }
    setStap("wachtwoord");
  };

  const handleWachtwoord = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (wachtwoord.length < 8) { setError("Kies een wachtwoord van minimaal 8 tekens."); return; }
    if (wachtwoord !== herhaal) { setError("De twee wachtwoorden zijn niet gelijk."); return; }
    setLoading(true);
    const { error } = await supabase.auth.updateUser({ password: wachtwoord });
    setLoading(false);
    if (error) {
      setError(
        error.code === "same_password"
          ? "Dit is uw oude wachtwoord. Kies een ander wachtwoord."
          : error.code === "weak_password"
            ? "Dit wachtwoord is te zwak. Kies een langer wachtwoord met letters en cijfers."
            : "Het lukte niet om het wachtwoord op te slaan. Vraag een nieuwe link aan en probeer het opnieuw.",
      );
      return;
    }
    setStap("klaar");
  };

  const inputStyle = { width: "100%", padding: "12px 14px", border: "1px solid #e2e6f0", borderRadius: 8, fontFamily: "Lato, sans-serif", fontSize: 15, color: "#0f172a", outline: "none", background: "#f8f9fc", boxSizing: "border-box" as const };
  const labelStyle = { fontFamily: "Lato, sans-serif", fontSize: 13, fontWeight: 700, color: "#374151", display: "block", marginBottom: 6 };
  const knop = { padding: "13px", background: "#0B4FD0", color: "white", border: "none", borderRadius: 8, fontFamily: "Lato, sans-serif", fontWeight: 700, fontSize: 15, cursor: loading ? "not-allowed" : "pointer", opacity: loading ? 0.7 : 1, textAlign: "center" as const, textDecoration: "none" } as const;
  const kop = { fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 18, color: "#0f172a", margin: "0 0 6px" };
  const uitleg = { fontFamily: "Lato, sans-serif", fontSize: 15, lineHeight: 1.6, color: "#475569", margin: 0 };
  const fout = error ? <p role="alert" style={{ fontFamily: "Lato, sans-serif", fontSize: 14, color: "#dc2626", background: "#fef2f2", padding: "10px 14px", borderRadius: 8, margin: 0 }}>{error}</p> : null;
  const kolom = { display: "flex", flexDirection: "column" as const, gap: 20 };

  return (
    <div style={{ background: "white", border: "1px solid #e2e6f0", borderRadius: 16, padding: "36px 32px", boxShadow: "0 4px 24px rgba(0,0,0,0.06)" }}>
      {stap === "laden" && <p style={uitleg}>Even geduld, de link wordt gecontroleerd…</p>}

      {stap === "verlopen" && (
        <div style={kolom}>
          <div>
            <p style={kop}>Deze link werkt niet meer</p>
            <p style={uitleg}>De link is verlopen of al gebruikt. Vraag een nieuwe aan en open die in dezelfde browser waarin u hem aanvroeg.</p>
          </div>
          <Link href="/login?stap=vergeten" style={knop}>Nieuwe link aanvragen</Link>
        </div>
      )}

      {stap === "code" && (
        <form onSubmit={handleCode} style={kolom}>
          <div>
            <p style={kop}>Eerst uw code</p>
            <p style={{ ...uitleg, fontSize: 14 }}>Uw account heeft tweestapsverificatie. Vul de 6-cijferige code in uit uw authenticator-app.</p>
          </div>
          <div>
            <label style={labelStyle} htmlFor="herstel-code">Code</label>
            <input id="herstel-code" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}" maxLength={6} autoFocus required value={code} onChange={e => setCode(e.target.value.replace(/\D/g, ""))} style={{ ...inputStyle, fontSize: 22, letterSpacing: "0.35em", textAlign: "center" }} />
          </div>
          {fout}
          <button type="submit" disabled={loading || code.length !== 6} style={knop}>{loading ? "Controleren..." : "Bevestigen →"}</button>
        </form>
      )}

      {stap === "wachtwoord" && (
        <form onSubmit={handleWachtwoord} style={kolom}>
          <div>
            <p style={kop}>Kies een nieuw wachtwoord</p>
            <p style={{ ...uitleg, fontSize: 14 }}>Minimaal 8 tekens. Een lange zin die u goed onthoudt, is vaak het veiligst.</p>
          </div>
          <div>
            <label style={labelStyle} htmlFor="nieuw-wachtwoord">Nieuw wachtwoord</label>
            <input id="nieuw-wachtwoord" type="password" autoComplete="new-password" minLength={8} required value={wachtwoord} onChange={e => setWachtwoord(e.target.value)} style={inputStyle} />
          </div>
          <div>
            <label style={labelStyle} htmlFor="herhaal-wachtwoord">Nog een keer</label>
            <input id="herhaal-wachtwoord" type="password" autoComplete="new-password" minLength={8} required value={herhaal} onChange={e => setHerhaal(e.target.value)} style={inputStyle} />
          </div>
          {fout}
          <button type="submit" disabled={loading} style={knop}>{loading ? "Opslaan..." : "Wachtwoord opslaan →"}</button>
        </form>
      )}

      {stap === "klaar" && (
        <div style={kolom}>
          <div>
            <p style={kop}>Uw wachtwoord is gewijzigd</p>
            <p style={uitleg}>U bent ingelogd. Voortaan logt u in met uw nieuwe wachtwoord.</p>
          </div>
          <Link href="/dashboard" style={knop}>Naar mijn dashboard</Link>
        </div>
      )}
    </div>
  );
}
