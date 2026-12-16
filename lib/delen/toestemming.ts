/**
 * Teksten en versies van de toestemmingen. Verandert een tekst inhoudelijk, geef hem dan een nieuwe versie:
 * bij elke bijdrage staat welke versie de deler heeft gezien. Oude versies blijven hieronder staan.
 */
export const TOESTEMMINGEN = {
  openbaar: {
    versie: "openbaar-2026-12",
    label: "Laat mijn tekst openbaar zien op Allesis Delen",
    uitleg: "Iedereen kan je tekst dan lezen, zonder naam. Ook zoekmachines en AI-assistenten kunnen openbare pagina's vinden. Vertel je iets gevoeligs over jezelf, bijvoorbeeld over je gezondheid, dan geldt je toestemming ook daarvoor.",
    anker: "openbaar",
  },
  ai_licentie: {
    versie: "ai-licentie-2026-12",
    label: "Allesis mag mijn geanonimiseerde tekst in licentie geven aan AI-ontwikkelaars",
    uitleg: "Zij kunnen er AI-modellen mee trainen of testen. Allesis verdient daaraan, jij krijgt er geen betaling voor. We halen namen en contactgegevens eruit, maar kunnen niet beloven dat niemand je verhaal herkent. Wat al geleverd is, kunnen we niet terughalen.",
    anker: "ai-licentie",
  },
} as const;

export type ToestemmingSoort = keyof typeof TOESTEMMINGEN;
export const VOORWAARDEN_VERSIE = "delen-voorwaarden-2026-12";

export const GEEN_BETALING =
  "Je krijgt hier geen betaling voor. Wel helpt je bijdrage anderen. Met jouw toestemming kan Allesis geanonimiseerde bijdragen onder licentie aanbieden, zodat de site kan blijven bestaan.";

export type Keuzes = { openbaar: boolean; ai_licentie: boolean };

/** Geeft een foutmelding terug, of null als de keuzes samen kunnen. */
export function controleerKeuzes(soort: string, k: Keuzes): string | null {
  if (soort === "vraag" && !k.openbaar) return "Een vraag kan alleen beantwoord worden als anderen hem zien. Zet daarvoor het eerste vinkje aan.";
  if (!k.openbaar && !k.ai_licentie) return "Kies minstens één ding dat we met je tekst mogen doen. Zonder vinkje mogen we er niets mee, en dan bewaren we hem ook niet.";
  return null;
}

/**
 * Partijen aan wie we een dataset mogen leveren. Staat op de transparantiepagina, zodat iemand nog kan intrekken vóór de levering.
 * Zet er pas iemand in als het licentiecontract is getekend. `bekendSinds` is de dag waarop de naam op de site kwam (jjjj-mm-dd).
 */
export const AFNEMERS: { naam: string; doel: string; bekendSinds: string }[] = [];
export const WACHTDAGEN = 14;

/** Partijen die lang genoeg op de site staan. Aan een ander weigert de export. */
export const leverbaar = (nu = new Date(), lijst = AFNEMERS) => lijst.filter((a) => nu.getTime() - Date.parse(a.bekendSinds) >= WACHTDAGEN * 86_400_000);

/** De enige regel voor opname in een dataset. Staat ook zo in de database. */
export const magInExport = (b: { status: string; ai_licentie: boolean }) => b.status === "goedgekeurd" && b.ai_licentie === true;
