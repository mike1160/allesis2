/** Stappen die de browser mag tellen. "afgerond" en "niet_geplaatst" telt de server zelf. */
export const STAPPEN = ["bezoek", "gestart", "halverwege", "tekst_klaar"] as const;
export type Stap = (typeof STAPPEN)[number];
export const MEET_ROUTES = ["start", "tip", "verhaal", "brief", "wijsheid", "ingesproken", "vraag", "antwoord", "lezen"] as const;
export type MeetRoute = (typeof MEET_ROUTES)[number];
