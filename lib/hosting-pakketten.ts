/** Mailhosting is los af te nemen bij elk pakket. */
export const MAIL_PRIJS_JAAR = 15;
export const MAIL_PRIJS_TEKST = "€15 per jaar";

/**
 * Hostingpakketten. Opzet met "decoy pricing": Basis mist de gratis website, dagelijkse back-ups en helpdesk en is maar €2,50 goedkoper,
 * Pro is fors duurder. Daardoor voelt Zorgeloos (€20) als de logische, voordelige keuze.
 */
export type HostingPakket = {
  id: "basis" | "zorgeloos" | "pro" | "particulier";
  naam: string;
  prijs: number;
  /** Weergaveprijs, bv. "17,50". */
  prijsTekst: string;
  tagline: string;
  /** Label voor het bestelformulier. */
  formLabel: string;
  aanbevolen?: boolean;
  /** Particulier: prijzen worden incl. btw getoond. */
  particulier?: boolean;
  kenmerken: { tekst: string; inbegrepen: boolean }[];
};

export const HOSTING_PAKKETTEN: HostingPakket[] = [
  {
    id: "basis",
    naam: "Basis",
    prijs: 17.5,
    prijsTekst: "17,50",
    tagline: "Alleen uw website online.",
    formLabel: "Basis (€17,50 p/m ex btw)",
    kenmerken: [
      { tekst: "Snelle websitehosting", inbegrepen: true },
      { tekst: "SSL-certificaat", inbegrepen: true },
      { tekst: "Wekelijkse back-ups", inbegrepen: true },
      { tekst: "Support per e-mail (binnen 2 werkdagen)", inbegrepen: true },
      { tekst: "Gratis website bij overstap", inbegrepen: false },
      { tekst: "Dagelijkse back-ups", inbegrepen: false },
      { tekst: "Persoonlijke helpdesk", inbegrepen: false },
    ],
  },
  {
    id: "zorgeloos",
    naam: "Zorgeloos",
    prijs: 20,
    prijsTekst: "20",
    tagline: "Gratis website. Alles geregeld.",
    formLabel: "Zorgeloos (€20 p/m ex btw)",
    aanbevolen: true,
    kenmerken: [
      { tekst: "Gratis website, ook webshop of maatwerk (tot 80 uur)", inbegrepen: true },
      { tekst: "Snelle websitehosting", inbegrepen: true },
      { tekst: "SSL-certificaat", inbegrepen: true },
      { tekst: "Dagelijkse back-ups", inbegrepen: true },
      { tekst: "Beveiliging & updates", inbegrepen: true },
      { tekst: "Persoonlijke helpdesk", inbegrepen: true },
    ],
  },
  {
    id: "pro",
    naam: "Pro",
    prijs: 35,
    prijsTekst: "35",
    tagline: "Voor wie online écht draait.",
    formLabel: "Pro (€35 p/m ex btw)",
    kenmerken: [
      { tekst: "Alles uit Zorgeloos", inbegrepen: true },
      { tekst: "Mailhosting inbegrepen", inbegrepen: true },
      { tekst: "Voorrang: reactie dezelfde werkdag", inbegrepen: true },
      { tekst: "1 uur kleine wijzigingen per maand", inbegrepen: true },
      { tekst: "24/7 uptime-bewaking", inbegrepen: true },
      { tekst: "Maandrapport bezoekers & snelheid", inbegrepen: true },
    ],
  },
];

/**
 * Thema-site voor particulieren (geboorte, in memoriam, huis te koop, huisdier, loterij):
 * gratis ingericht, hosting €15 per maand incl. btw, minimaal 12 maanden.
 * `prijs` is ex btw zodat de bestaande btw-berekening precies €15,00 incl. oplevert.
 */
export const PARTICULIER_PRIJS_INCL = 15;
export const PARTICULIER_PAKKET: HostingPakket = {
  id: "particulier",
  naam: "Particulier",
  prijs: PARTICULIER_PRIJS_INCL / 1.21,
  prijsTekst: "15",
  tagline: "Uw eigen thema-site, gratis ingericht.",
  formLabel: "Particulier thema-site (€15 p/m incl. btw)",
  particulier: true,
  kenmerken: [
    { tekst: "Thema-site gratis ingericht", inbegrepen: true },
    { tekst: "Eigen .nl-domeinnaam", inbegrepen: true },
    { tekst: "SSL-certificaat en dagelijkse back-ups", inbegrepen: true },
    { tekst: "Optioneel afgeschermd met wachtwoord", inbegrepen: true },
    { tekst: "Eén update per maand inbegrepen", inbegrepen: true },
  ],
};

/** Alle pakketten (zakelijk + particulier) voor bestellen en betalen. */
export const ALLE_PAKKETTEN: HostingPakket[] = [...HOSTING_PAKKETTEN, PARTICULIER_PAKKET];

/** Mail los te bestellen? Bij Pro zit mailhosting er al bij; de particuliere site heeft geen mail-optie. */
export function mailLos(p: HostingPakket) {
  return p.id !== "pro" && p.id !== "particulier";
}

/** Eerste jaar vooruit, incl. 21% btw, in centen (plus mailhosting als gekozen). */
export function eersteJaarCenten(p: HostingPakket, mail = false) {
  const exBtw = p.prijs * 12 + (mail && mailLos(p) ? MAIL_PRIJS_JAAR : 0);
  return Math.round(exBtw * 1.21 * 100);
}

/** Betaaltermijn: jaar vooruit, of maandelijks met minimaal 12 maanden looptijd. */
export type Termijn = "jaar" | "maand";
export const MINIMALE_LOOPTIJD_MAANDEN = 12;

/** Eén maand, incl. 21% btw, in centen (mailhosting naar rato: €15 / 12). */
export function maandCenten(p: HostingPakket, mail = false) {
  const exBtw = p.prijs + (mail && mailLos(p) ? MAIL_PRIJS_JAAR / 12 : 0);
  return Math.round(exBtw * 1.21 * 100);
}

/** Bedrag van de eerste betaling bij de gekozen termijn. */
export function eersteBetalingCenten(p: HostingPakket, mail: boolean, termijn: Termijn) {
  return termijn === "maand" ? maandCenten(p, mail) : eersteJaarCenten(p, mail);
}

export const HOSTING_FORM_LABELS = ALLE_PAKKETTEN.map((p) => p.formLabel);
export const HOSTING_STANDAARD = HOSTING_PAKKETTEN.find((p) => p.aanbevolen)!;

/** Zoekt een pakket op id of (deel van) de naam, bv. ?pakket=pro of ?pakket=Zorgeloos. */
export function vindHostingPakket(q: string | null | undefined) {
  if (!q) return undefined;
  const s = q.trim().toLowerCase();
  return ALLE_PAKKETTEN.find((p) => p.id === s || s.startsWith(p.naam.toLowerCase()) || p.formLabel.toLowerCase() === s);
}
