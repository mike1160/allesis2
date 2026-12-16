import { titelUit } from "@/lib/delen/soorten";

/** Het gesprek zonder AI. Ook de terugval als de AI niet reageert. Veilig om in de browser te gebruiken. */
export type GesprekSoort = "verhaal" | "brief";
export type Beurt = { vraag: string; antwoord: string };
export const MAX_BEURTEN = 4;

const VRAGEN: Record<GesprekSoort, string[]> = {
  verhaal: ["Wat gebeurde er? Begin gerust in het midden.", "Wat deed je toen?", "Wat zou je nu anders doen?", "Welke tip zou je een vriend geven?"],
  brief: ["Wat zou je jezelf van 5 jaar geleden vertellen?", "Waar zat je toen middenin?", "Waar maakte je je druk om, terwijl dat niet nodig was?", "Met welke zin sluit je je brief af?"],
};

export const vasteVraag = (soort: GesprekSoort, n: number): string | null => VRAGEN[soort][n] ?? null;

/** Zet de eigen woorden onder elkaar. Voegt niets toe, behalve een aanhef bij de brief. */
export function vasteTekst(soort: GesprekSoort, beurten: Beurt[]): { titel: string; tekst: string } {
  const delen = beurten.map((b) => b.antwoord.trim()).filter(Boolean).map((a) => {
    const zin = a[0].toUpperCase() + a.slice(1);
    return /[.!?…"')]$/.test(zin) ? zin : `${zin}.`;
  });
  const tekst = delen.join("\n\n");
  return { titel: titelUit(tekst), tekst: soort === "brief" ? `Lieve ik van vijf jaar geleden,\n\n${tekst}` : tekst };
}
