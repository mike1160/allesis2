"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { BEWAARD, KEUZE_GEMAAKT, OPNIEUW_KIEZEN } from "@/lib/cookie-keuze";

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      if (!localStorage.getItem(BEWAARD)) setVisible(true);
    });
    const opnieuw = () => setVisible(true);
    window.addEventListener(OPNIEUW_KIEZEN, opnieuw);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener(OPNIEUW_KIEZEN, opnieuw);
    };
  }, []);

  const kies = (keuze: "ja" | "nee") => {
    const ingetrokken = keuze === "nee" && localStorage.getItem(BEWAARD) === "ja";
    localStorage.setItem(BEWAARD, keuze);
    setVisible(false);
    window.dispatchEvent(new Event(KEUZE_GEMAAKT));
    if (ingetrokken) window.location.reload(); // zo stopt de meting echt
  };

  if (!visible) return null;

  return (
    <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 1000, background: "#0A1F5C", color: "white", padding: "20px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, flexWrap: "wrap", boxShadow: "0 -4px 24px rgba(0,0,0,0.2)" }}>
      <p style={{ fontFamily: "Lato, sans-serif", fontSize: 14, color: "#DCE9FF", margin: 0, maxWidth: 700, lineHeight: 1.6 }}>
        Wij gebruiken cookies om uw ervaring te verbeteren en websiteverkeer te analyseren. Meten doen we pas als u op Accepteren klikt. Zie onze{" "}
        <Link href="/privacy" style={{ color: "#B5CFFF", textDecoration: "underline" }}>privacyverklaring</Link> voor meer informatie.
      </p>
      <div style={{ display: "flex", gap: 12 }}>
        <button onClick={() => kies("ja")} style={{ padding: "10px 24px", background: "#0B4FD0", color: "white", border: "none", borderRadius: 8, fontFamily: "Lato, sans-serif", fontWeight: 700, fontSize: 14, cursor: "pointer" }}>
          Accepteren
        </button>
        <button onClick={() => kies("nee")} style={{ padding: "10px 24px", background: "transparent", color: "#DCE9FF", border: "1px solid #6F8FD6", borderRadius: 8, fontFamily: "Lato, sans-serif", fontWeight: 700, fontSize: 14, cursor: "pointer" }}>
          Weigeren
        </button>
      </div>
    </div>
  );
}
