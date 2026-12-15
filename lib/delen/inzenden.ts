import { z } from "zod";
import { BIJZONDER_MET_NAAM, zoekBijzonder } from "@/lib/delen/bijzonder";
import { codeHash, nieuweCode } from "@/lib/delen/code";
import { kwaliteit } from "@/lib/delen/kwaliteit";
import type { Moderatie } from "@/lib/delen/moderatie";
import { PII_UITLEG, zoekPii, type PiiTreffer } from "@/lib/delen/pii";
import { maakSlug, SOORT_INFO, SOORTEN, TITEL_MAX, titelUit } from "@/lib/delen/soorten";
import { THEMA_SLUGS } from "@/lib/delen/themas";
import { controleerKeuzes, TOESTEMMINGEN, VOORWAARDEN_VERSIE } from "@/lib/delen/toestemming";
import { heeftZorgsignaal } from "@/lib/delen/zorgsignaal";

const netjes = (s: string) => s.normalize("NFC").replace(/\r\n?/g, "\n").replace(/[\u0000-\u0009\u000b-\u001f\u007f​-‏‪-‮⁠﻿]/g, " ").replace(/[^\S\n]+/g, " ").replace(/ ?\n ?/g, "\n").replace(/\n{3,}/g, "\n\n").trim();

export const InzendingSchema = z.object({
  soort: z.enum(SOORTEN, { error: "Kies eerst wat je wilt delen." }),
  thema: z.string({ error: "Kies een onderwerp." }).refine((t) => THEMA_SLUGS.includes(t), "Kies een onderwerp uit de lijst."),
  titel: z.string().max(400).optional().transform((t) => netjes(t ?? "").replace(/\n/g, " ")),
  tekst: z.string({ error: "Je tekst is nog leeg." }).max(12_000, "Je tekst is te lang.").transform(netjes),
  vraagId: z.uuid("We kunnen de vraag niet vinden.").optional(),
  // Alleen een echte true telt als toestemming. "ja", 1 of een ontbrekend veld niet.
  openbaar: z.literal(true).optional().catch(undefined).transform((v) => v === true),
  aiLicentie: z.literal(true).optional().catch(undefined).transform((v) => v === true),
  code: z.string().max(60).optional(),
});
export type Inzending = z.output<typeof InzendingSchema>;

export type Uitkomst =
  | { ok: true; code: string; bestaandeCode: boolean; moderatie: "schoon" | "twijfel" | "niet_gecontroleerd"; titel: string; tekst: string }
  | { ok: false; reden: "invoer" | "persoonsgegevens" | "zorg" | "geweigerd" | "code" | "vraag" | "storing"; melding: string; treffers?: PiiTreffer[]; status: number };

export type Afhankelijk = {
  modereer: (tekst: string) => Promise<Moderatie>;
  codeBestaat: (hash: string) => Promise<boolean>;
  opslaan: (p: Record<string, unknown>) => Promise<void>;
};

export const ZORG_MELDING =
  "We plaatsen deze tekst niet en hebben hem ook niet bewaard. Wel willen we je iets meegeven: je hoeft hier niet alleen mee te blijven.";

/** Controles die niets kosten en geen Turnstile-token verbruiken. Draaien als eerste. */
export function controleerVooraf(i: Inzending): Extract<Uitkomst, { ok: false }> | null {
  const fout = (melding: string) => ({ ok: false as const, reden: "invoer" as const, melding, status: 400 });
  const info = SOORT_INFO[i.soort];
  if (i.soort === "vraag") {
    if (i.titel.length < 15) return fout("Maak je vraag iets langer, dan begrijpen anderen wat je bedoelt.");
    if (!i.titel.endsWith("?")) return fout("Eindig je vraag met een vraagteken.");
  }
  if (i.soort === "antwoord" && !i.vraagId) return fout("Kies eerst een vraag om te beantwoorden.");
  if (i.titel.length > TITEL_MAX) return fout(`Je titel is te lang. Houd het bij ${TITEL_MAX} tekens.`);
  if (i.tekst.length < info.min) return fout(`Nog iets meer graag: minstens ${info.min} tekens. Je hebt er nu ${i.tekst.length}.`);
  if (i.tekst.length > info.max) return fout(`Je tekst is ${i.tekst.length - info.max} tekens te lang. Er passen er ${info.max} in.`);
  const keuze = controleerKeuzes(i.soort, { openbaar: i.openbaar, ai_licentie: i.aiLicentie });
  if (keuze) return fout(keuze);

  const alles = `${i.titel}\n${i.tekst}`;
  if (heeftZorgsignaal(alles)) return { ok: false, reden: "zorg", melding: ZORG_MELDING, status: 422 };
  const pii = zoekPii(alles);
  const hard = pii.filter((t) => t.hard);
  if (hard.length) {
    return { ok: false, reden: "persoonsgegevens", melding: `${PII_UITLEG[hard[0].soort]} Haal dat weg, dan kun je verder.`, treffers: hard, status: 422 };
  }
  if (pii.length && zoekBijzonder(alles).length) return { ok: false, reden: "persoonsgegevens", melding: BIJZONDER_MET_NAAM, treffers: pii, status: 422 };
  return null;
}

/** Roept de moderatie aan en slaat op. De route heeft dan al Turnstile en de limiet gecontroleerd. */
export async function verwerk(i: Inzending, d: Afhankelijk): Promise<Uitkomst> {
  const vooraf = controleerVooraf(i);
  if (vooraf) return vooraf;

  let hash: string | null = null;
  if (i.code?.trim()) {
    hash = codeHash(i.code);
    if (!hash || !(await d.codeBestaat(hash))) {
      return { ok: false, reden: "code", melding: "Deze intrekcode kennen we niet. Kijk hem na, of laat het veld leeg: dan krijg je een nieuwe.", status: 400 };
    }
  }

  const titel = i.titel || titelUit(i.tekst);
  const alles = i.soort === "vraag" || i.titel ? `${titel}\n${i.tekst}` : i.tekst;
  const m = await d.modereer(alles);
  if (m.zorg) return { ok: false, reden: "zorg", melding: ZORG_MELDING, status: 422 };
  if (m.uitslag === "weigeren") {
    return {
      ok: false, reden: "geweigerd", status: 422,
      melding: "Onze automatische controle ziet in deze tekst iets wat hier niet mag: haat, discriminatie, een bedreiging of iets illegaals. We hebben hem niet bewaard. Bedoelde je het anders? Schrijf het dan anders op, of mail info@allesis.nl.",
    };
  }

  const code = hash ? i.code!.trim().toUpperCase() : nieuweCode();
  const signalen = [...new Set([...zoekPii(alles).map((t) => t.soort), ...zoekBijzonder(alles), ...m.redenen])];
  try {
    await d.opslaan({
      slug: maakSlug(titel, nieuweCode().slice(0, 4).toLowerCase() + nieuweCode().slice(0, 2).toLowerCase()),
      soort: i.soort, thema: i.thema, titel, tekst: i.tekst, vraag_id: i.vraagId ?? null, herkomst: "bezoeker",
      openbaar: i.openbaar, ai_licentie: i.aiLicentie, kwaliteit: kwaliteit(alles, m.uitslag), moderatie: m.uitslag, signalen,
      code_hash: hash ?? codeHash(code), voorwaarden_versie: VOORWAARDEN_VERSIE,
      openbaar_versie: TOESTEMMINGEN.openbaar.versie, ai_licentie_versie: TOESTEMMINGEN.ai_licentie.versie,
    });
  } catch (e) {
    if (String((e as { melding?: string }).melding).includes("vraag_niet_gevonden")) {
      return { ok: false, reden: "vraag", melding: "Deze vraag staat niet meer online. Je kunt je ervaring wel als tip delen.", status: 404 };
    }
    console.error("[delen] opslaan mislukt:", e instanceof Error ? e.message : "onbekend");
    return { ok: false, reden: "storing", melding: "Het opslaan lukte niet. Je tekst staat nog in het formulier. Probeer het over een minuut opnieuw.", status: 503 };
  }
  return { ok: true, code, bestaandeCode: !!hash, moderatie: m.uitslag, titel, tekst: i.tekst };
}
