/** Cijfer van 0 tot 100 voor de inhoud, los van de mening van de controleur. Onder de drempel krijgt een pagina noindex en komt hij niet in de sitemap. */
export const INDEX_DREMPEL = 60;

export function kwaliteit(tekst: string, moderatie: "schoon" | "twijfel" | "niet_gecontroleerd"): number {
  const woorden = tekst.toLowerCase().match(/\p{L}{2,}/gu) ?? [];
  if (!woorden.length) return 0;
  const uniek = new Set(woorden).size;
  const zinnen = tekst.split(/[.!?\n]+/).filter((z) => z.trim().split(/\s+/).length >= 3).length;
  const letters = tekst.replace(/[^\p{L}]/gu, "");
  const hoofd = (tekst.match(/\p{Lu}/gu) ?? []).length / Math.max(letters.length, 1);
  let cijfer = Math.min(50, uniek * 1.6) + Math.min(20, zinnen * 10) + 30;
  if (uniek / woorden.length < 0.4) cijfer -= 30; // veel herhaling
  if (hoofd > 0.4) cijfer -= 25; // schreeuwen
  if (/(.)\1{5,}/u.test(tekst)) cijfer -= 30;
  if (moderatie === "twijfel") cijfer -= 30;
  return Math.max(0, Math.min(100, Math.round(cijfer)));
}
