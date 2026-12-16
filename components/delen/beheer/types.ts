import type { Soort } from "@/lib/delen/soorten";

export type BeheerRij = {
  id: string; slug: string | null; soort: Soort; thema: string; titel: string; tekst: string; herkomst: string; status: string; openbaar: boolean; ai_licentie: boolean;
  kwaliteit: number; moderatie: "schoon" | "twijfel" | "niet_gecontroleerd"; signalen: string[]; reden: string | null; ontvangen_op: string;
  /** De vraag waar dit een antwoord op is. */
  vraag?: { titel: string } | null;
  meldingen?: { reden: string; toelichting: string | null; gemeld_op: string }[];
};
