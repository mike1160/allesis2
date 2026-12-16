import { THEMAS } from "@/lib/delen/themas";

/** De soorten bijdragen. Alles loopt door dezelfde controle, toestemming en intrekking. */
export const SOORTEN = ["tip", "verhaal", "brief", "wijsheid", "ingesproken", "vraag", "antwoord"] as const;
export type Soort = (typeof SOORTEN)[number];

export const SOORT_INFO: Record<Soort, { naam: string; max: number; min: number }> = {
  tip: { naam: "Tip", min: 40, max: 280 },
  verhaal: { naam: "Verhaal", min: 120, max: 5000 },
  brief: { naam: "Brief aan mijn jongere zelf", min: 120, max: 5000 },
  wijsheid: { naam: "Wat ik wou dat ik wist", min: 120, max: 5000 },
  ingesproken: { naam: "Ingesproken ervaring", min: 80, max: 5000 },
  vraag: { naam: "Vraag", min: 0, max: 1000 },
  antwoord: { naam: "Antwoord", min: 40, max: 3000 },
};

export const TITEL_MAX = 120;

/** Kopjes van "Wat ik wou dat ik wist". De tekst wordt als één geheel bewaard, met deze kopjes op een eigen regel. */
export const WIJSHEID_DELEN = [
  { id: "situatie", kop: "De situatie", vraag: "Wat was er aan de hand?", hulp: "Schets het kort. Een of twee zinnen is genoeg." },
  { id: "fout", kop: "Wat er misging", vraag: "Wat ging er mis, of wat zag je over het hoofd?", hulp: "Iedereen maakt fouten. Deze helpt iemand anders." },
  { id: "les", kop: "Wat ik leerde", vraag: "Wat weet je nu, dat je toen niet wist?", hulp: "Het mag klein zijn." },
  { id: "tip", kop: "Mijn tip", vraag: "Wat zou je een vriend vertellen?", hulp: "Maak het zo concreet als je kunt." },
] as const;

/** Regels die we zelf als kopje boven een stuk tekst zetten. Ze horen niet in een titel, kaart of samenvatting. */
export const TEKST_KOPPEN: string[] = [...WIJSHEID_DELEN.map((d) => d.kop), ...THEMAS.flatMap((t) => t.stappen?.map((s) => s.kop) ?? [])];

export type WijsheidVelden = Record<(typeof WIJSHEID_DELEN)[number]["id"], string>;

export function wijsheidTekst(v: WijsheidVelden): string {
  return WIJSHEID_DELEN.filter((d) => v[d.id].trim()).map((d) => `${d.kop}\n${v[d.id].trim()}`).join("\n\n");
}

/** Een titel uit de eerste zin, afgekapt op een heel woord. */
export function titelUit(tekst: string, max = 80): string {
  const regels = tekst.split("\n").map((r) => r.trim()).filter(Boolean);
  const eerste = (regels.find((r) => !TEKST_KOPPEN.includes(r)) ?? "").match(/^.*?[.!?](?=\s|$)|^.+$/)?.[0] ?? "";
  const zin = eerste.replace(/\.$/, "").trim();
  if (zin.length <= max) return zin;
  const kort = zin.slice(0, max - 1);
  return `${kort.slice(0, Math.max(kort.lastIndexOf(" "), 20)).replace(/[,;:\s]+$/, "")}…`;
}

export function maakSlug(titel: string, staart: string): string {
  const basis = titel.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60).replace(/-+$/, "");
  return `${basis || "bijdrage"}-${staart}`;
}

/** Adres van de openbare pagina. Antwoorden hebben een plek op de pagina van de vraag én een eigen adres. */
export const padVan = (b: { soort: Soort; slug: string }) => (b.soort === "vraag" ? `/delen/vraag/${b.slug}` : `/delen/ervaring/${b.slug}`);
