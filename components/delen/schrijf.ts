"use client";
import { createContext, useContext } from "react";
import type { Soort } from "@/lib/delen/soorten";

export type SchrijfHulp = {
  soort: Soort; thema: string;
  tekst: string; setTekst: (t: string) => void;
  titel: string; setTitel: (t: string) => void;
  /** Eigen tussenstand (antwoorden, stappen). Blijft staan als iemand teruggaat vanaf het toestemmingsscherm. */
  stand: unknown; setStand: (s: unknown) => void;
  /** Toont de knop Verder: pas als er een tekst is om in te sturen. */
  toonVerder: (aan: boolean) => void;
  /** Naar het scherm met hulplijnen. */
  naarZorg: () => void;
};
export const SchrijfContext = createContext<SchrijfHulp | null>(null);

/** Voor een eigen schrijfscherm binnen DeelFlow (gesprek, microfoon, stappen). */
export function useSchrijf(): SchrijfHulp {
  const s = useContext(SchrijfContext);
  if (!s) throw new Error("useSchrijf hoort binnen DeelFlow");
  return s;
}
