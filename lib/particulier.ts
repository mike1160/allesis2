import type { FaqItem } from "@/lib/json-ld";
import { FOTOS, type Foto } from "@/lib/fotos";

/**
 * Thema-sites voor particulieren: gratis ingericht, hosting €15 per maand incl. btw (minimaal 12 maanden).
 * Eén bron voor de overzichtspagina, themapagina's, sitemap, llms.txt en de popup.
 */

export const PARTICULIER_BESTEL = (thema: string) =>
  `/hosting?pakket=particulier&termijn=maand&thema=${encodeURIComponent(thema)}#hosting-bestellen`;

export const PARTICULIER_KLEINE_LETTERTJES = [
  "Gratis ingericht op basis van het gekozen thema. Extra maatwerk in overleg.",
  "Hosting €15 per maand incl. btw, minimaal 12 maanden. Daarna maandelijks opzegbaar.",
  "Inclusief eigen .nl-domeinnaam zolang de hosting loopt.",
  "Eén update per maand inbegrepen: u stuurt foto's en tekst per mail of WhatsApp, wij plaatsen ze.",
  "Stopt de hosting, dan gaat de site offline. Op verzoek ontvangt u een kopie van uw teksten en foto's.",
  "Alles op basis van acceptatie: wij kunnen een aanvraag zonder opgave van reden weigeren. Wij bouwen geen sites met haat, discriminatie of illegale inhoud.",
];

export type Thema = {
  slug: string;
  naam: string;
  /** Korte titel voor kaarten en de popup. */
  kort: string;
  emoji: string;
  metaTitel: string;
  omschrijving: string;
  intro: string;
  foto: Foto;
  /** Wat er nu op de markt is, en waar het tekortschiet. */
  markt: string[];
  /** Wat Allesis anders doet. */
  anders: string[];
  /** Onderdelen van de site. */
  onderdelen: { titel: string; tekst: string }[];
  voorbeeld: string;
  faq: FaqItem[];
};

export const THEMAS: Thema[] = [
  {
    slug: "huis-te-koop-website",
    naam: "Huis te koop-website",
    kort: "Eigen site voor uw woning, naast Funda",
    emoji: "🏡",
    metaTitel: "Eigen website voor uw huis te koop, naast Funda",
    omschrijving:
      "Een eigen website voor uw woning, met eigen adres (zoals dorpsstraat12.nl), foto's, plattegrond, buurtinformatie en een bezichtigingsformulier. Gratis gemaakt, €15 per maand.",
    intro:
      "Op Funda staat uw huis tussen duizenden andere, in hetzelfde vaste format. Met een eigen website vertelt u het hele verhaal van uw woning, onder een eigen, makkelijk te onthouden adres. Ideaal voor op het te-koopbord, in een advertentie of naast de Funda-link van uw makelaar.",
    foto: FOTOS.huis,
    markt: [
      "Funda is alleen toegankelijk via een makelaar; zelfverkopers vallen erbuiten of betalen een doe-het-zelfmakelaar.",
      "Advertenties op Funda, Jaap of Marktplaats hebben allemaal hetzelfde vaste format, zonder ruimte voor het verhaal van de woning.",
      "Losse woningpresentaties van fotografen zijn vaak duur en verdwijnen na de verkoop.",
    ],
    anders: [
      "Uw eigen domeinnaam, bijvoorbeeld dorpsstraat12.nl, en een QR-code voor op het bord.",
      "Ruimte voor het verhaal: wat u zelf mist als u vertrekt, de buren, de zon in de tuin.",
      "Werkt naast uw makelaar: wij linken naar Funda en uw makelaar staat er gewoon op.",
    ],
    onderdelen: [
      { titel: "Grote fotogalerij", tekst: "Alle ruimtes, met plattegrond en eventueel video of 360°-tour." },
      { titel: "Kenmerken in één oogopslag", tekst: "Vraagprijs, woonoppervlak, energielabel, bouwjaar, kavel." },
      { titel: "Buurt & voorzieningen", tekst: "Scholen, winkels, ov en sport op loopafstand." },
      { titel: "Bezichtiging aanvragen", tekst: "Formulier dat direct bij u of uw makelaar binnenkomt." },
      { titel: "QR-code voor het bord", tekst: "Voorbijgangers scannen en zien meteen alles." },
      { titel: "Na de verkoop: 'Verkocht!'", tekst: "Met één bericht zetten wij de site op verkocht." },
    ],
    voorbeeld: "/voorbeeld/huis-te-koop",
    faq: [
      { question: "Mag ik naast Funda een eigen website voor mijn huis hebben?", answer: "Ja. Een eigen website is uw eigen presentatie. Werkt u met een makelaar, dan noemen we de makelaar en linken we naar de Funda-pagina." },
      { question: "Kan de site na de verkoop weg?", answer: "Ja. De minimale looptijd is 12 maanden; daarna kunt u maandelijks opzeggen. Veel mensen houden de site als herinnering aan hun oude huis." },
    ],
  },
  {
    slug: "geboortesite-kind-0-tot-21",
    naam: "Geboorte- en opgroeisite",
    kort: "Van geboorte tot 21 jaar, week na week",
    emoji: "👶",
    metaTitel: "Geboortesite: een eigen website voor uw kind, van 0 tot 21 jaar",
    omschrijving:
      "Een eigen website voor uw kind: vanaf de geboorte elke week, daarna elke maand en elk jaar een update, tot 21 jaar. Afgeschermd voor familie. Gratis gemaakt, €15 per maand.",
    intro:
      "Babyapps houden mijlpalen bij, maar ze zijn niet makkelijk te delen en verdwijnen als de app stopt. Wij maken een eigen website voor uw kind die meegroeit: het eerste jaar per week, daarna per maand, en vanaf 2 jaar per jaar. Tot 21 jaar. En op hun 18e of 21e geeft u de site, met eigen domeinnaam, cadeau.",
    foto: FOTOS.baby,
    markt: [
      "Babyapps houden mijlpalen bij tot een jaar of zes, maar delen met opa en oma is vaak lastig of kan niet.",
      "Foto's in een groepsapp of op sociale media raken kwijt en zijn openbaarder dan u wilt.",
      "Een papieren babyboek houdt na het eerste jaar meestal op.",
    ],
    anders: [
      "Een tijdlijn van 0 tot 21 jaar: per week, per maand, per jaar.",
      "Standaard afgeschermd met een wachtwoord en niet vindbaar in Google: alleen familie en vrienden kijken mee.",
      "Overdraagbaar: op de 18e of 21e verjaardag krijgt uw kind de site en de domeinnaam.",
    ],
    onderdelen: [
      { titel: "Geboortekaartje online", tekst: "Naam, datum, tijd, gewicht en lengte, met foto." },
      { titel: "Tijdlijn 0-21 jaar", tekst: "Eerste jaar per week, tot 2 jaar per maand, daarna per jaar." },
      { titel: "Groeigrafiek", tekst: "Lengte en gewicht in een overzichtelijke grafiek." },
      { titel: "Mijlpalen", tekst: "Eerste lachje, eerste stapjes, eerste schooldag, zwemdiploma." },
      { titel: "Brieven voor later", tekst: "Berichten van ouders en grootouders die uw kind later leest." },
      { titel: "Afgeschermd", tekst: "Wachtwoord en geen indexering door zoekmachines." },
    ],
    voorbeeld: "/voorbeeld/geboortesite",
    faq: [
      { question: "Is de site van mijn kind openbaar?", answer: "Nee. Standaard is de site afgeschermd met een wachtwoord en vragen wij zoekmachines om de site niet op te nemen. U bepaalt wie het wachtwoord krijgt." },
      { question: "Hoe vaak kan ik updates plaatsen?", answer: "Eén update per maand is inbegrepen: u stuurt foto's en tekst via mail of WhatsApp en wij plaatsen ze. Meer updates of een eigen beheertoegang kan in overleg." },
    ],
  },
  {
    slug: "in-memoriam-website",
    naam: "In memoriam-website",
    kort: "Herinneringsplek met kalender en uitvaartinfo",
    emoji: "🕯️",
    metaTitel: "In memoriam-website na een overlijden: uitvaart, levensverhaal en herinneringen",
    omschrijving:
      "Een eigen herinneringswebsite na een overlijden: uitvaartgegevens, aanmelden voor de uitvaart, levensverhaal, condoleances en een herinneringskalender. Gratis gemaakt, €15 per maand.",
    intro:
      "Na een overlijden moet er veel tegelijk geregeld en gedeeld worden. Met een eigen in memoriam-website staat alles op één plek: de gegevens van de uitvaart, wie er komt, het levensverhaal, foto's en de berichten van iedereen die wil meeleven. En daarna blijft het een plek om te herdenken, met een kalender voor de dagen die ertoe doen.",
    foto: FOTOS.kaars,
    markt: [
      "Gratis condoleancepagina's verdwijnen vaak na drie maanden, tenzij u bijbetaalt.",
      "Platforms tonen herdenkingen tussen advertenties en andere overlijdensberichten.",
      "Uitvaartinformatie, aanmeldingen en herinneringen staan verspreid over mail, appgroepen en papieren kaarten.",
    ],
    anders: [
      "Een eigen, rustige plek zonder advertenties, onder een eigen domeinnaam.",
      "Uitvaartgegevens én een aanmeldlijst, zodat u weet wie er komt.",
      "Een herinneringskalender met verjaardag, sterfdag en andere dagen, in één klik in uw eigen agenda.",
    ],
    onderdelen: [
      { titel: "Overlijdensbericht", tekst: "Naam, geboorte- en sterfdatum, foto en een korte tekst." },
      { titel: "Uitvaartgegevens", tekst: "Datum, tijd, locatie met route en het programma." },
      { titel: "Aanmeldlijst aanwezigen", tekst: "Gasten melden zich aan, met aantal personen en eventueel koffietafel." },
      { titel: "Levensverhaal", tekst: "Het verhaal van een leven, in hoofdstukken, met foto's." },
      { titel: "Herinneringskalender", tekst: "Verjaardag, sterfdag en eigen dagen, te zetten in elke agenda." },
      { titel: "Condoleanceregister", tekst: "Berichten van familie, vrienden en collega's, door u te modereren." },
    ],
    voorbeeld: "/voorbeeld/in-memoriam",
    faq: [
      { question: "Hoe snel staat een in memoriam-website online?", answer: "Meestal binnen één werkdag nadat u de gegevens heeft aangeleverd, zodat de uitvaartinformatie op tijd gedeeld kan worden." },
      { question: "Kunnen berichten in het condoleanceregister worden gecontroleerd?", answer: "Ja. Berichten verschijnen pas nadat u of wij ze hebben goedgekeurd." },
      { question: "Blijft de site daarna bestaan?", answer: "Zolang de hosting loopt, blijft de site online. Na de eerste 12 maanden betaalt u maandelijks en kunt u maandelijks opzeggen." },
    ],
  },
  {
    slug: "huisdier-in-memoriam",
    naam: "In memoriam voor uw huisdier",
    kort: "Herinneringsplek voor hond, kat, paard en meer",
    emoji: "🐾",
    metaTitel: "In memoriam-website voor uw huisdier: hond, kat, paard, konijn en meer",
    omschrijving:
      "Een herinneringswebsite voor uw overleden huisdier: foto's, levensverhaal, herinneringskalender en berichten van vrienden. Voor hond, kat, paard, konijn, hamster, varken, goudvis en elk ander dier. €15 per maand.",
    intro:
      "Een huisdier is familie. Toch zijn er in Nederland nauwelijks mooie plekken om een dier te herdenken; het aanbod is vooral Engelstalig of beperkt tot een kaarsje op een forum. Wij maken een eigen herinneringssite voor uw dier, met het verhaal, de foto's en de dagen die u niet wilt vergeten.",
    foto: FOTOS.hond,
    markt: [
      "Online gedenkplekken voor dieren zijn vooral Engelstalig en internationaal.",
      "Nederlandse opties beperken zich vaak tot een kaarsje op een forum of een post op sociale media.",
      "Fysieke herinneringen (fotocollage, urn) zijn er volop, een eigen digitale plek nauwelijks.",
    ],
    anders: [
      "Een eigen Nederlandstalige site per dier, met eigen domeinnaam als u dat wilt.",
      "Voor elk dier: hond, kat, paard, konijn, cavia, hamster, varken, vogel, goudvis.",
      "Herinneringskalender met verjaardag, 'adoptiedag' en sterfdag.",
    ],
    onderdelen: [
      { titel: "Profiel", tekst: "Naam, soort, ras, geboorte- of adoptiedatum en sterfdatum." },
      { titel: "Levensverhaal", tekst: "De streken, de rituelen, de favoriete plekjes." },
      { titel: "Fotogalerij", tekst: "Van pup of kitten tot de laatste wandeling." },
      { titel: "Herinneringskalender", tekst: "Verjaardag, adoptiedag en sterfdag in uw agenda." },
      { titel: "Berichten", tekst: "Lieve woorden van familie, buren en de dierenarts." },
      { titel: "Ook voor uw stal of kennel", tekst: "Meerdere dieren op één site kan ook." },
    ],
    voorbeeld: "/voorbeeld/huisdier",
    faq: [
      { question: "Voor welke dieren kan dit?", answer: "Voor elk dier: honden, katten, paarden, pony's, konijnen, cavia's, hamsters, varkens, vogels, vissen en meer." },
      { question: "Kan ik meerdere dieren op één site zetten?", answer: "Ja. Veel mensen maken één herinneringsplek voor al hun dieren door de jaren heen." },
    ],
  },
  {
    slug: "loterijpot-pagina",
    naam: "Loterijpot-pagina",
    kort: "Speel samen, deel eerlijk: wie legde in, wat viel er",
    emoji: "🎟️",
    metaTitel: "Loterijpot-pagina: samen spelen met collega's of vrienden, eerlijk bijgehouden",
    omschrijving:
      "Een eigen pagina voor uw loterijpot met collega's, buren of vrienden: wie doet mee, wie heeft betaald, welke loten, hoe vaak gespeeld en wat er gewonnen is. Transparant en eerlijk gedeeld. €15 per maand.",
    intro:
      "Samen meespelen in een loterij is gezellig, totdat niemand meer weet wie er heeft betaald of hoe een prijs verdeeld moet worden. Met een loterijpot-pagina ziet iedereen hetzelfde overzicht: deelnemers, inleg, loten, trekkingen en uitkeringen. Ook leuk voor uzelf: eerlijk zien hoe vaak u speelt en hoe vaak u wint.",
    foto: FOTOS.loterij,
    markt: [
      "Loterijpotten worden bijgehouden in Excel, een appgroep of een schriftje; bij een prijs ontstaat discussie.",
      "Er is geen eenvoudige, gedeelde plek die voor alle deelnemers hetzelfde laat zien.",
      "Spelers hebben weinig zicht op wat ze in een jaar inleggen tegenover wat ze winnen.",
    ],
    anders: [
      "Eén overzicht voor iedereen: deelnemers, betalingen, loten en uitslagen.",
      "Eerlijk inzicht: totale inleg tegenover totale winst, per maand en per jaar.",
      "Met een speelreglement van de pot, zodat vooraf duidelijk is hoe prijzen verdeeld worden.",
    ],
    onderdelen: [
      { titel: "Deelnemers en inleg", tekst: "Wie doet mee en wie heeft deze maand betaald." },
      { titel: "Loten en nummers", tekst: "Welke loten de pot heeft, per loterij." },
      { titel: "Trekkingen en uitslagen", tekst: "Per trekking: gewonnen of niet, en hoeveel." },
      { titel: "Inleg versus winst", tekst: "Een eerlijke grafiek: wat ging erin, wat kwam eruit." },
      { titel: "Verdeling van prijzen", tekst: "Automatisch berekend per deelnemer, volgens het reglement." },
      { titel: "Speelreglement", tekst: "Afspraken van de pot op één plek, zodat er geen discussie ontstaat." },
    ],
    voorbeeld: "/voorbeeld/loterijpot",
    faq: [
      { question: "Kan ik via de pagina loten kopen of betalen?", answer: "Nee. De pagina houdt alleen bij wie meedoet, wat er is ingelegd en wat er is gewonnen. Loten koopt u zelf bij een vergunde loterij." },
      { question: "Is dit gokken?", answer: "De pagina is een administratie, geen kansspel. Speel bewust: deelname aan loterijen is vanaf 18 jaar. Hulp nodig? Kijk op loketkansspel.nl." },
    ],
  },
];

/** Dieren voor de huisdierpagina's (eigen SEO-landingspagina per dier). */
export const DIEREN: { slug: string; naam: string; meervoud: string; emoji: string; zin: string }[] = [
  { slug: "hond", naam: "hond", meervoud: "honden", emoji: "🐕", zin: "Jarenlang uw maatje op elke wandeling, aan het voeteneind en bij de deur als u thuiskwam." },
  { slug: "kat", naam: "kat", meervoud: "katten", emoji: "🐈", zin: "Eigenwijs, aanhankelijk op haar eigen voorwaarden, en altijd precies op uw toetsenbord." },
  { slug: "paard", naam: "paard", meervoud: "paarden", emoji: "🐎", zin: "Een band van jaren: de ritten, de wedstrijden, de rust van de stal." },
  { slug: "konijn", naam: "konijn", meervoud: "konijnen", emoji: "🐇", zin: "Zacht, nieuwsgierig en vaak veel slimmer dan iedereen dacht." },
  { slug: "cavia", naam: "cavia", meervoud: "cavia's", emoji: "🐹", zin: "Dat piepje als de koelkast openging, dat vergeet u nooit." },
  { slug: "hamster", naam: "hamster", meervoud: "hamsters", emoji: "🐹", zin: "Klein, maar het eerste eigen huisdier en dus groot in het hart." },
  { slug: "varken", naam: "varken", meervoud: "varkens", emoji: "🐖", zin: "Slim, sociaal en een echt gezinslid op het erf of in de tuin." },
  { slug: "vogel", naam: "vogel", meervoud: "vogels", emoji: "🦜", zin: "Het gefluit in huis, de woordjes die hij leerde, de kleuren in de kamer." },
  { slug: "goudvis", naam: "goudvis", meervoud: "goudvissen", emoji: "🐠", zin: "Ook een goudvis kan jaren meegaan, en gemist worden." },
];

export const MEER_THEMAS = [
  "Bruiloft-website met RSVP en cadeaulijst",
  "Jubileum, Abraham of Sarah",
  "Reünie of klassenfeest",
  "Verbouwdagboek",
  "Reisblog van een wereldreis",
  "Familiestamboom",
];

export function vindThema(slug: string) {
  return THEMAS.find((t) => t.slug === slug);
}
