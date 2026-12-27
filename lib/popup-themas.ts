/** Het thema van de pop-up per maand. De maand wordt in Nederlandse tijd bepaald. */
export type PopupEffectSoort = "vuurwerk" | "mist" | "bloemen" | "regen" | "bloesem" | "onweer" | "zee" | "sterren" | "zon" | "bladeren" | "avondregen" | "sneeuw";

type Tekst = { boven: string; groet: string; wens: string; label: string };
export type PopupThema = {
  emoji: string; effect: PopupEffectSoort;
  /** Achtergrond van de kop (CSS), accentkleur van de knop, leesbare accentkleur op wit en knoptekst. */
  achtergrond: string; accent: string; accentTekst: string; knopTekst: string;
  nl: Tekst; en: Tekst;
};

const t = (boven: string, groet: string, wens: string, label: string): Tekst => ({ boven, groet, wens, label });

/** Januari staat op plek 0. */
export const POPUP_THEMAS: PopupThema[] = [
  { emoji: "🎆", effect: "vuurwerk", achtergrond: "linear-gradient(160deg,#05060f,#1d1240)", accent: "#f5b301", accentTekst: "#a16207", knopTekst: "#0b1220",
    nl: t("Allesis wenst u", "Een knallend 2027", "Op een nieuw jaar vol mooie plannen. Begin het goed, met een website die voor u werkt.", "Nieuwjaarsactie"),
    en: t("Allesis wishes you", "A sparkling 2027", "Here's to a new year full of plans. Start it right, with a website that works for you.", "New Year offer") },
  { emoji: "🌫️", effect: "mist", achtergrond: "linear-gradient(160deg,#27364a,#64788e)", accent: "#f97316", accentTekst: "#c2410c", knopTekst: "#0b1220",
    nl: t("Februari", "Kom uit de mist", "Zorg dat klanten u vinden, ook op grijze dagen.", "Februari-actie"),
    en: t("February", "Step out of the fog", "Make sure customers can find you, even on grey days.", "February offer") },
  { emoji: "🌷", effect: "bloemen", achtergrond: "linear-gradient(160deg,#14532d,#3f8f4f)", accent: "#facc15", accentTekst: "#15803d", knopTekst: "#0b1220",
    nl: t("Maart", "Het voorjaar begint", "Tijd voor iets nieuws. Laat uw bedrijf online opbloeien.", "Voorjaarsactie"),
    en: t("March", "Spring is here", "Time for something new. Let your business bloom online.", "Spring offer") },
  { emoji: "🌦️", effect: "regen", achtergrond: "linear-gradient(160deg,#1e3a5f,#3b6ea5)", accent: "#fb7185", accentTekst: "#be123c", knopTekst: "#0b1220",
    nl: t("April", "Aprilse buien", "Regen of zon: uw website staat dag en nacht voor u klaar.", "Aprilactie"),
    en: t("April", "April showers", "Rain or shine, your website works day and night.", "April offer") },
  { emoji: "🌸", effect: "bloesem", achtergrond: "linear-gradient(160deg,#831843,#c0487a)", accent: "#f9a8d4", accentTekst: "#be185d", knopTekst: "#0b1220",
    nl: t("Mei", "Alles staat in bloei", "Een mooi moment om uw zaak in het zonnetje te zetten.", "Meiactie"),
    en: t("May", "Everything in bloom", "A good moment to put your business in the spotlight.", "May offer") },
  { emoji: "⛈️", effect: "onweer", achtergrond: "linear-gradient(160deg,#0f172a,#3b3f63)", accent: "#fde047", accentTekst: "#854d0e", knopTekst: "#0b1220",
    nl: t("Juni", "Sla in als de bliksem", "Val op met een snelle website die direct duidelijk maakt wat u doet.", "Juni-actie"),
    en: t("June", "Strike like lightning", "Stand out with a fast website that says right away what you do.", "June offer") },
  { emoji: "🏖️", effect: "zee", achtergrond: "linear-gradient(160deg,#075985,#0e8fb8)", accent: "#fbbf24", accentTekst: "#0369a1", knopTekst: "#0b1220",
    nl: t("Juli", "Zomer aan zee", "U op vakantie, uw website gewoon aan het werk.", "Zomeractie"),
    en: t("July", "Summer by the sea", "You're on holiday, your website keeps working.", "Summer offer") },
  { emoji: "🌠", effect: "sterren", achtergrond: "linear-gradient(160deg,#0b1026,#312e81)", accent: "#a5b4fc", accentTekst: "#4338ca", knopTekst: "#0b1220",
    nl: t("Augustus", "Zomeravond vol sterren", "Doe een wens. Een gratis website kunnen wij alvast regelen.", "Augustusactie"),
    en: t("August", "A night full of stars", "Make a wish. A free website we can arrange.", "August offer") },
  { emoji: "☀️", effect: "zon", achtergrond: "linear-gradient(160deg,#7c2d12,#c2620c)", accent: "#fdba74", accentTekst: "#c2410c", knopTekst: "#0b1220",
    nl: t("September", "Weer aan de slag", "Na de zomer fris van start, met een nieuwe website.", "Septemberactie"),
    en: t("September", "Back to business", "A fresh start after summer, with a new website.", "September offer") },
  { emoji: "🍂", effect: "bladeren", achtergrond: "linear-gradient(160deg,#431407,#9a4a12)", accent: "#fbbf24", accentTekst: "#b45309", knopTekst: "#0b1220",
    nl: t("Oktober", "Frisse herfstwind", "Waai die oude website weg. Wij bouwen een nieuwe.", "Herfstactie"),
    en: t("October", "A fresh autumn wind", "Blow that old website away. We build you a new one.", "Autumn offer") },
  { emoji: "🌧️", effect: "avondregen", achtergrond: "linear-gradient(160deg,#111827,#374151)", accent: "#38bdf8", accentTekst: "#0369a1", knopTekst: "#0b1220",
    nl: t("November", "Lange avonden", "Binnen is het warm en online zoekt uw klant verder. Zorg dat hij u vindt.", "Novemberactie"),
    en: t("November", "Long evenings", "Your customers are searching from the sofa. Make sure they find you.", "November offer") },
  { emoji: "🎄", effect: "sneeuw", achtergrond: "linear-gradient(160deg,#7f1d1d,#1a0a0a)", accent: "#c81e1e", accentTekst: "#c81e1e", knopTekst: "#ffffff",
    nl: t("Allesis wenst u", "Fijne feestdagen", "Bedankt voor het vertrouwen dit jaar. Wij wensen u warme kerstdagen en een gezond nieuw jaar.", "Kerstaanbieding"),
    en: t("Allesis wishes you", "Season's greetings", "Thank you for your trust this year. We wish you a warm holiday season and a healthy new year.", "Holiday offer") },
];

/** Maandnummer 0-11. Vanaf 27 december 2026 telt al als januari (nieuwjaarsthema). Testen: ?popup=1 t/m 12. */
export function popupMaand(nu = new Date(), forceer: string | null = null): number {
  const n = Number(forceer);
  if (Number.isInteger(n) && n >= 1 && n <= 12) return n - 1;
  const [jaar, maand, dag] = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Amsterdam" }).format(nu).split("-").map(Number);
  return jaar === 2026 && maand === 12 && dag >= 27 ? 0 : maand - 1;
}
