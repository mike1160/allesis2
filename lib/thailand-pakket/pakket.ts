import { createHmac, timingSafeEqual } from "node:crypto";
import { SITE_URL } from "@/lib/seo-config";
import type { Tekst } from "./type";
import { nl } from "./teksten/nl";
import { en } from "./teksten/en";
import { de } from "./teksten/de";
import { fr } from "./teksten/fr";
import { sv } from "./teksten/sv";
import { da } from "./teksten/da";
import { no } from "./teksten/no";
import { th } from "./teksten/th";

/**
 * Thailand-pakket (€ 39): bestelling → ING Checkout → pakket op maat.
 * Alles wat het pakket nodig heeft zit in de bestelreferentie, dus er is geen database nodig.
 * De link in de mail is ondertekend met ING_SECRET. Wijzigt dat geheim, zet het oude dan in PAKKET_SECRET.
 */
export const PRIJS_CENTEN = 3900;
export const PAKKET_PAD = "/verhuizen-naar-thailand/pakket";
export const TEKSTEN = { nl, en, de, fr, sv, da, no, th } satisfies Record<string, Tekst>;
export type Taal = keyof typeof TEKSTEN;
export const TALEN = Object.keys(TEKSTEN) as Taal[];
export const isTaal = (t: unknown): t is Taal => typeof t === "string" && TALEN.includes(t as Taal);

/** Bestelpagina per taal. */
export const BESTEL_PAD: Record<Taal, string> = {
  nl: "/verhuizen-naar-thailand/compleet-pakket",
  en: "/en/moving-to-thailand-with-pets",
  de: "/de/mit-hund-oder-katze-nach-thailand",
  fr: "/fr/partir-en-thailande-avec-son-animal",
  sv: "/sv/hund-eller-katt-till-thailand",
  da: "/da/hund-eller-kat-til-thailand",
  no: "/no/hund-eller-katt-til-thailand",
  th: "/th/pets-to-thailand",
};

type LandInfo = {
  instantie: string;
  /** taal waarin de mail aan overheid en dierenarts staat */
  taal: Exclude<Taal, "th">;
  mail?: string;
  url?: string;
  /** officieel genoemde aanlooptijd voor de afspraak */
  termijn?: [aantal: number, soort: "werkdag" | "dag"];
  dier: "mee" | "thuis" | "vraag";
};
export const LANDEN = {
  NL: { instantie: "NVWA", taal: "nl", mail: "dpp@nvwa.nl", url: "https://www.nvwa.nl/onderwerpen/dier/op-reis-met-mijn-huisdier/dier-mee-naar-land-buiten-eu", termijn: [14, "werkdag"], dier: "thuis" },
  BE: { instantie: "FAVV / AFSCA (LCE / ULC)", taal: "nl", url: "https://favv-afsca.be/nl/themas/dieren/gezelschapsdieren/honden-katten-en-fretten/op-reis-met-uw-huisdier/vertrekken-vanuit-belgie", dier: "vraag" },
  DE: { instantie: "Veterinäramt", taal: "de", url: "https://stadt.muenchen.de/service/info/10308319/", dier: "mee" },
  AT: { instantie: "Amtstierarzt", taal: "de", url: "https://www.land-oberoesterreich.gv.at/22902.htm", dier: "mee" },
  FR: { instantie: "DDPP / DDETSPP", taal: "fr", url: "https://haute-savoie.gouv.fr/Actions-de-l-Etat/Vos-animaux/Voyage-et-transport/Voyage-et-animal-de-compagnie", termijn: [15, "dag"], dier: "vraag" },
  GB: { instantie: "APHA / DAERA", taal: "en", url: "https://www.gov.uk/taking-your-pet-abroad/travelling-to-a-noneu-country", dier: "mee" },
  SE: { instantie: "Jordbruksverket", taal: "sv", url: "https://jordbruksverket.se/languages/english/swedish-board-of-agriculture/animals/pets---trade-and-travel/bringing-dogs-cats-and-ferrets-out-of-sweden", dier: "vraag" },
  DK: { instantie: "Fødevarestyrelsen", taal: "da", url: "https://www.foedevarestyrelsen.dk/dyr/flytning-af-dyr-og-avlsmateriale/eksport-til-tredjelande", dier: "vraag" },
  NO: { instantie: "Mattilsynet", taal: "no", mail: "postmottak@mattilsynet.no", url: "https://mattilsynet.no/dyr/kjaeledyr/reise-med-kjaeledyr/reise-til-andre-land-enn-norge-med-kjaeledyr", termijn: [10, "dag"], dier: "mee" },
  XX: { instantie: "Official veterinary authority", taal: "en", dier: "vraag" },
} satisfies Record<string, LandInfo>;
export type Land = keyof typeof LANDEN;
export const LAND_CODES = Object.keys(LANDEN) as Land[];
export const landInfo = (l: Land): LandInfo => LANDEN[l];

export const HAVENS = {
  B: { naam: "Bangkok (Suvarnabhumi)", mail: "qsap_bkk_import@dld.go.th", cc: "qsap_bkk@dld.go.th" },
  P: { naam: "Phuket", mail: "qshk_hkt@dld.go.th", cc: "" },
  C: { naam: "Chiang Mai", mail: "qscm_cmi@dld.go.th", cc: "" },
} as const;
export type Haven = keyof typeof HAVENS;

const AMB = "https://hague.thaiembassy.org/th/publicservice/bringing-pets-to-thailand";
const MFA = "https://image.mfa.go.th/mfa/0/SRBviAC5gs/";
export const FORMULIER_URL = `${MFA}Rore-1_1-Multiple-Port-of-Entries_Rev25-05-2022.pdf`;
export const EISEN_URL = `${MFA}Requirement-Dog-Cat_(1).pdf`;
export const BRONNEN: [string, string][] = [
  ["Royal Thai Embassy, The Hague: Bringing Pets to Thailand", AMB],
  ["Department of Livestock Development (DLD): import via Suvarnabhumi (PDF)", `${MFA}Requirements_for_importation_of_Animals.pdf`],
  ["DLD: health certificate requirements (PDF)", EISEN_URL],
  ["DLD: form R1/1 (PDF)", FORMULIER_URL],
  ["European Commission: pets, non-EU countries", "https://food.ec.europa.eu/animals/movement-pets/eu-legislation/listing-territories-and-non-eu-countries_en"],
  ["KLM: travelling with pets", "https://www.klm.nl/information/pets/reservation"],
];
export const BRON_GB: [string, string][] = [
  ["GOV.UK: 2917EHC, notes for guidance (PDF)", "https://assets.publishing.service.gov.uk/media/5bc7499f40f0b638706878ed/2917NFG.pdf"],
  ["GOV.UK: rabies blood tests", "https://www.gov.uk/bring-pet-to-great-britain/rabies-blood-tests"],
];

export type Bestelling = { taal: Taal; land: Land; dier: "hond" | "kat"; vracht: boolean; haven: Haven; datum: string; volg: string };

/** THP-DE-NL-HMB-270401-K3F9XZ : taal, land, dier+vervoer+haven, vertrekdatum, volgnummer. */
export function maakReferentie(b: Bestelling) {
  return ["THP", b.taal.toUpperCase(), b.land, `${b.dier === "hond" ? "H" : "K"}${b.vracht ? "V" : "M"}${b.haven}`, b.datum.slice(2).replaceAll("-", ""), b.volg].join("-");
}
export function leesReferentie(ref: string): Bestelling | null {
  const m = /^THP-([A-Z]{2})-([A-Z]{2})-([HK])([VM])([BPC])-(\d{2})(\d{2})(\d{2})-([A-Z0-9]{4,12})$/.exec(ref);
  if (!m) return null;
  const taal = m[1].toLowerCase();
  const datum = `20${m[6]}-${m[7]}-${m[8]}`;
  if (!isTaal(taal) || !(m[2] in LANDEN) || !leesDatum(datum)) return null;
  return { taal, land: m[2] as Land, dier: m[3] === "H" ? "hond" : "kat", vracht: m[4] === "V", haven: m[5] as Haven, datum, volg: m[9] };
}

const geheim = () => process.env.PAKKET_SECRET?.trim() || process.env.ING_SECRET?.trim() || "";
const teken = (ref: string) => createHmac("sha256", geheim()).update(`thailand-pakket:${ref}`).digest("hex").slice(0, 32);
export function handtekeningKlopt(ref: string, sig: string) {
  if (!geheim() || !/^[0-9a-f]{32}$/.test(sig)) return false;
  return timingSafeEqual(Buffer.from(teken(ref)), Buffer.from(sig));
}
export const pakketUrl = (ref: string) => `${SITE_URL}${pakketPad(ref)}`;
export const pakketPad = (ref: string) => `${PAKKET_PAD}?r=${ref}&s=${teken(ref)}`;

/* ---------- datums (altijd UTC, zodat server en tijdzone niets verschuiven) ---------- */
export function leesDatum(s: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
  if (!m) return null;
  const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
  return d.getUTCMonth() === +m[2] - 1 && d.getUTCDate() === +m[3] ? d : null;
}
export const isoDag = (d: Date) => d.toISOString().slice(0, 10);
export const vandaag = () => leesDatum(new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Amsterdam" }).format(new Date()))!;
const plus = (d: Date, n: number) => new Date(d.getTime() + n * 864e5);
const weekend = (d: Date) => d.getUTCDay() === 0 || d.getUTCDay() === 6;
function werkdagenTerug(d: Date, n: number) {
  let x = d;
  while (n > 0) { x = plus(x, -1); if (!weekend(x)) n--; }
  return x;
}
export const toon = (d: Date, locale: string) => d.toLocaleDateString(locale, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

/** Afspraak voor de officiële verklaring: kort voor vertrek, op een werkdag, binnen de 10 dagen geldigheid. */
function afspraakDag(v: Date, land: Land) {
  // Verenigd Koninkrijk: onderzoek hoogstens 72 uur voor vertrek.
  const keuze = land === "GB" ? [-2, -1, -3] : [-6, -5, -4];
  return plus(v, keuze.find((n) => !weekend(plus(v, n))) ?? keuze[0]);
}

export type StapId = keyof Tekst["stap"];
export type PlanStap = { id: StapId; dag: Date; van?: Date; soort: "rond" | "uiterlijk" | "tussen" | "dag" };
export function maakPlan(datum: string, land: Land) {
  const v = leesDatum(datum)!;
  const afspraak = afspraakDag(v, land);
  const t = landInfo(land).termijn;
  const contact = !t ? plus(v, -28) : t[1] === "werkdag" ? werkdagenTerug(afspraak, t[0]) : plus(afspraak, -t[0]);
  const uiterst = werkdagenTerug(v, 7);
  const stappen: PlanStap[] = [
    { id: "start", dag: plus(v, -120), soort: "rond" },
    { id: "vlucht", dag: plus(v, -90), soort: "rond" },
    { id: "vergunning", van: plus(v, -60), dag: plus(v, -21), soort: "tussen" },
    { id: "overheid", dag: contact, soort: "uiterlijk" },
    { id: "inenten", dag: plus(v, -21), soort: "uiterlijk" },
    { id: "verklaring", dag: afspraak, soort: "rond" },
    { id: "vertrek", dag: v, soort: "dag" },
  ];
  stappen.sort((a, b) => a.dag.getTime() - b.dag.getTime());
  return { stappen, afspraak, uiterst, inenten: plus(v, -21), vertrek: v };
}

/** Vult {naam} in; onbekende plaatshouders blijven staan. */
export const vul = (s: string, w: Record<string, string>) => s.replace(/\{(\w+)\}/g, (heel, k: string) => w[k] ?? heel);
export function landNaam(l: Land, t: Tekst) {
  return l === "XX" ? t.anderLand : (new Intl.DisplayNames([t.locale], { type: "region" }).of(l) ?? l);
}
export function termijnTekst(t: Tekst, [n, soort]: [number, "werkdag" | "dag"]) {
  const basis = new Intl.NumberFormat(t.locale, { style: "unit", unit: "day", unitDisplay: "long" }).format(n);
  if (soort === "dag") return basis;
  const werk: Record<string, string> = { nl: "werkdagen", en: "working days", de: "Werktage", fr: "jours ouvrés", sv: "arbetsdagar", da: "arbejdsdage", nb: "arbeidsdager", th: "วันทำการ" };
  return `${n} ${werk[t.locale.slice(0, 2)]}`;
}

/** Agendabestand (iCalendar) met alle stappen als hele dag. */
export function maakIcs(ref: string, rijen: { dag: Date; kop: string; tekst: string }[]) {
  const schoon = (s: string) => s.replace(/\\/g, "\\\\").replace(/([,;])/g, "\\$1").replace(/\n/g, "\\n");
  const vouw = (r: string) => {
    // RFC 5545: regels van hoogstens 75 bytes
    const uit: string[] = []; let cur = "";
    for (const c of r) { if (Buffer.byteLength(cur + c) > 73) { uit.push(cur); cur = ` ${c}`; } else cur += c; }
    return [...uit, cur].join("\r\n");
  };
  const d8 = (d: Date) => isoDag(d).replaceAll("-", "");
  const stempel = new Date().toISOString().replace(/[-:]|\.\d+/g, "");
  return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Allesis//Thailand//NL", "CALSCALE:GREGORIAN",
    ...rijen.flatMap((r, i) => ["BEGIN:VEVENT", `UID:${ref}-${i}@allesis.nl`, `DTSTAMP:${stempel}`, `DTSTART;VALUE=DATE:${d8(r.dag)}`, `DTEND;VALUE=DATE:${d8(plus(r.dag, 1))}`, `SUMMARY:${schoon(r.kop)}`, `DESCRIPTION:${schoon(r.tekst)}`, "END:VEVENT"]),
    "END:VCALENDAR", ""].map(vouw).join("\r\n");
}
