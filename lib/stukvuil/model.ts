/*
 * Rekenmodel van Stuk Vuil. Elk product staat als één regel in ./data; hier wordt daaruit alles berekend.
 * Bronnen staan in ./bronnen.ts. De samenstelling per product (grammen, aantal per jaar, stroom en brandstof) is onze eigen schatting.
 */
import { ETEN } from "./data/eten";
import { HUIS } from "./data/huis";
import { SPULLEN } from "./data/spullen";

export type Taal = "nl" | "en";
export type Soort = "eetbaar" | "papier" | "plastic" | "glas" | "metaal" | "textiel" | "elektro" | "hout" | "steen" | "overig";
type Stof = { soort: Soort; rook: number; /** gaat op tijdens gebruik: wordt niet als afval geteld */ op?: boolean; /** kg afval achter de schermen per kg */ puin?: number };

const eet = (rook: number, puin?: number): Stof => ({ soort: "eetbaar", rook, op: true, puin });

/** Uitstoot in kg CO2 (equivalent) per kg. Voedsel: Our World in Data / Poore & Nemecek. Materialen: Britse overheid 2026. */
export const STOFFEN: Record<string, Stof> = {
  // eten en drinken
  bf: eet(99.48, 4), bd: eet(33.3, 4), lam: eet(39.72), var: eet(12.31), kip: eet(9.87, 0.86), vis: eet(13.63), gar: eet(26.87), ei: eet(4.67),
  kaas: eet(23.88), melk: eet(3.15, 0.097), soj: eet(0.98), tof: eet(3.16), rijst: eet(4.45), tar: eet(1.57), hav: eet(2.48), mais: eet(1.7),
  aard: eet(0.46), wort: eet(0.43), ui: eet(0.5), kool: eet(0.51), groe: eet(0.53), tom: eet(2.09), peul: eet(1.79), erw: eet(0.98),
  app: eet(0.43), ban: eet(0.86), cit: eet(0.39), bes: eet(1.53), fru: eet(1.05), noot: eet(0.43), pin: eet(3.23), cho: eet(46.65),
  sui: eet(1.81), wijn: eet(1.79), gerst: eet(1.18), ove: eet(3.7),
  kof: { soort: "eetbaar", rook: 28.53 },
  sch: { soort: "eetbaar", rook: 0 }, // schil, bot, pit: de rook zit al in het hele product
  wat: { soort: "overig", rook: 0.00019, op: true },
  // materialen
  pap: { soort: "papier", rook: 1.344 }, kar: { soort: "papier", rook: 1.198 },
  pl: { soort: "plastic", rook: 3.171 }, film: { soort: "plastic", rook: 2.915 }, hdpe: { soort: "plastic", rook: 3.093 }, pet: { soort: "plastic", rook: 3.862 },
  pp: { soort: "plastic", rook: 2.575 }, ps: { soort: "plastic", rook: 4.374 }, pvc: { soort: "plastic", rook: 2.942 }, gvk: { soort: "plastic", rook: 3.171 },
  band: { soort: "overig", rook: 3.336 },
  glas: { soort: "glas", rook: 1.403 },
  alu: { soort: "metaal", rook: 9.114 }, blik: { soort: "metaal", rook: 2.862 }, staal: { soort: "metaal", rook: 3.822 }, goud: { soort: "metaal", rook: 3.822 },
  tex: { soort: "textiel", rook: 22.31, puin: 36 }, leer: { soort: "textiel", rook: 22.31, puin: 12 },
  it: { soort: "elektro", rook: 24.865, puin: 400 }, klein: { soort: "elektro", rook: 5.648, puin: 26 }, groot: { soort: "elektro", rook: 3.267 }, koel: { soort: "elektro", rook: 4.363 },
  li: { soort: "elektro", rook: 6.308 }, alk: { soort: "elektro", rook: 4.633 }, nimh: { soort: "elektro", rook: 28.38 },
  hout: { soort: "hout", rook: 0.27 }, brand: { soort: "hout", rook: 0.27, op: true },
  steen: { soort: "steen", rook: 0.242 }, aarde: { soort: "steen", rook: 0.112, op: true },
  chem: { soort: "overig", rook: 1.401, op: true }, // verf, zeep, was: gerekend als minerale olie
};

/** Gebruik: kg CO2 per eenheid. */
const GEBRUIK: Record<string, number> = { k: 0.21, b: 2.821, d: 3.256, g: 1.89, vs: 0.126, vl: 0.117 };
/** Zwaarder dan dit zegt de Zweedse meting over kleine apparaten niets meer. */
const PUIN_MAX: Record<string, number> = { it: 2000, klein: 6000 };
/** Gemeten waarden die vóór de rekenregel gaan (IVL 2015). */
const PUIN_GEMETEN: Record<string, number> = { smartphone: 86 };

export type BakCode = "r" | "g" | "p" | "o" | "l" | "t" | "k" | "e" | "m" | "s" | "w" | "d" | "b" | "x";
export type CatCode =
  | "ontbijt" | "avondeten" | "groentefruit" | "snacks" | "drinken" | "badkamer" | "schoonmaak" | "keuken" | "kleding"
  | "elektronica" | "wonen" | "kind" | "vrijetijd" | "papier" | "feest" | "dier" | "onderweg";

export type Product = {
  slug: string;
  cat: CatCode;
  naam: Record<Taal, string>;
  zin: Record<Taal, string>;
  perJaar: number;
  /** gram die overblijft, per soort, product en verpakking samen */
  resten: [Soort, number][];
  afval: number;
  verpakking: number;
  /** gram die opgaat (eten, zeep, was) */
  op: number;
  eten: boolean;
  /** kg CO2 */
  maken: number;
  inpakken: number;
  gebruiken: number;
  rook: number;
  /** kg afval achter de schermen; null = nooit gemeten */
  puin: number | null;
  /** uitstoot is zeker een onderkant (elektronica zonder eigen meting) */
  onderkant: boolean;
  bak: BakCode;
};

const slugVan = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function ontleed(tekst: string): [string, number][] {
  if (!tekst.trim()) return [];
  return tekst.trim().split(",").map((d) => {
    const m = d.trim().match(/^([a-z]+)([\d.]+)$/);
    if (!m) throw new Error(`Onleesbare code: ${d}`);
    return [m[1], Number(m[2])];
  });
}

function maakProduct(regel: string, cat: CatCode): Product {
  const v = regel.split("|");
  if (v.length !== 9) throw new Error(`Regel heeft ${v.length} velden: ${regel}`);
  const [nl, en, jaar, samen, pak, gebruik, bak, zinNl, zinEn] = v;
  const slug = slugVan(nl);
  const delen = ontleed(samen);
  const gemeten = delen.find(([c]) => c === "co")?.[1];
  const stoffen = delen.filter(([c]) => c !== "co");
  const verp = ontleed(pak);
  const stof = (c: string) => {
    const s = STOFFEN[c];
    if (!s) throw new Error(`Onbekende stof ${c} in ${nl}`);
    return s;
  };
  const rookVan = (l: [string, number][]) => l.reduce((t, [c, g]) => t + (stof(c).rook * g) / 1000, 0);

  const resten = new Map<Soort, number>();
  for (const [c, g] of [...stoffen, ...verp]) if (!stof(c).op) resten.set(stof(c).soort, (resten.get(stof(c).soort) ?? 0) + g);
  const schil = stoffen.filter(([c]) => c === "sch").reduce((t, [, g]) => t + g, 0);
  const op = Math.max(0, stoffen.filter(([c]) => stof(c).op && c !== "wat").reduce((t, [, g]) => t + g, 0) - schil);

  const gewicht = stoffen.filter(([c]) => c !== "sch" && c !== "wat").reduce((t, [, g]) => t + g, 0);
  const bekend = stoffen.filter(([c, g]) => stof(c).puin !== undefined && g <= (PUIN_MAX[c] ?? Infinity));
  const dekking = gewicht ? bekend.reduce((t, [, g]) => t + g, 0) / gewicht : 0;
  const puin = PUIN_GEMETEN[slug] ?? (dekking >= 0.6 ? bekend.reduce((t, [c, g]) => t + (stof(c).puin! * g) / 1000, 0) : null);

  const maken = gemeten ?? rookVan(stoffen);
  const inpakken = gemeten ? 0 : rookVan(verp);
  const gebruiken = ontleed(gebruik).reduce((t, [c, n]) => t + GEBRUIK[c] * n, 0);

  return {
    slug, cat, naam: { nl, en }, zin: { nl: zinNl, en: zinEn }, perJaar: Number(jaar),
    resten: [...resten].sort((a, b) => b[1] - a[1]),
    afval: [...resten.values()].reduce((t, g) => t + g, 0),
    verpakking: verp.reduce((t, [, g]) => t + g, 0),
    op, eten: stoffen.some(([c]) => stof(c).soort === "eetbaar" && stof(c).op),
    maken, inpakken, gebruiken, rook: maken + inpakken + gebruiken, puin,
    onderkant: gemeten === undefined && stoffen.some(([c]) => c === "it"),
    bak: bak as BakCode,
  };
}

function lees(...bestanden: string[]): Product[] {
  const uit: Product[] = [];
  let cat: CatCode | undefined;
  for (const r of bestanden.join("\n").split("\n")) {
    if (r.startsWith("# ")) cat = r.slice(2).trim() as CatCode;
    else if (r.includes("|")) uit.push(maakProduct(r, cat!));
  }
  return uit;
}

export const PRODUCTEN = lees(ETEN, HUIS, SPULLEN);
const perSlug = new Map(PRODUCTEN.map((p) => [p.slug, p]));
export const product = (slug: string) => perSlug.get(slug);
export const moet = (slug: string) => {
  const p = perSlug.get(slug);
  if (!p) throw new Error(`Product ${slug} bestaat niet`);
  return p;
};
export const CATS = [...new Set(PRODUCTEN.map((p) => p.cat))];

/** Kort record voor de lijst in de browser. */
export type Kort = { s: string; n: string; z: string; c: CatCode; a: number; r: number; p: number | null; b: BakCode };
export const kort = (p: Product, t: Taal): Kort => ({
  s: p.slug, n: p.naam[t], z: p.zin[t], c: p.cat, a: Math.round(p.afval * 10) / 10, r: Number(p.rook.toPrecision(3)), p: p.puin === null ? null : Number(p.puin.toPrecision(3)), b: p.bak,
});
