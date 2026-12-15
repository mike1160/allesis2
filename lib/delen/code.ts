import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";

/** Eén geheim voor de intrekcodes, de ondertekening van kaarten en afmeldlinks. Wisselen maakt oude intrekcodes onbruikbaar. */
export function geheim(): string {
  const g = process.env.DELEN_GEHEIM?.trim();
  if (!g || g.length < 32) throw new Error("DELEN_GEHEIM ontbreekt of is korter dan 32 tekens");
  return g;
}

const TEKENS = "ABCDEFGHJKMNPQRSTVWXYZ23456789"; // zonder I, L, O, U, 0 en 1: die lees je zo verkeerd over

/** Zestien willekeurige tekens (ruim 78 bits). */
export function nieuweCode(): string {
  let s = "";
  while (s.length < 16) for (const b of randomBytes(24)) if (b < 240 && s.length < 16) s += TEKENS[b % 30];
  return s.match(/.{4}/g)!.join("-");
}

/** Haalt spaties, streepjes en kleine letters weg. Geeft null als het geen code kan zijn. */
export function leesCode(invoer: string): string | null {
  const s = invoer.toUpperCase().replace(/[^A-Z0-9]/g, "");
  return s.length === 16 && [...s].every((c) => TEKENS.includes(c)) ? s : null;
}

const onderteken = (doel: string, waarde: string) => createHmac("sha256", geheim()).update(`${doel}:${waarde}`).digest("hex");

/** Alleen deze hash gaat naar de database. */
export function codeHash(invoer: string): string | null {
  const c = leesCode(invoer);
  return c ? onderteken("intrekcode", c) : null;
}

export const teken = (doel: "kaart" | "gesprek" | "themamail", waarde: string) => onderteken(doel, waarde);

export function klopt(doel: "kaart" | "gesprek" | "themamail", waarde: string, handtekening: string): boolean {
  const a = Buffer.from(onderteken(doel, waarde));
  const b = Buffer.from(handtekening);
  return a.length === b.length && timingSafeEqual(a, b);
}
