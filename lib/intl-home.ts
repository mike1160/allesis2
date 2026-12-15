import type { IntlTaal } from "@/lib/talen";

/** Startpagina in EN, DE en FR. Prijzen en voorwaarden moeten gelijk blijven aan lib/gratis-website.ts en lib/hosting-pakketten.ts. */
export type IntlHome = {
  locale: string;
  metaTitel: string;
  metaTekst: string;
  h1: [string, string];
  intro: string;
  whatsapp: string;
  waTekst: string;
  mail: string;
  werkTitel: string;
  watTitel: string;
  wat: { titel: string; tekst: string }[];
  prijsTitel: string;
  perMaand: string;
  plannen: { naam: string; prijs: string; tekst: string }[];
  kleine: string;
  stappenTitel: string;
  stappen: string[];
  faqTitel: string;
  faq: { question: string; answer: string }[];
  slotTitel: string;
  slot: string;
  nav: { werk: string; prijzen: string; vragen: string; contact: string };
};

export const INTL_HOME: Record<IntlTaal, IntlHome> = {
  en: {
    locale: "en_GB",
    metaTitel: "Web design and hosting in the Netherlands | Allesis Haarlem",
    metaTekst: "Allesis in Haarlem builds your website at no build cost when you host with us, from €20 per month excl. VAT. Webshops, booking and multilingual sites. Contact by WhatsApp or email.",
    h1: ["Your website built free.", "You only pay for hosting."],
    intro: "We are a web studio in Haarlem, the Netherlands. We design, write, build and host websites for businesses, in English, Dutch, German, French and Thai.",
    whatsapp: "Message us on WhatsApp",
    waTekst: "Hello Allesis, I have a question about a website.",
    mail: "Email us",
    werkTitel: "Recent work",
    watTitel: "What we do",
    wat: [
      { titel: "Websites and webshops", tekst: "Designed for your business, from a company site to a shop or online booking. Up to 80 hours of work is included." },
      { titel: "Copywriting", tekst: "Send us a few lines about your business. We turn them into complete pages for you to approve." },
      { titel: "Found on Google and in AI", tekst: "Fast pages and clear answers, set up so search engines and assistants such as ChatGPT can read them." },
      { titel: "Hosting and care", tekst: "SSL, security updates and daily backups, with one person who knows your site." },
    ],
    prijsTitel: "Clear prices",
    perMaand: "per month excl. VAT",
    plannen: [
      { naam: "Zorgeloos (worry-free)", prijs: "€20", tekst: "Hosting, maintenance and your website built free of charge." },
      { naam: "Pro", prijs: "€35", tekst: "For webshops and busier websites. Website also built free of charge." },
    ],
    kleine: "Minimum term 12 months. If you cancel the hosting, the website lapses, and it cannot be moved during the first 24 months. Your domain name always stays yours. Subject to acceptance.",
    stappenTitel: "How it works",
    stappen: ["Send us your wishes, a few lines of text and your photos.", "We write and build the website. You see it before anyone else.", "You approve it and we put it online."],
    faqTitel: "Questions",
    faq: [
      { question: "Do I need to speak Dutch?", answer: "No. You can write to us in English, and we can build your website in several languages." },
      { question: "Is the website really free?", answer: "You pay no build costs with the Zorgeloos or Pro hosting plan, up to 80 hours of work. You pay for hosting for at least 12 months." },
      { question: "How do we stay in touch?", answer: "By WhatsApp or email. We reply within one working day." },
    ],
    slotTitel: "Tell us what you need",
    slot: "A short message is enough. We reply within one working day.",
    nav: { werk: "Work", prijzen: "Prices", vragen: "Questions", contact: "Contact" },
  },
  de: {
    locale: "de_DE",
    metaTitel: "Webdesign und Hosting aus den Niederlanden | Allesis Haarlem",
    metaTekst: "Allesis aus Haarlem erstellt Ihre Website ohne Erstellungskosten, wenn Sie bei uns hosten: ab 20 € pro Monat zzgl. MwSt. Webshops, Terminbuchung, mehrsprachige Websites. Kontakt per WhatsApp oder E-Mail.",
    h1: ["Ihre Website kostenlos erstellt.", "Sie zahlen nur das Hosting."],
    intro: "Wir sind ein Webstudio in Haarlem in den Niederlanden. Wir gestalten, texten, programmieren und hosten Websites für Unternehmen, auf Deutsch, Niederländisch, Englisch, Französisch und Thai.",
    whatsapp: "Per WhatsApp schreiben",
    waTekst: "Hallo Allesis, ich habe eine Frage zu einer Website.",
    mail: "E-Mail schreiben",
    werkTitel: "Aktuelle Projekte",
    watTitel: "Was wir machen",
    wat: [
      { titel: "Websites und Webshops", tekst: "Für Ihr Unternehmen gestaltet, von der Firmenwebsite bis zum Shop oder zur Online-Terminbuchung. Bis zu 80 Arbeitsstunden sind enthalten." },
      { titel: "Texte", tekst: "Schicken Sie uns ein paar Zeilen über Ihr Unternehmen. Wir machen daraus fertige Seiten, die Sie freigeben." },
      { titel: "Gefunden bei Google und KI", tekst: "Schnelle Seiten und klare Antworten, die Suchmaschinen und Assistenten wie ChatGPT lesen können." },
      { titel: "Hosting und Pflege", tekst: "SSL, Sicherheitsupdates und tägliche Backups, mit einem festen Ansprechpartner, der Ihre Website kennt." },
    ],
    prijsTitel: "Klare Preise",
    perMaand: "pro Monat zzgl. MwSt.",
    plannen: [
      { naam: "Zorgeloos (sorgenfrei)", prijs: "20 €", tekst: "Hosting, Wartung und Ihre Website ohne Erstellungskosten." },
      { naam: "Pro", prijs: "35 €", tekst: "Für Webshops und stärker besuchte Websites. Ebenfalls ohne Erstellungskosten." },
    ],
    kleine: "Mindestlaufzeit 12 Monate. Wenn Sie das Hosting kündigen, entfällt die Website; in den ersten 24 Monaten ist kein Umzug möglich. Ihre Domain gehört immer Ihnen. Annahme vorbehalten.",
    stappenTitel: "So läuft es ab",
    stappen: ["Sie schicken uns Ihre Wünsche, ein paar Zeilen Text und Ihre Fotos.", "Wir texten und bauen die Website. Sie sehen sie als Erste.", "Sie geben sie frei und wir stellen sie online."],
    faqTitel: "Fragen",
    faq: [
      { question: "Muss ich Niederländisch sprechen?", answer: "Nein. Sie können uns auf Deutsch schreiben, und wir erstellen Ihre Website in mehreren Sprachen." },
      { question: "Ist die Website wirklich kostenlos?", answer: "Bei den Hostingpaketen Zorgeloos und Pro zahlen Sie keine Erstellungskosten, bis zu 80 Arbeitsstunden. Das Hosting bezahlen Sie mindestens 12 Monate." },
      { question: "Wie bleiben wir in Kontakt?", answer: "Per WhatsApp oder E-Mail. Wir antworten innerhalb eines Werktags." },
    ],
    slotTitel: "Sagen Sie uns, was Sie brauchen",
    slot: "Eine kurze Nachricht genügt. Wir antworten innerhalb eines Werktags.",
    nav: { werk: "Projekte", prijzen: "Preise", vragen: "Fragen", contact: "Kontakt" },
  },
  fr: {
    locale: "fr_FR",
    metaTitel: "Création de sites web et hébergement aux Pays-Bas | Allesis Haarlem",
    metaTekst: "Allesis, à Haarlem, crée votre site web sans frais de création si vous l'hébergez chez nous, dès 20 € par mois hors TVA. Boutiques en ligne, réservation, sites multilingues. Contact par WhatsApp ou e-mail.",
    h1: ["Votre site créé gratuitement.", "Vous ne payez que l'hébergement."],
    intro: "Nous sommes un studio web à Haarlem, aux Pays-Bas. Nous concevons, rédigeons, développons et hébergeons des sites pour les entreprises, en français, néerlandais, anglais, allemand et thaï.",
    whatsapp: "Écrire sur WhatsApp",
    waTekst: "Bonjour Allesis, j'ai une question au sujet d'un site web.",
    mail: "Envoyer un e-mail",
    werkTitel: "Réalisations récentes",
    watTitel: "Ce que nous faisons",
    wat: [
      { titel: "Sites et boutiques en ligne", tekst: "Conçus pour votre entreprise, du site vitrine à la boutique ou à la réservation en ligne. Jusqu'à 80 heures de travail incluses." },
      { titel: "Rédaction", tekst: "Envoyez-nous quelques lignes sur votre activité. Nous en faisons des pages complètes, que vous validez." },
      { titel: "Visible sur Google et dans l'IA", tekst: "Des pages rapides et des réponses claires, lisibles par les moteurs de recherche et les assistants comme ChatGPT." },
      { titel: "Hébergement et entretien", tekst: "SSL, mises à jour de sécurité et sauvegardes quotidiennes, avec un interlocuteur qui connaît votre site." },
    ],
    prijsTitel: "Des prix clairs",
    perMaand: "par mois hors TVA",
    plannen: [
      { naam: "Zorgeloos (sans souci)", prijs: "20 €", tekst: "Hébergement, entretien et création de votre site sans frais." },
      { naam: "Pro", prijs: "35 €", tekst: "Pour les boutiques et les sites plus fréquentés. Création également sans frais." },
    ],
    kleine: "Durée minimale de 12 mois. Si vous résiliez l'hébergement, le site est supprimé ; il ne peut pas être transféré pendant les 24 premiers mois. Votre nom de domaine reste toujours le vôtre. Sous réserve d'acceptation.",
    stappenTitel: "Comment ça se passe",
    stappen: ["Vous nous envoyez vos souhaits, quelques lignes de texte et vos photos.", "Nous rédigeons et créons le site. Vous le découvrez en premier.", "Vous le validez et nous le mettons en ligne."],
    faqTitel: "Questions",
    faq: [
      { question: "Faut-il parler néerlandais ?", answer: "Non. Vous pouvez nous écrire en français, et nous créons votre site en plusieurs langues." },
      { question: "Le site est-il vraiment gratuit ?", answer: "Avec l'hébergement Zorgeloos ou Pro, vous ne payez aucun frais de création, jusqu'à 80 heures de travail. Vous payez l'hébergement pendant au moins 12 mois." },
      { question: "Comment restons-nous en contact ?", answer: "Par WhatsApp ou e-mail. Nous répondons sous un jour ouvré." },
    ],
    slotTitel: "Dites-nous ce qu'il vous faut",
    slot: "Un court message suffit. Nous répondons sous un jour ouvré.",
    nav: { werk: "Réalisations", prijzen: "Prix", vragen: "Questions", contact: "Contact" },
  },
};
