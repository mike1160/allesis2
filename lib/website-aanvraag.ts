/** Gedeeld door het aanvraagformulier (client) en /api/send-email (server). */
export type Aanbod = "goed-doel" | "hosting";

export const MAX_FOTOS = 8;
/** Vercel accepteert maximaal 4,5 MB per verzoek; base64 maakt bestanden een derde groter. */
export const MAX_FOTO_BYTES = 370_000;
export const MAX_FOTOS_TOTAAL = 3_000_000;

export const FUNCTIES = [
  "Contactformulier",
  "WhatsApp-knop",
  "Prijslijst",
  "Fotogalerij",
  "Openingstijden en route",
  "Klantbeoordelingen",
  "Online afspraken maken",
  "Webshop",
  "Meerdere talen",
  "Blog of nieuws",
] as const;
/** Past niet in één gratis pagina; alleen bij de website bij hosting. */
export const ALLEEN_HOSTING: readonly string[] = ["Online afspraken maken", "Webshop", "Meerdere talen", "Blog of nieuws"];

export const STIJLEN = ["Rustig en licht", "Strak en zakelijk", "Warm en persoonlijk", "Luxe en donker", "Kleurrijk en speels", "Kies maar voor mij"] as const;

export type FotoBijlage = { naam: string; data: string };

export type WebsiteWensen = {
  aanbod: Aanbod;
  straat?: string;
  postcode?: string;
  plaats?: string;
  whatsapp?: string;
  voorkeur: "WhatsApp" | "E-mail";
  functies: string[];
  stijl?: string;
  voorbeelden?: string;
  tekstWelkom?: string;
  tekstDiensten?: string;
  tekstOver?: string;
  aiAanvullen: boolean;
  fotos: FotoBijlage[];
};

const tekst = (v: unknown, max: number) => (typeof v === "string" && v.trim() ? v.trim().slice(0, max) : undefined);

function fotoSoort(b: Buffer): "jpg" | "png" | null {
  if (b.length > 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "jpg";
  if (b.length > 8 && b.subarray(0, 8).toString("hex") === "89504e470d0a1a0a") return "png";
  return null;
}

/** Controleert wat de browser stuurt. Geeft een foutmelding (string) of de opgeschoonde wensen. */
export function leesWensen(b: Record<string, unknown>): WebsiteWensen | string {
  const ruw = Array.isArray(b.fotos) ? b.fotos : [];
  if (ruw.length > MAX_FOTOS) return `Stuur maximaal ${MAX_FOTOS} foto's mee.`;
  const fotos: FotoBijlage[] = [];
  let totaal = 0;
  for (const [i, f] of ruw.entries()) {
    const item = f as { naam?: unknown; data?: unknown };
    if (typeof item?.data !== "string") return "Een van de foto's kon niet worden gelezen.";
    const buf = Buffer.from(item.data, "base64");
    const soort = fotoSoort(buf);
    if (!soort) return "Foto's moeten JPG of PNG zijn.";
    totaal += buf.length;
    if (totaal > MAX_FOTOS_TOTAAL + 200_000) return "De foto's zijn samen te groot. Stuur er minder mee.";
    const basis = (typeof item.naam === "string" ? item.naam : "foto").replace(/\.[^.]*$/, "").replace(/[^\p{L}\p{N} _-]/gu, "").trim().slice(0, 50);
    fotos.push({ naam: `${i + 1}-${basis || "foto"}.${soort}`, data: item.data });
  }
  const functies = Array.isArray(b.functies) ? b.functies.filter((f): f is string => (FUNCTIES as readonly unknown[]).includes(f)) : [];
  const stijl = tekst(b.stijl, 60);
  return {
    aanbod: b.aanbod === "hosting" ? "hosting" : "goed-doel",
    straat: tekst(b.straat, 120),
    postcode: tekst(b.postcode, 12),
    plaats: tekst(b.plaats, 80),
    whatsapp: tekst(b.whatsapp, 30),
    voorkeur: b.voorkeur === "WhatsApp" ? "WhatsApp" : "E-mail",
    functies,
    stijl: stijl && (STIJLEN as readonly string[]).includes(stijl) ? stijl : undefined,
    voorbeelden: tekst(b.voorbeelden, 500),
    tekstWelkom: tekst(b.tekstWelkom, 1500),
    tekstDiensten: tekst(b.tekstDiensten, 2000),
    tekstOver: tekst(b.tekstOver, 2000),
    aiAanvullen: b.aiAanvullen !== false,
    fotos,
  };
}
