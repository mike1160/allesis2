import { titelUit } from "@/lib/delen/soorten";
import { themaVan } from "@/lib/delen/themas";

/** Het gesprek zonder AI. Ook de terugval als de AI niet reageert. Veilig om in de browser te gebruiken. */
export type GesprekSoort = "verhaal" | "brief";
export type Beurt = { vraag: string; antwoord: string };
export const MAX_BEURTEN = 4;

const VRAGEN: Record<GesprekSoort, string[]> = {
  verhaal: ["Wat gebeurde er? Begin gerust in het midden.", "Wat deed je toen?", "Wat zou je nu anders doen?", "Welke tip zou je een vriend geven?"],
  brief: ["Wat zou je jezelf van 5 jaar geleden vertellen?", "Waar zat je toen middenin?", "Waar maakte je je druk om, terwijl dat niet nodig was?", "Met welke zin sluit je je brief af?"],
};

/** Een onderwerp kan eigen vragen hebben voor het verhaal. Anders gelden de algemene. */
const stappenVan = (soort: GesprekSoort, thema?: string) => (soort === "verhaal" && thema ? themaVan(thema)?.stappen : undefined);

export const vasteVraag = (soort: GesprekSoort, n: number, thema?: string): string | null => stappenVan(soort, thema)?.[n]?.vraag ?? VRAGEN[soort][n] ?? null;

/** Zet de eigen woorden onder elkaar. Voegt niets toe, behalve een aanhef bij de brief en kopjes bij een onderwerp met eigen vragen. */
export function vasteTekst(soort: GesprekSoort, beurten: Beurt[], thema?: string): { titel: string; tekst: string } {
  const delen = beurten.filter((b) => b.antwoord.trim()).map((b) => {
    const a = b.antwoord.trim();
    const zin = a[0].toUpperCase() + a.slice(1);
    const af = /[.!?…"')]$/.test(zin) ? zin : `${zin}.`;
    const kop = stappenVan(soort, thema)?.find((s) => s.vraag === b.vraag)?.kop;
    return kop ? `${kop}\n${af}` : af;
  });
  const tekst = delen.join("\n\n");
  return { titel: titelUit(tekst), tekst: soort === "brief" ? `Lieve ik van vijf jaar geleden,\n\n${tekst}` : tekst };
}
