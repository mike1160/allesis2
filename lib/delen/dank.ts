import type { Soort } from "@/lib/delen/soorten";

/** Wie er iets aan kan hebben, per onderwerp. Zo blijft het bedankje over deze tekst gaan. */
const VOOR_WIE: Record<string, string> = {
  "huis-leegruimen": "Iemand staat nu met een sleutel in de hand voor een vol huis. Die weet dankzij jou beter waar te beginnen.",
  geld: "Iemand die net zijn eerste loon kreeg, of voor het eerst rood staat, kan hier morgen iets aan hebben.",
  "vriendschap-en-liefde": "Ergens loopt iemand al een week rond met een gesprek dat maar niet wil beginnen. Dit kan helpen.",
  ondernemen: "Iemand schrijft nu de eerste offerte en twijfelt over elk bedrag. Die heeft iets aan jouw praktijk.",
  "huis-en-klussen": "Iemand staat nu in een half gesloopte badkamer. Jouw ervaring scheelt misschien een tweede muur.",
  leren: "Iemand staart nu naar een boek dat niet blijft hangen. Weten hoe een ander het deed, helpt.",
  onderweg: "Iemand pakt nu een koffer voor een reis die jij al hebt gemaakt, met fouten en al.",
  verhuizen: "Iemand staat nu tussen de dozen en vraagt zich af waar te beginnen. Jij weet dat al.",
  "eerste-baan": "Iemand ligt nu wakker van de eerste werkdag. Fijn dat er dan iemand is die het al heeft gehad.",
  werk: "Iemand herschrijft nu voor de vierde keer een mail aan een leidinggevende. Jij was daar al.",
  opvoeden: "Iemand staat nu voor de derde keer naast een kinderbed. Jij weet hoe die nacht voelt.",
  online: "Iemand twijfelt nu over een berichtje van de bank. Jouw verhaal kan de klik voorkomen.",
  "opnieuw-beginnen": "Iemand denkt nu dat het niet meer goed komt. Dan telt het dat een ander verder is gekomen.",
};

const VORM: Record<Soort, string> = {
  tip: "In een paar zinnen gaf je iets door.", verhaal: "Je nam de tijd om het hele verhaal te vertellen.", brief: "Een brief aan jezelf laten lezen is best spannend.",
  wijsheid: "Je vertelde ook wat er misging. Dat durft niet iedereen.", ingesproken: "Je zei het gewoon hardop.", vraag: "Een vraag stellen is ook iets geven: een ander met dezelfde vraag leest straks mee.",
  antwoord: "Iemand stelde een vraag en jij liet die niet liggen.",
};

export const dankVoor = (soort: Soort, thema: string) => (soort === "vraag" ? VORM.vraag : `${VORM[soort]} ${VOOR_WIE[thema] ?? ""}`.trim());
