import { ImageResponse } from "next/og";

export const alt = "Stuk Vuil";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Beeld() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#ffb3cb", color: "#16141b", padding: 70, alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 150, fontWeight: 900, lineHeight: 0.95, letterSpacing: -6 }}>Stuk vuil.</div>
          <div style={{ fontSize: 42, marginTop: 30, maxWidth: 600 }}>444 kilo per persoon per jaar. Waar blijft dat?</div>
        </div>
        <svg width="400" height="440" viewBox="0 0 100 108">
          <path d="M43 27 C4 32 -2 66 6 88 Q12 106 50 105 Q88 106 94 88 C102 66 96 32 57 27 Z" fill="#16141b" />
          <path d="M45 28 L28 6 L44 14 L50 3 L56 14 L72 6 L55 28 Z" fill="#16141b" />
          <path d="M41 28 Q50 33 59 28" stroke="#ffd21e" strokeWidth="4" fill="none" />
        </svg>
      </div>
    ),
    size,
  );
}
