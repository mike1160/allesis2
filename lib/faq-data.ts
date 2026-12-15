import type { FaqItem } from "@/lib/json-ld";
import type { FAQGridItem } from "@/components/FAQGrid";
import { DEFINITIE, HELPDESK_UITLEG } from "@/lib/hosting-pakketten";

/** Homepage FAQ als foto-grid — ook bron voor JSON-LD. */
export const HOME_FAQ_GRID: FAQGridItem[] = [
  {
    vraag: "Is elke website bij Allesis echt gratis?",
    antwoord:
      "Ja. Neemt u hosting Zorgeloos (€20 per maand excl. btw) of Pro, dan bouwen wij elke website gratis: bedrijfssite, webshop, boekingssysteem of maatwerk, tot maximaal 80 uur werk. U betaalt alleen de hosting, per maand of per jaar, minimaal 12 maanden. Bij opzeggen van de hosting wordt de website inactief; de eerste 24 maanden is verhuizen niet mogelijk in verband met de bouwkosten.",
    foto: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&q=70",
  },
  {
    vraag: "Maakt Allesis ook gratis websites voor particulieren?",
    antwoord:
      "Ja. Voor particulieren maken wij gratis een thema-site: een huis te koop-site naast Funda, een geboortesite die meegroeit tot 21 jaar, een in memoriam-site (ook voor huisdieren) of een loterijpot-pagina. U betaalt alleen de hosting: €15 per maand inclusief btw, minimaal 12 maanden. Een eigen .nl-domeinnaam en één update per maand zijn inbegrepen. Zie allesis.nl/particulier.",
    foto: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600&q=70",
  },
  {
    vraag: "Wat doet Allesis?",
    antwoord:
      `${DEFINITIE} Daarnaast verbeteren wij SEO en AI-vindbaarheid en helpen wij met AVG-compliance, alles via één aanspreekpunt.`,
    foto: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&q=70",
  },
  {
    vraag: "Hoe lang duurt het bouwen van een website?",
    antwoord:
      "Een gratis one-pager kan vanaf 24 uur** online zijn bij tijdige aanlevering van content en logo. Maatwerk is meestal binnen vier weken live.",
    foto: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&q=70",
  },
  {
    vraag: "Wat kost een AVG-compliant website?",
    antwoord:
      "Bij hosting Zorgeloos (€20 per maand excl. btw) of Pro betaalt u geen bouwkosten, tot maximaal 80 uur werk. AVG-inrichting is standaard onderdeel van onze oplevering. Een losse AVG-fix voor bestaande sites start vanaf €69,99 excl. btw.",
    foto: "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=600&q=70",
  },
  {
    vraag: "Biedt Allesis ook hosting en SEO aan?",
    antwoord:
      "Ja. Allesis levert zorgeloze hosting voor €20 per maand excl. btw (met gratis website en SSL; mailhosting €15 per jaar) en SEO-trajecten op maat voor lokale en landelijke vindbaarheid.",
    foto: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=600&q=70",
  },
  {
    vraag: "Wat is de gratis one-pager precies?",
    antwoord:
      "Een professionele enkelvoudige pagina met uw bedrijfsinfo, contactformulier en SSF-donatie link. Bouw gratis, hosting €20/mnd incl. SSL; mailhosting €15 per jaar. Zie voorwaarden.*",
    foto: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=70",
  },
  {
    vraag: "Werkt Allesis ook voor Thaise ondernemers?",
    antwoord:
      "Ja. Wij bouwen websites in Thai, Nederlands en Engels en bieden vertaling en tolkdiensten voor ondernemers in Nederland en internationaal.",
    foto: "https://images.unsplash.com/photo-1528181304800-259b08848526?w=600&q=70",
  },
];

/** FAQ-items per pagina — gedeeld tussen zichtbare sectie en JSON-LD. */
export const HOME_FAQ: FaqItem[] = HOME_FAQ_GRID.map((item) => ({
  question: item.vraag,
  answer: item.antwoord,
}));

export const WEBDESIGN_FAQ: FaqItem[] = [
  {
    question: "Hoe lang duurt het bouwen van een website?",
    answer:
      "Een gratis one-pager kan vanaf 24 uur** online zijn bij tijdige aanlevering van content en logo. Maatwerk duurt gemiddeld vier weken; complexere projecten kunnen meer tijd vragen.",
  },
  {
    question: "Wat kost een nieuwe website bij Allesis?",
    answer:
      "Bij hosting Zorgeloos (€20 per maand excl. btw) of Pro (€35) bouwen wij uw website zonder bouwkosten, tot maximaal 80 uur werk en met een minimale looptijd van 12 maanden. Vraagt uw website meer werk, dan hoort u dat vooraf en ontvangt u een vrijblijvende offerte.",
  },
  {
    question: "Is elke website AVG-compliant?",
    answer:
      "Ja. Allesis levert standaard privacybeleid, cookie-inrichting en technische basismaatregelen mee, zodat uw site voldoet aan de AVG/GDPR.",
  },
  {
    question: "Bouwt Allesis met Next.js?",
    answer:
      "Ja. Wij werken met modern framework Next.js voor snelle, schaalbare websites die goed scoren op performance en SEO.",
  },
  {
    question: "Kan ik later zelf content aanpassen?",
    answer:
      "Dat hangt af van het gekozen CMS of beheeromgeving. Tijdens oplevering leggen wij uit hoe u teksten en afbeeldingen zelf kunt bijwerken.",
  },
];

export const HOSTING_FAQ: FaqItem[] = [
  {
    question: "Krijg ik echt een gratis website bij de hosting?",
    answer:
      "Ja. Bij Zorgeloos en Pro bouwen wij elke website gratis, of het nu een bedrijfssite, webshop of maatwerk is, tot maximaal 80 uur werk. U betaalt alleen de hosting, per maand of per jaar (minimaal 12 maanden). Zegt u de hosting op, dan wordt de website inactief en vervalt deze; de eerste 24 maanden kan de website niet worden verhuisd in verband met onze bouwkosten.",
  },
  {
    question: "Kan ik per maand betalen?",
    answer:
      "Ja. U kiest bij het bestellen voor betalen per jaar of per maand. Bij maandelijks betalen betaalt u de eerste maand direct met iDEAL via ING Checkout en ontvangt u daarna elke maand een factuur met betaallink. De minimale looptijd is 12 maanden.",
  },
  {
    question: "Waar staat de hosting van Allesis?",
    answer:
      "Uw website draait op het wereldwijde netwerk van Vercel, met datacenters in Europa en de Verenigde Staten. Nederlandse bezoekers krijgen de site uit een Europees datacenter. Klantgegevens staan in een database in de EU (Ierland). Meer uitleg op allesis.nl/techniek.",
  },
  {
    question: "Wat kost webhosting bij Allesis?",
    answer:
      "Er zijn drie pakketten (per maand, excl. btw): Basis €17,50 (websitehosting, SSL, wekelijkse back-ups en support per e-mail, zonder gratis website), Zorgeloos €20 (met gratis website, SSL, dagelijkse back-ups en persoonlijke helpdesk; de meest logische keuze) en Pro €35 (alles uit Zorgeloos plus mailhosting, voorrang, uptime-bewaking, maandrapport en een uur kleine wijzigingen per maand). Mailhosting op uw eigen domein kost bij Basis en Zorgeloos €15 per jaar.",
  },
  {
    question: "Zit een SSL-certificaat inbegrepen?",
    answer:
      "Ja. Het SSL-certificaat is inbegrepen en wordt automatisch verlengd.",
  },
  {
    question: "Kan ik mijn bestaande domeinnaam meenemen?",
    answer:
      "Ja. U kunt een bestaand domein laten verhuizen of DNS door ons laten beheren; wij helpen bij de technische overstap.",
  },
  {
    question: "Is er helpdesk bij problemen?",
    answer:
      `Ja. ${HELPDESK_UITLEG}`,
  },
];

export const SEO_FAQ: FaqItem[] = [
  {
    question: "Wat houdt SEO bij Allesis in?",
    answer:
      "SEO omvat technische optimalisatie, zoekwoordenonderzoek, on-page structuur, lokale vindbaarheid en monitoring via Google Search Console.",
  },
  {
    question: "Hoe snel zie ik SEO-resultaat?",
    answer:
      "Eerste verbeteringen in indexering en rankings zijn vaak binnen enkele weken zichtbaar; structureel resultaat vraagt meestal drie tot zes maanden doorlopend werk.",
  },
  {
    question: "Doen jullie ook lokale SEO?",
    answer:
      "Ja. Wij optimaliseren voor regionale zoekopdrachten, Google Bedrijfsprofiel en consistente bedrijfsgegevens (NAP) op uw site.",
  },
  {
    question: "Is SEO relevant voor AI-zoekmachines?",
    answer:
      "Ja. Duidelijke contentstructuur, schema markup en snelle sites helpen ook bij AI-overzichten zoals Google AI Overviews, ChatGPT en Perplexity.",
  },
  {
    question: "Wat kost SEO bij Allesis?",
    answer:
      "SEO is maatwerk via maandelijkse trajecten. Na een korte intake ontvangt u een voorstel op basis van uw markt en concurrentie.",
  },
];

export const AVG_FAQ: FaqItem[] = [
  {
    question: "Is mijn website verplicht AVG-proof?",
    answer:
      "Ja, zodra u persoonsgegevens verwerkt (formulieren, nieuwsbrief, analytics) moet u kunnen aantonen dat u aan de AVG voldoet met onder meer informatie aan bezoekers en een rechtmatige grondslag.",
  },
  {
    question: "Wat kost een AVG-fix?",
    answer:
      "Het instappakket start vanaf €69,99 excl. btw voor kleinere sites. Grotere of complexe websites ontvangen een offerte na scan.",
  },
  {
    question: "Hoe snel is mijn site compliant?",
    answer:
      "Vaak binnen enkele werkdagen na akkoord, afhankelijk van uw CMS, analytics-tools en het aantal integraties.",
  },
  {
    question: "Wat zit er in het AVG-instappakket?",
    answer:
      "Privacy- en cookiebeleid, cookiebanner-instellingen, formuliertransparantie en concrete technische aanbevelingen voor analytics en embeds.",
  },
  {
    question: "Is er een gratis AVG-check?",
    answer:
      "Ja. Via allesis.nl/avg-check voert u een gratis eerste scan uit op veelvoorkomende privacy- en cookieproblemen.",
  },
];
