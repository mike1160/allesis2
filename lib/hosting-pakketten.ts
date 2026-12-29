/** Mailhosting is los af te nemen bij elk pakket. */
export const MAIL_PRIJS_JAAR = 15;
export const MAIL_PRIJS_TEKST = "€15 per jaar";

/**
 * Hostingpakketten. Opzet met "decoy pricing": Basis mist de gratis website, dagelijkse back-ups en helpdesk en is maar €2,50 goedkoper,
 * Pro is fors duurder. Daardoor voelt Zorgeloos (€20) als de logische, voordelige keuze.
 */
/**
 * Eén bron voor de kenmerken die per pakket verschillen. Pagina's, FAQ's en JSON-LD halen hun tekst hier vandaan,
 * zodat de site nergens iets anders over back-ups of helpdesk zegt.
 */
export const BACKUPS = { basis: "Wekelijkse back-ups", zorgeloos: "Dagelijkse back-ups", pro: "Dagelijkse back-ups" } as const;
export const HELPDESK = {
  basis: "Support per e-mail (binnen 2 werkdagen)",
  zorgeloos: "Persoonlijke helpdesk",
  pro: "Voorrang: reactie dezelfde werkdag",
} as const;
export const BACKUP_UITLEG = "Dagelijks bij Zorgeloos en Pro, wekelijks bij Basis.";
export const HELPDESK_UITLEG =
  "Bij Zorgeloos en Pro heeft u een persoonlijke helpdesk met één vast aanspreekpunt; bij Pro krijgt u dezelfde werkdag reactie. Bij Basis krijgt u support per e-mail, binnen 2 werkdagen.";

/** Vaste definitiezin: overal letterlijk hetzelfde, zodat zoekmachines en AI-assistenten Allesis goed herkennen. */
export const DEFINITIE =
  "Allesis is een digitaal bureau in Haarlem dat hosting levert met een gratis website voor mkb en particulieren.";

export type HostingPakket = {
  id: "basis" | "zorgeloos" | "pro" | "particulier" | "express";
  naam: string;
  prijs: number;
  /** Actieprijs ex btw voor de eerste 12 maanden samen. Zo'n pakket is alleen per jaar te bestellen. */
  eersteJaar?: number;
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
      { tekst: BACKUPS.basis, inbegrepen: true },
      { tekst: HELPDESK.basis, inbegrepen: true },
      { tekst: "Geen gratis website", inbegrepen: false },
      { tekst: "Geen dagelijkse back-ups", inbegrepen: false },
      { tekst: "Geen persoonlijke helpdesk", inbegrepen: false },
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
      { tekst: BACKUPS.zorgeloos, inbegrepen: true },
      { tekst: "Beveiliging & updates", inbegrepen: true },
      { tekst: HELPDESK.zorgeloos, inbegrepen: true },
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
      { tekst: HELPDESK.pro, inbegrepen: true },
      { tekst: "1 uur kleine wijzigingen per maand", inbegrepen: true },
      { tekst: "24/7 uptime-bewaking", inbegrepen: true },
      { tekst: "Maandrapport bezoekers & snelheid", inbegrepen: true },
    ],
  },
];

/**
 * Thema-site voor particulieren (geboorte, in memoriam, huis te koop, huisdier, loterij):
 * gratis ingericht, €5,99 per maand incl. btw, inclusief hosting bij Vercel, zonder domeinnaam of mail, in één keer per jaar vooruit (geen maandbetaling).
 * `prijs` is ex btw zodat de bestaande btw-berekening precies €5,99 incl. oplevert.
 */
export const PARTICULIER_PRIJS_INCL = 5.99;
export const PARTICULIER_PAKKET: HostingPakket = {
  id: "particulier",
  naam: "Particulier",
  prijs: PARTICULIER_PRIJS_INCL / 1.21,
  prijsTekst: "5,99",
  tagline: "Uw eigen thema-site, gratis ingericht.",
  formLabel: "Particulier thema-site (€71,88 per jaar incl. btw)",
  particulier: true,
  kenmerken: [
    { tekst: "Thema-site gratis ingericht", inbegrepen: true },
    { tekst: "Hosting bij Vercel, op een eigen Vercel-adres", inbegrepen: true },
    { tekst: "Optioneel afgeschermd met wachtwoord", inbegrepen: true },
    { tekst: "Eén update per maand inbegrepen", inbegrepen: true },
    { tekst: "€71,88 in één keer voor 12 maanden", inbegrepen: true },
    { tekst: "Domeinnaam koppelen alleen in overleg", inbegrepen: false },
    { tekst: "Geen domeinnaam of mail", inbegrepen: false },
  ],
};

/**
 * Express-aanbieding voor de eerste 50 aanmeldingen: Zorgeloos, met het eerste jaar voor € 99 ex btw.
 * Zijn er 50 binnen, zet dit dan op false: de trein op de homepage en de keuze in het bestelformulier verdwijnen dan.
 */
export const EXPRESS_ACTIEF: boolean = true;
export const EXPRESS_PAKKET: HostingPakket = {
  ...HOSTING_PAKKETTEN.find((p) => p.id === "zorgeloos")!,
  id: "express",
  naam: "Express",
  eersteJaar: 99,
  tagline: "Gratis website en het eerste jaar hosting voor € 99.",
  formLabel: "Express-aanbieding (€99 ex btw eerste 12 maanden, daarna €20 p/m)",
  aanbevolen: false,
};

/** Alle pakketten (zakelijk + particulier) voor bestellen en betalen. */
export const ALLE_PAKKETTEN: HostingPakket[] = [...(EXPRESS_ACTIEF ? [EXPRESS_PAKKET] : []), ...HOSTING_PAKKETTEN, PARTICULIER_PAKKET];

/** Mail los te bestellen? Bij Pro zit mailhosting er al bij; de particuliere site heeft geen mail-optie. */
export function mailLos(p: HostingPakket) {
  return p.id !== "pro" && p.id !== "particulier";
}

/** Actie en particulier: alleen per jaar vooruit, niet per maand. */
export const alleenPerJaar = (p: HostingPakket) => p.eersteJaar !== undefined || p.id === "particulier";

/** Eerste jaar vooruit, incl. 21% btw, in centen (plus mailhosting als gekozen). */
export function eersteJaarCenten(p: HostingPakket, mail = false) {
  const exBtw = (p.eersteJaar ?? p.prijs * 12) + (mail && mailLos(p) ? MAIL_PRIJS_JAAR : 0);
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
