/** Taalkeuze in header en menu. Nederlands via ?prefer=nl, anders stuurt proxy.ts bezoekers uit Thailand terug naar /th. */
export const TALEN = [
  { code: "nl", kort: "NL", naam: "Nederlands", href: "/?prefer=nl" },
  { code: "en", kort: "EN", naam: "English", href: "/en" },
  { code: "de", kort: "DE", naam: "Deutsch", href: "/de" },
  { code: "fr", kort: "FR", naam: "Français", href: "/fr" },
  { code: "th", kort: "TH", naam: "ไทย", href: "/th?lang=th" },
] as const;

export type TaalCode = (typeof TALEN)[number]["code"];
export type IntlTaal = "en" | "de" | "fr";

export function taalVanPad(pad: string): TaalCode {
  const eerste = pad.split("/")[1];
  // Zweeds, Deens en Noors (alleen het Thailand-pakket) krijgen het Engelse menu.
  if (eerste === "sv" || eerste === "da" || eerste === "no" || eerste === "zh") return "en";
  return eerste === "en" || eerste === "de" || eerste === "fr" || eerste === "th" ? eerste : "nl";
}

export function homeAlternates(canonical: string) {
  const b = "https://allesis.nl";
  return {
    canonical: `${b}${canonical}`,
    languages: { nl: b, en: `${b}/en`, de: `${b}/de`, fr: `${b}/fr`, th: `${b}/th`, "x-default": b },
  };
}
