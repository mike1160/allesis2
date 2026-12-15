"use client";
import { createContext, useContext } from "react";

export type SchrijfHulp = { tekst: string; setTekst: (t: string) => void; titel: string; setTitel: (t: string) => void; thema: string; verder: () => void };
export const SchrijfContext = createContext<SchrijfHulp | null>(null);

/** Voor een eigen schrijfscherm binnen DeelFlow (gesprek, microfoon, stappen). */
export function useSchrijf(): SchrijfHulp {
  const s = useContext(SchrijfContext);
  if (!s) throw new Error("useSchrijf hoort binnen DeelFlow");
  return s;
}
