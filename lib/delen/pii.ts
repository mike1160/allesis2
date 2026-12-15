/**
 * Zoekt persoonsgegevens in een tekst. Draait in de browser (meteen feedback), op de server (beslissend) en nog een keer bij de export.
 *  - hard: moet eruit voordat we de tekst aannemen
 *  - zacht: waarschuwing; de deler mag door, de controleur ziet het signaal
 * Namen herkennen lukt nooit volledig. Daarom leest er altijd ook een mens mee.
 */
export type PiiSoort = "e-mail" | "telefoon" | "postcode" | "iban" | "link" | "bsn" | "adres" | "account" | "kenteken" | "geboortedatum" | "naam";
export type PiiTreffer = { soort: PiiSoort; tekst: string; hard: boolean };

export const PII_UITLEG: Record<PiiSoort, string> = {
  "e-mail": "Er staat een e-mailadres in je tekst.",
  telefoon: "Er staat een telefoonnummer in je tekst.",
  postcode: "Er staat een postcode in je tekst. Een plaats of streek noemen mag wel.",
  iban: "Er staat een rekeningnummer in je tekst.",
  link: "Er staat een link in je tekst. Vertel liever in je eigen woorden wat er te vinden is.",
  bsn: "Er staat een nummer in je tekst dat op een burgerservicenummer lijkt.",
  adres: "Er staat een straat met huisnummer in je tekst.",
  account: "Er staat een accountnaam in je tekst.",
  kenteken: "Er staat een kenteken in je tekst.",
  geboortedatum: "Er staat een geboortedatum in je tekst. Een leeftijd of jaartal is genoeg.",
  naam: "Er lijkt een naam in je tekst te staan. Schrijf liever \"een collega\" of \"mijn zus\".",
};

function ibanKlopt(ruw: string): boolean {
  const s = ruw.replace(/[\s.-]/g, "").toUpperCase();
  if (!/^[A-Z]{2}\d{2}[A-Z0-9]{10,30}$/.test(s)) return false;
  let rest = 0;
  for (const c of s.slice(4) + s.slice(0, 4)) for (const d of /\d/.test(c) ? c : String(c.charCodeAt(0) - 55)) rest = (rest * 10 + Number(d)) % 97;
  return rest === 1;
}
/** Zoekt het langste stuk vooraan dat een geldig rekeningnummer is: erachter staat vaak gewoon de rest van de zin. */
function ibanVooraan(ruw: string): string | false {
  for (let n = ruw.length; n >= 15; n--) if (ibanKlopt(ruw.slice(0, n))) return ruw.slice(0, n);
  return false;
}

function bsnKlopt(ruw: string): boolean {
  const c = ruw.replace(/\D/g, "");
  if (c.length !== 9 || /^(\d)\1+$/.test(c)) return false;
  const som = [...c].reduce((s, d, i) => s + Number(d) * (i === 8 ? -1 : 9 - i), 0);
  return som % 11 === 0;
}

const STRAAT = "(?:straat|laan|weg|plein|gracht|kade|dijk|singel|steeg|hof|pad|dreef|plantsoen|boulevard|markt)";

const PATRONEN: { soort: PiiSoort; re: RegExp; klopt?: (s: string) => boolean | string }[] = [
  { soort: "e-mail", re: /[\p{L}0-9._%+-]+\s?(?:@|\(at\)|\[at\]|\sapenstaartje\s)\s?[\p{L}0-9-]+(?:\s?(?:\.|\(punt\)|\[punt\]|\(dot\)|\spunt\s)\s?[\p{L}0-9-]+)+/giu },
  { soort: "iban", re: /\b[A-Z]{2}\d{2}(?:[ .-]?[A-Z0-9]){10,30}\b/gi, klopt: ibanVooraan },
  { soort: "link", re: /\b(?:https?:\/\/|www\.)\S+|\b[a-z0-9-]{2,}\.(?:nl|com|be|de|eu|net|org|info|io|app|shop|online|me|co)\b(?:\/\S*)?/gi },
  // Nederlandse en internationale nummers, ook met spaties, punten of streepjes ertussen.
  { soort: "telefoon", re: /(?<![\d.,€])(?:\+|00)\d{1,3}[\s.-]?(?:\(0\)[\s.-]?)?\d(?:[\s.-]?\d){7,10}(?!\d)|(?<![\d.,€])0[1-9](?:[\s.-]{0,3}\d){8}(?!\d)/g },
  { soort: "bsn", re: /(?<![\d.,])\d{4}[ .]?\d{2}[ .]?\d{3}(?![\d,])|(?<![\d.,])\d{3}[ .]\d{3}[ .]\d{3}(?![\d,])/g, klopt: bsnKlopt },
  { soort: "postcode", re: /\b[1-9]\d{3}\s?(?!SA|SD|SS)[A-Z]{2}\b/g },
  { soort: "postcode", re: /\b[1-9]\d{3}(?!sa|sd|ss)[a-z]{2}\b/g },
  { soort: "adres", re: new RegExp(`(?<!\\p{L})\\p{Lu}[\\p{L}'-]*${STRAAT}\\s+\\d{1,4}\\s?[a-zA-Z]?\\b`, "gu") },
  { soort: "account", re: /(?<![\p{L}0-9.])@[a-z0-9_.]{3,30}/giu },
  { soort: "kenteken", re: /\b(?=[A-Z0-9-]*\d)(?=[A-Z0-9-]*[A-Z])(?:[A-Z]{2}-\d{3}-[A-Z]|[A-Z]-\d{3}-[A-Z]{2}|[A-Z]{3}-\d{2}-[A-Z]|[A-Z]-\d{2}-[A-Z]{3}|\d-[A-Z]{3}-\d{2}|\d{2}-[A-Z]{3}-\d|\d{2}-[A-Z]{2}-[A-Z]{2}|[A-Z]{2}-[A-Z]{2}-\d{2}|[A-Z]{2}-\d{2}-[A-Z]{2})\b/g },
  { soort: "geboortedatum", re: /(?:geboren|geboortedatum|geb\.)\s*(?:is|op|:)?\s*\d{1,2}[\s./-](?:\d{1,2}|jan\p{L}*|feb\p{L}*|maart|mrt|apr\p{L}*|mei|jun\p{L}*|jul\p{L}*|aug\p{L}*|sep\p{L}*|okt\p{L}*|nov\p{L}*|dec\p{L}*)[\s./-]\d{2,4}/giu },
];

// Veelvoorkomende voornamen die geen gewoon Nederlands woord zijn. Bewust kort: te veel vals alarm haalt het plezier eruit.
const VOORNAMEN = new Set(
  ("Jan Johan Johannes Piet Pieter Kees Cees Henk Hendrik Willem Wim Gerard Geert Gerrit Jeroen Jaap Jacob Joost Joris Jasper Jelle Jesse Daan Sem Finn Lucas Luuk Thijs Thomas Tom Tim Mark Marco Marcel Martijn Maarten Michiel Michel Mike Niels Nick Patrick Paul Peter Pim Rik Rob Robert Robin Ruben Rutger Sander Sjoerd Stefan Sven Teun Theo Tijn Vincent Wouter Dennis Dirk Edwin Erik Frank Frans Hans Hugo Ivo Bram Bas Bart Arjan Arie Anton Ahmed Mohammed Mohamed Mehmet Mustafa Ali Youssef Ibrahim Omar " +
    "Anna Anne Anja Anouk Annemarie Astrid Bianca Carla Caroline Chantal Charlotte Claudia Daphne Debbie Diana Ellen Els Elise Emma Esther Eva Femke Fatima Fleur Floor Hanna Hannah Heleen Ilse Ineke Ingrid Irene Iris Isabel Jacqueline Janneke Jolanda Judith Julia Karin Kim Laura Lianne Linda Lisa Lotte Lieke Maaike Manon Margriet Maria Marieke Marjan Marloes Marleen Martine Mieke Miranda Mirjam Monique Nadia Natasja Nicole Noor Petra Rianne Roos Sandra Sanne Sara Sarah Saskia Silvia Simone Sophie Suzanne Tamara Tessa Thea Tineke Wendy Wilma Yvonne Aisha Khadija Aylin Elif").split(" "),
);
/** Maakt van "mijn" het patroon "[Mm]ijn". De i-vlag kan niet, want een naam herkennen we juist aan de hoofdletter. */
const woorden = (lijst: string) => lijst.split("|").map((w) => `[${w[0].toUpperCase()}${w[0]}]${w.slice(1)}`).join("|");
const TUSSEN = "(?:(?:van|de|der|den|ter|ten|het|el|al)\\s+)*";
const NAAM = `${TUSSEN}\\p{Lu}[\\p{L}'-]+`;
const HEET = new RegExp(`(?<!\\p{L})(?:${woorden("ik heet|mijn naam is|mijn naam:|ze heet|zij heet|hij heet|die heet|heette|genaamd|groetjes,?|groet,|groeten,?|liefs,")})\\s+(${NAAM}(?:\\s+${NAAM})?)`, "gu");
const AANSPREEK = new RegExp(`(?<!\\p{L})(?:${woorden("meneer|mevrouw|mijnheer|dhr\\.?|mevr\\.?|mw\\.?|juf|meester|dokter|dr\\.?")})\\s+${NAAM}`, "gu");
const RELATIE = new RegExp(
  `(?<!\\p{L})(?:${woorden("mijn|m'n|onze|zijn|haar|hun")})\\s+(?:man|vrouw|vriend|vriendin|ex|zoon|dochter|broer|zus|zusje|broertje|moeder|vader|opa|oma|oom|tante|neef|nicht|baas|collega|buurman|buurvrouw|partner|leidinggevende|docent|leraar|lerares|huisarts|therapeut)\\s+(?!(?:God|Nederland|Nederlands|Nederlandse|Engels|Engelse|Duits|Duitse)(?!\\p{L}))\\p{Lu}[\\p{L}'-]+`,
  "gu",
);
const VOLLEDIG = /(?<!\p{L})(\p{Lu}\p{Ll}+)\s+(?:(?:van|de|der|den|ter|ten|het)\s+)*\p{Lu}\p{Ll}+/gu;

function namenIn(tekst: string): string[] {
  const uit: string[] = [];
  for (const m of tekst.matchAll(HEET)) uit.push(m[1]);
  for (const re of [AANSPREEK, RELATIE]) for (const m of tekst.matchAll(re)) uit.push(m[0]);
  for (const m of tekst.matchAll(VOLLEDIG)) if (VOORNAMEN.has(m[1])) uit.push(m[0]);
  for (const m of tekst.matchAll(/(?<!\p{L})\p{Lu}\p{Ll}+(?!\p{L})/gu)) if (VOORNAMEN.has(m[0]) && !uit.some((u) => u.includes(m[0]))) uit.push(m[0]);
  return uit;
}

export function zoekPii(tekst: string): PiiTreffer[] {
  const uit: PiiTreffer[] = [];
  const bezet: [number, number][] = [];
  for (const { soort, re, klopt } of PATRONEN) {
    for (const m of tekst.matchAll(re)) {
      const uitslag = klopt ? klopt(m[0]) : true;
      if (!uitslag) continue;
      const gevonden = typeof uitslag === "string" ? uitslag : m[0];
      const van = m.index;
      const tot = van + gevonden.length;
      if (bezet.some(([a, b]) => van < b && tot > a)) continue;
      bezet.push([van, tot]);
      uit.push({ soort, tekst: gevonden.trim(), hard: true });
    }
  }
  for (const n of new Set(namenIn(tekst))) uit.push({ soort: "naam", tekst: n, hard: false });
  return uit;
}

export const heeftHardePii = (tekst: string) => zoekPii(tekst).some((t) => t.hard);
