"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import FormConsentFields from "@/components/forms/FormConsentFields";
import TurnstileWidget from "@/components/forms/TurnstileWidget";
import { PRIVACY_CONSENT_ERROR } from "@/lib/form-consent";
import { alleenPerJaar,
  HOSTING_FORM_LABELS,
  HOSTING_STANDAARD,
  MAIL_PRIJS_TEKST,
  eersteBetalingCenten,
  mailLos,
  vindHostingPakket,
  type Termijn,
} from "@/lib/hosting-pakketten";


const VERIFY_SERVER = "Verificatie mislukt. Probeer het opnieuw.";
const VERIFY_CLIENT = "Verificatie mislukt. Vernieuw de pagina en probeer opnieuw.";

/** Eerste betaling (jaar vooruit of eerste maand), incl. 21% btw. */
function eersteBedrag(label: string, mail: boolean, termijn: Termijn) {
  const p = vindHostingPakket(label);
  if (!p) return null;
  return (eersteBetalingCenten(p, mail, termijn) / 100).toFixed(2).replace(".", ",");
}

export default function HostingOrderForm({ ingActief = false }: { ingActief?: boolean }) {
  const searchParams = useSearchParams();
  const [form, setForm] = useState({
    pakket: HOSTING_STANDAARD.formLabel as string,
    naam: "",
    email: "",
    telefoon: "",
    bericht: "",
    mail: false,
    termijn: "jaar" as Termijn,
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [betaalverzoek, setBetaalverzoek] = useState(false);
  const [error, setError] = useState("");
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [nieuwsbrief, setNieuwsbrief] = useState(false);
  const [privacyError, setPrivacyError] = useState(false);

  useEffect(() => {
    const gevonden = vindHostingPakket(searchParams.get("pakket"));
    const t = searchParams.get("termijn");
    const thema = searchParams.get("thema")?.replace(/[^\p{L}\p{N} -]/gu, "").slice(0, 40);
    const branche = searchParams.get("branche")?.replace(/[^\p{L}\p{N} -]/gu, "").slice(0, 40);
    const metMail = searchParams.get("mail") === "ja";
    if (gevonden || t || thema || branche || metMail) {
      setForm((f) => ({
        ...f,
        ...(gevonden ? { pakket: gevonden.formLabel } : {}),
        ...(metMail ? { mail: true } : {}),
        ...(t === "maand" || t === "jaar" ? { termijn: t } : {}),
        ...(thema && !f.bericht ? { bericht: `Thema: ${thema}\n` } : {}),
        ...(branche && !thema && !f.bericht ? { bericht: `Website voor ${branche}\n` } : {}),
      }));
    }
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!privacyAccepted) {
      setPrivacyError(true);
      return;
    }
    if (!turnstileToken) return;
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "hosting_order", turnstileToken, privacyAccepted: true, nieuwsbrief, ...form, termijn }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setTurnstileToken(null);
        if (data.error === PRIVACY_CONSENT_ERROR) {
          setPrivacyError(true);
          setError("");
        } else {
          setError(data.error === VERIFY_SERVER ? VERIFY_CLIENT : data.error || "Er ging iets mis. Probeer het opnieuw.");
        }
        return;
      }
      if (typeof data.redirectUrl === "string" && data.redirectUrl.startsWith("https://")) {
        window.location.href = data.redirectUrl;
        return;
      }
      if (data.betalingMislukt) setBetaalverzoek(true);
      setSuccess(true);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Er ging iets mis. Probeer het opnieuw.");
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    width: "100%",
    padding: "12px 14px",
    border: "1px solid #e2e6f0",
    borderRadius: 8,
    fontFamily: "Lato, sans-serif",
    fontSize: 15,
    color: "#0f172a",
    outline: "none",
    background: "white",
    boxSizing: "border-box" as const,
  };
  const labelStyle = {
    fontFamily: "Lato, sans-serif",
    fontSize: 13,
    fontWeight: 700,
    color: "#374151",
    display: "block",
    marginBottom: 6,
  };

  const submitDisabled = loading || !turnstileToken;
  const submitLabel = loading ? "Verzenden…" : !turnstileToken ? "Bezig met verificatie..." : ingActief
          ? "Bestellen en betalen met iDEAL →"
          : "Aanvraag versturen";
  const gekozen = vindHostingPakket(form.pakket);
  const mailKeuze = gekozen ? mailLos(gekozen) : true;
  /* een actieprijs geldt voor het hele eerste jaar, dus dan valt er geen termijn te kiezen */
  const alleenJaar = Boolean(gekozen && alleenPerJaar(gekozen));
  const termijn: Termijn = alleenJaar ? "jaar" : form.termijn;
  const bedrag = eersteBedrag(form.pakket, form.mail && mailKeuze, termijn);
  const jaarTotaal = eersteBedrag(form.pakket, form.mail && mailKeuze, "jaar");
  const maandTotaal = eersteBedrag(form.pakket, form.mail && mailKeuze, "maand");

  if (success) {
    return (
      <div
        style={{
          background: "#f0fdf4",
          border: "1px solid #bbf7d0",
          borderRadius: 16,
          padding: "40px 28px",
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: 40, marginBottom: 12 }}>✅</div>
        <h2 style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: "1.2rem", color: "#0f172a", marginBottom: 8 }}>
          Bedankt!
        </h2>
        <p style={{ fontFamily: "Lato, sans-serif", fontSize: 15, color: "#64748b", margin: 0 }}>
          {betaalverzoek
            ? "Uw bestelling is ontvangen. Online betalen lukt op dit moment niet; u ontvangt binnen één werkdag een betaalverzoek per e-mail."
            : "Uw hostingaanvraag is verzonden. Wij nemen binnen één werkdag contact met u op."}
        </p>
      </div>
    );
  }

  return (
    <form
      id="hosting-bestellen"
      onSubmit={handleSubmit}
      style={{
        marginTop: 48,
        padding: "36px 32px",
        background: "white",
        border: "1px solid #e2e6f0",
        borderRadius: 16,
        boxShadow: "0 4px 24px rgba(0,0,0,0.06)",
        maxWidth: 560,
        marginLeft: "auto",
        marginRight: "auto",
      }}
    >
      <h2 style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: "1.35rem", color: "#0f172a", marginBottom: 8 }}>
        Hosting bestellen
      </h2>
      <p style={{ fontFamily: "Lato, sans-serif", fontSize: 15, color: "#64748b", marginBottom: 24, lineHeight: 1.6 }}>
        Laat uw gegevens achter, dan regelen wij de rest. Bij Zorgeloos (€20 per maand ex btw) bouwen wij uw website gratis.
      </p>
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <div>
          <label style={labelStyle}>Pakket *</label>
          <select
            value={form.pakket}
            onChange={(e) => setForm({ ...form, pakket: e.target.value })}
            style={inputStyle}
            required
          >
            {HOSTING_FORM_LABELS.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>
        {mailKeuze ? (
          <label
            style={{
              display: "flex",
              gap: 10,
              alignItems: "flex-start",
              fontFamily: "Lato, sans-serif",
              fontSize: 14,
              color: "#334155",
              cursor: "pointer",
            }}
          >
            <input
              type="checkbox"
              checked={form.mail}
              onChange={(e) => setForm({ ...form, mail: e.target.checked })}
              style={{ marginTop: 3, width: 16, height: 16, accentColor: "#0B4FD0" }}
            />
            <span>
              <strong>Mailhosting erbij</strong> — zakelijke e-mail op uw eigen domein, {MAIL_PRIJS_TEKST} ex btw
            </span>
          </label>
        ) : gekozen?.id === "pro" ? (
          <p style={{ fontFamily: "Lato, sans-serif", fontSize: 14, color: "#0B4FD0", margin: 0 }}>
            ✓ Mailhosting zit bij Pro inbegrepen.
          </p>
        ) : null}
        {gekozen?.id === "particulier" && (
          <p style={{ fontFamily: "Lato, sans-serif", fontSize: 14, lineHeight: 1.6, color: "#334155", margin: 0, background: "#eff5ff", borderRadius: 10, padding: "12px 14px" }}>
            Actie €5,99 per maand: u betaalt €71,88 incl. btw in één keer voor 12 maanden. Per maand betalen kan niet.{" "}
            <Link href="/voorwaarden#particulier" style={{ color: "#0B4FD0", fontWeight: 700, textDecoration: "underline" }}>Voorwaarden</Link>
          </p>
        )}
        {gekozen?.eersteJaar && (
          <p style={{ fontFamily: "Lato, sans-serif", fontSize: 14, lineHeight: 1.6, color: "#334155", margin: 0, background: "#fff8d6", borderRadius: 10, padding: "12px 14px" }}>
            U betaalt de eerste 12 maanden ineens. Daarna kost de hosting €20 ex btw per maand. Voor de eerste 50 aanmeldingen.{" "}
            <Link href="/voorwaarden#express" style={{ color: "#0B4FD0", fontWeight: 700, textDecoration: "underline" }}>Voorwaarden</Link>
          </p>
        )}
        <fieldset hidden={alleenJaar} style={{ border: "none", padding: 0, margin: 0 }}>
          <legend style={labelStyle}>Hoe wilt u betalen? *</legend>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {(
              [
                { id: "jaar", titel: "Per jaar", sub: jaarTotaal ? `€ ${jaarTotaal} per jaar` : "Jaar vooruit" },
                { id: "maand", titel: "Per maand", sub: maandTotaal ? `€ ${maandTotaal} per maand` : "Maandelijks" },
              ] as const
            ).map((o) => {
              const actief = form.termijn === o.id;
              return (
                <label
                  key={o.id}
                  style={{
                    display: "block",
                    cursor: "pointer",
                    border: actief ? "2px solid #0b1220" : "1px solid #e2e6f0",
                    borderRadius: 10,
                    padding: actief ? "11px 13px" : "12px 14px",
                    fontFamily: "Lato, sans-serif",
                    background: actief ? "#f8fafc" : "white",
                  }}
                >
                  <input
                    type="radio"
                    name="termijn"
                    value={o.id}
                    checked={actief}
                    onChange={() => setForm({ ...form, termijn: o.id })}
                    style={{ position: "absolute", opacity: 0, pointerEvents: "none" }}
                  />
                  <span style={{ display: "block", fontWeight: 700, fontSize: 15, color: "#0f172a" }}>{o.titel}</span>
                  <span style={{ display: "block", fontSize: 13, color: "#64748b", marginTop: 2 }}>{o.sub} incl. btw</span>
                </label>
              );
            })}
          </div>
          <p style={{ fontFamily: "Lato, sans-serif", fontSize: 12, color: "#64748b", margin: "8px 0 0" }}>
            {form.termijn === "maand"
              ? "Maandelijks betalen: minimale looptijd 12 maanden. U betaalt nu de eerste maand; daarna ontvangt u elke maand een factuur met betaallink."
              : "U betaalt het eerste jaar vooruit. Daarna jaarlijks opzegbaar."}
          </p>
        </fieldset>
        <div>
          <label style={labelStyle}>Naam *</label>
          <input
            type="text"
            required
            value={form.naam}
            onChange={(e) => setForm({ ...form, naam: e.target.value })}
            style={inputStyle}
          />
        </div>
        <div>
          <label style={labelStyle}>E-mailadres *</label>
          <input
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            style={inputStyle}
          />
        </div>
        <div>
          <label style={labelStyle}>WhatsApp-nummer (optioneel)</label>
          <input
            type="tel"
            value={form.telefoon}
            onChange={(e) => setForm({ ...form, telefoon: e.target.value })}
            style={inputStyle}
          />
        </div>
        <div>
          <label style={labelStyle}>Opmerking</label>
          <textarea
            rows={3}
            value={form.bericht}
            onChange={(e) => setForm({ ...form, bericht: e.target.value })}
            style={{ ...inputStyle, resize: "vertical" as const }}
            placeholder="Optioneel: domeinnaam, gewenste startdatum…"
          />
        </div>
        {error && (
          <p
            style={{
              fontFamily: "Lato, sans-serif",
              fontSize: 14,
              color: "#dc2626",
              background: "#fef2f2",
              padding: "10px 14px",
              borderRadius: 8,
              margin: 0,
            }}
            role="alert"
          >
            {error}
          </p>
        )}
        <FormConsentFields
          privacyAccepted={privacyAccepted}
          onPrivacyChange={(v) => {
            setPrivacyAccepted(v);
            if (v) setPrivacyError(false);
          }}
          nieuwsbrief={nieuwsbrief}
          onNieuwsbriefChange={setNieuwsbrief}
          showPrivacyError={privacyError}
        />
        <TurnstileWidget
          onToken={setTurnstileToken}
          onVerificationFailed={() => setError(VERIFY_CLIENT)}
        />
        {ingActief && bedrag && (
          <div
            style={{
              background: "#f8fafc",
              border: "1px solid #e2e6f0",
              borderRadius: 10,
              padding: "14px 16px",
              fontFamily: "Lato, sans-serif",
              fontSize: 14,
              color: "#334155",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700, color: "#0f172a" }}>
              <span>{termijn === "maand" ? "Nu te betalen: eerste maand" : "Eerste jaar vooruit"}</span>
              <span>€ {bedrag}</span>
            </div>
            <div style={{ marginTop: 4, fontSize: 12, color: "#64748b" }}>
              Incl. 21% btw. Veilig betalen via ING Checkout (o.a. iDEAL).{" "}
              {termijn === "maand" ? "Minimaal 12 maanden; volgende maanden per factuur met betaallink." : "De factuur volgt per e-mail."}
            </div>
          </div>
        )}
        <button
          type="submit"
          disabled={submitDisabled}
          style={{
            padding: "14px",
            background: "#0B4FD0",
            color: "white",
            border: "none",
            borderRadius: 8,
            fontFamily: "Lato, sans-serif",
            fontWeight: 700,
            fontSize: 15,
            cursor: submitDisabled ? "not-allowed" : "pointer",
            opacity: submitDisabled ? 0.7 : 1,
          }}
        >
          {submitLabel}
        </button>
      </div>
    </form>
  );
}
