import { ImageResponse } from "next/og";

/** Eén vormgeving voor de deelkaart (vierkant) en de voorvertoning van openbare pagina's (liggend). */
export function maakKaart({ tekst, boven, vierkant = false }: { tekst: string; boven: string; vierkant?: boolean }) {
  const [width, height] = vierkant ? [1080, 1080] : [1200, 630];
  const n = tekst.length;
  const fontSize = (n < 60 ? 76 : n < 110 ? 62 : 50) * (vierkant ? 1.08 : 1);
  return new ImageResponse(
    (
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", height: "100%", background: "#F4F8EC", padding: vierkant ? 88 : 72 }}>
        <div style={{ display: "flex", fontSize: 30, color: "#2C520C" }}>{boven}</div>
        <div style={{ display: "flex", fontSize, lineHeight: 1.22, color: "#0B1220", letterSpacing: -1.5 }}>{tekst}</div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 30, color: "#0B1220" }}>
          <div style={{ display: "flex" }}>Allesis Delen</div>
          <div style={{ display: "flex", color: "#2C520C" }}>allesis.nl/delen</div>
        </div>
      </div>
    ),
    { width, height },
  );
}
