/** Actie voor particulieren: blauwe pop-up en balk. Zet op false om beide uit te zetten. */
export const PARTICULIER_ACTIE: boolean = true;

/** Pagina's waar de actie-pop-up komt (in plaats van de seizoenspop-up). */
export const opActiePagina = (pad: string) => pad === "/" || pad === "/en" || pad === "/th" || pad === "/particulier" || pad.startsWith("/particulier/");
