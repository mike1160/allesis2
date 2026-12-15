import type { CaseId } from "@/lib/klantcases";
import type { FaqItem } from "@/lib/json-ld";
import { WINKEL_PAGINAS } from "@/lib/vak-winkels";

/**
 * Landingspagina's "website laten maken voor [vak]" op /website-laten-maken/[slug].
 * Elke pagina heeft eigen inhoud: geen doorgekopieerde tekst met alleen een ander vak erin.
 * Geen verzonnen cijfers, reviews of klanten gebruiken.
 */
export type VakPagina = {
  slug: string;
  /** "loodgieter" in lopende tekst. */
  vak: string;
  /** Naam op kaarten en in kruimelpad. */
  label: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  /** Kort, citeerbaar antwoord voor zoekmachines en AI-assistenten. */
  kortAntwoord: string;
  herkenbaar: { titel: string; tekst: string }[];
  functies: { titel: string; tekst: string }[];
  paginas: { naam: string; waarom: string }[];
  zoektermen: string[];
  vindbaarheid: string;
  fouten: string[];
  cases: CaseId[];
  caseTekst: string;
  faq: FaqItem[];
  verwant: string[];
  extraLink?: { href: string; label: string };
};

/** Vakmensen, salons en praktijken; winkels staan in lib/vak-winkels.ts. */
export const DIENST_PAGINAS: VakPagina[] = [
  {
    slug: "massagepraktijk",
    vak: "massagepraktijk",
    label: "Massagepraktijk",
    title: "Website laten maken voor uw massagepraktijk",
    description:
      "Website voor uw massagepraktijk of massagesalon: behandelingen, tarieven, online boeken en cadeaubonnen. €0 bouwkosten bij hosting vanaf €20 per maand.",
    h1: "Website laten maken voor uw massagepraktijk",
    intro:
      "Uw handen zijn bezig, dus de telefoon blijft liggen. Een goede website legt uit welke massage past, laat de prijs zien en neemt de boeking aan terwijl u werkt.",
    kortAntwoord:
      "Een website voor een massagepraktijk heeft minimaal een overzicht van massages met duur en prijs, een boekknop, informatie over de masseur en het adres met parkeerinformatie nodig.",
    herkenbaar: [
      { titel: "Klanten weten niet wat ze moeten kiezen", tekst: "Ontspanning, sport, bindweefsel of hotstone: voor u logisch, voor een nieuwe klant niet. Wie twijfelt, boekt niet." },
      { titel: "U mist telefoontjes tijdens een behandeling", tekst: "Wie geen gehoor krijgt, belt vaak de volgende praktijk. Online boeken vangt dat op, ook 's avonds en in het weekend." },
      { titel: "Verkeerde verwachtingen", tekst: "Een professionele site met uw opleiding, werkwijze en huisregels maakt direct duidelijk wat voor praktijk u bent en houdt ongewenste aanvragen weg." },
    ],
    functies: [
      { titel: "Massages met duur en prijs", tekst: "Per massage: voor wie, wat u doet, 30, 60 of 90 minuten en wat het kost." },
      { titel: "Online boeken", tekst: "Een boekingsmodule in de site, of een knop naar het agendasysteem dat u al gebruikt." },
      { titel: "Keuzehulp", tekst: "Een paar korte vragen die bezoekers naar de passende massage leiden." },
      { titel: "Cadeaubonnen", tekst: "Online te koop, zeker rond feestdagen en Moederdag een welkome extra." },
      { titel: "Uw eerste bezoek", tekst: "Wat trek ik aan, waar parkeer ik, hoe laat moet ik er zijn? Dat scheelt vragen vooraf." },
      { titel: "Diploma's en aansluitingen", tekst: "Laat zien welke opleiding u heeft en bij welke beroepsvereniging u bent aangesloten." },
    ],
    paginas: [
      { naam: "Home", waarom: "Sfeer, plaats en een boekknop in het eerste scherm." },
      { naam: "Een pagina per massage", waarom: "Wie zoekt op 'sportmassage' wil niet op een algemene pagina landen." },
      { naam: "Tarieven", waarom: "Een van de eerste dingen die nieuwe klanten willen weten." },
      { naam: "Over de masseur", waarom: "Mensen kiezen een persoon, geen logo." },
      { naam: "Contact en route", waarom: "Adres, openingstijden en parkeren." },
    ],
    zoektermen: ["massage + uw plaats", "sportmassage in de buurt", "ontspanningsmassage cadeaubon", "massagesalon open op zaterdag"],
    vindbaarheid:
      "Massage wordt bijna altijd lokaal gezocht. Daarom krijgt elke massagevorm een eigen pagina waarin uw plaats natuurlijk terugkomt, en zetten we adres en openingstijden ook als leesbare data voor Google en AI-assistenten in de site.",
    fouten: [
      "Alle massages in één lange lijst zonder uitleg.",
      "Geen prijzen noemen: bezoekers denken dan vaak dat het duur is.",
      "Alleen stockfoto's met hete stenen, zonder uw eigen praktijkruimte.",
    ],
    cases: ["renjitang", "shuxin"],
    caseTekst: "Beide praktijken bieden naast acupunctuur ook massage aan, elk met een eigen behandelpagina en online afspraken.",
    faq: [
      { question: "Kunnen klanten via de website een massage boeken?", answer: "Ja. We bouwen een boekingsmodule in uw website of plaatsen een knop naar het agendasysteem dat u al gebruikt. Klanten kiezen massage, duur en tijdstip, ook buiten uw openingstijden." },
      { question: "Kan ik cadeaubonnen verkopen via mijn massagewebsite?", answer: "Ja. Klanten kunnen een cadeaubon online bestellen en betalen. Voor online betalen heeft u een eigen account bij een betaalprovider nodig; wij koppelen het aan uw site." },
      { question: "Hoe voorkom ik ongepaste aanvragen via mijn site?", answer: "Door duidelijk te zijn over uw werkwijze, opleiding en huisregels, en door professionele foto's en teksten te gebruiken. Ook het formulier kan vragen naar de reden van het bezoek, zodat u vooraf kunt kiezen." },
    ],
    verwant: ["acupuncturist", "schoonheidssalon", "kapper"],
  },
  {
    slug: "acupuncturist",
    vak: "acupunctuurpraktijk",
    label: "Acupuncturist",
    title: "Website laten maken voor acupuncturisten",
    description:
      "Website voor uw acupunctuurpraktijk: behandelingen, vergoedingen, registraties en online afspraken. Gebouwd door de maker van Ren Ji Tang en Shu Xin.",
    h1: "Website laten maken voor uw acupunctuurpraktijk",
    intro:
      "Nieuwe cliënten hebben vragen voordat ze durven te boeken. Doet het pijn? Wordt het vergoed? Bent u geregistreerd? Een goede praktijkwebsite beantwoordt dat rustig en maakt de stap naar een afspraak klein.",
    kortAntwoord:
      "Een website voor een acupuncturist legt uit wat een behandeling inhoudt, toont tarieven, registraties en informatie over vergoeding, en laat cliënten online een afspraak maken.",
    herkenbaar: [
      { titel: "Bezoekers twijfelen over naalden", tekst: "Een heldere pagina over het eerste bezoek neemt meer spanning weg dan een lange uitleg over meridianen." },
      { titel: "Steeds dezelfde vragen over vergoeding", tekst: "Met een overzicht van uw registraties en een verwijzing naar de verzekeraar beantwoordt uw site die vraag voordat de telefoon gaat." },
      { titel: "Moeilijk uit te leggen wat u allemaal doet", tekst: "Acupunctuur, cupping, guasha, tuina, kruiden: zonder structuur raakt een bezoeker de weg kwijt." },
    ],
    functies: [
      { titel: "Pagina per behandeling", tekst: "Acupunctuur, cupping, moxa, tuina en kruiden elk apart en begrijpelijk uitgelegd." },
      { titel: "Online afspraken", tekst: "Cliënten kiezen zelf een tijdstip en krijgen een bevestiging per mail." },
      { titel: "Vergoeding en registraties", tekst: "Beroepsvereniging, AGB-code en wat cliënten bij hun verzekeraar kunnen navragen." },
      { titel: "Uw eerste bezoek", tekst: "Stap voor stap: intake, behandeling, duur en wat u na afloop kunt merken." },
      { titel: "Meertalig", tekst: "Nederlands, Engels of Chinees: handig bij internationale cliënten." },
      { titel: "Zorgvuldige teksten", tekst: "We schrijven zonder genezingsbeloftes. Dat is eerlijk naar cliënten en past bij de regels voor zorgreclame." },
    ],
    paginas: [
      { naam: "Behandelingen", waarom: "Per methode een pagina die ook los gevonden wordt." },
      { naam: "Klachten", waarom: "Waar mensen mee komen, zonder resultaten te beloven." },
      { naam: "Tarieven en vergoeding", waarom: "Voorkomt telefoontjes en verrassingen achteraf." },
      { naam: "Over de behandelaar", waarom: "Opleiding, ervaring en registraties geven vertrouwen." },
      { naam: "Eerste bezoek", waarom: "Verlaagt de drempel voor wie nog nooit acupunctuur heeft gehad." },
    ],
    zoektermen: ["acupunctuur + uw plaats", "acupuncturist vergoed", "doet acupunctuur pijn", "cupping in de buurt"],
    vindbaarheid:
      "Mensen stellen vragen over acupunctuur steeds vaker aan ChatGPT of Gemini. Pagina's die één vraag duidelijk beantwoorden, met uw naam, plaats en registraties erbij, zijn voor zulke assistenten makkelijk te lezen en te noemen.",
    fouten: [
      "Beloven dat een klacht verdwijnt: dat mag niet zomaar en schaadt het vertrouwen.",
      "Vaktaal zonder uitleg.",
      "Registraties en diploma's verstoppen onderaan de site.",
    ],
    cases: ["renjitang", "shuxin"],
    caseTekst: "Voor twee praktijken voor Chinese geneeskunde bouwden we de complete website, van behandelpagina's tot online afspraken.",
    faq: [
      { question: "Heeft Allesis ervaring met websites voor acupuncturisten?", answer: "Ja. Allesis bouwde onder meer de websites van Ren Ji Tang in 's-Hertogenbosch en Shu Xin in Haarlem, twee praktijken voor acupunctuur en Chinese geneeskunde." },
      { question: "Mag ik op mijn website schrijven welke klachten ik behandel?", answer: "U mag vertellen met welke klachten mensen bij u komen, maar wees terughoudend met beloftes over resultaat. Wij helpen met zorgvuldige formuleringen. Vraag bij twijfel uw beroepsvereniging om advies." },
      { question: "Is een afsprakenformulier voor een praktijk AVG-proof te maken?", answer: "Ja. We vragen alleen wat nodig is, versturen gegevens versleuteld en voegen een privacyverklaring toe. Gezondheidsgegevens zijn extra gevoelig; vraag die daarom liever in de praktijk dan via een formulier." },
    ],
    verwant: ["massagepraktijk", "schoonheidssalon", "administratiekantoor"],
  },
  {
    slug: "uitvaartondernemer",
    vak: "uitvaartonderneming",
    label: "Uitvaartondernemer",
    title: "Website laten maken voor uitvaartondernemers",
    description:
      "Rustige website voor uw uitvaartonderneming: dag en nacht bereikbaar, wat te doen bij overlijden, kosten en condoleances. €0 bouwkosten bij hosting.",
    h1: "Website laten maken voor uw uitvaartonderneming",
    intro:
      "Families zoeken u op een van de moeilijkste momenten van hun leven. Dan telt rust: één telefoonnummer, duidelijke eerste stappen en een gezicht bij de naam.",
    kortAntwoord:
      "Een website voor een uitvaartondernemer toont direct het telefoonnummer dat dag en nacht bereikbaar is, legt uit wat te doen bij een overlijden en geeft eerlijke informatie over kosten en werkwijze.",
    herkenbaar: [
      { titel: "Twee heel verschillende bezoekers", tekst: "De een heeft nu hulp nodig, de ander wil rustig vooraf iets regelen. Uw site moet beiden direct de goede kant op wijzen." },
      { titel: "Families durven niet naar de kosten te vragen", tekst: "Een heldere uitleg over wat een uitvaart kost en hoe een verzekering werkt, voelt als hulp en niet als verkoop." },
      { titel: "U bent persoonlijk, uw site niet", tekst: "Zwarte vlakken en stockfoto's van kaarsen vertellen niets over u. Een foto en een paar eigen zinnen wel." },
    ],
    functies: [
      { titel: "Overlijden melden", tekst: "Telefoonnummer altijd in beeld, ook op de telefoon, met één tik te bellen." },
      { titel: "Wat te doen bij overlijden", tekst: "De eerste stappen op volgorde, in gewone taal en goed leesbaar." },
      { titel: "Condoleance- en herinneringspagina's", tekst: "Een afgeschermde pagina per overledene met uitvaartgegevens, aanmelden en berichten." },
      { titel: "Kosten en verzekering", tekst: "Voorbeelden van uitvaarten met wat erbij zit, zodat families weten waar ze aan toe zijn." },
      { titel: "Wensen vastleggen", tekst: "Een formulier of invulboekje voor wie vooraf iets wil regelen." },
      { titel: "Rustig ontwerp", tekst: "Grote letters, zachte kleuren, geen pop-ups en geen schreeuwende knoppen." },
    ],
    paginas: [
      { naam: "Bij een overlijden", waarom: "De belangrijkste pagina: bereikbaar vanaf elk scherm." },
      { naam: "Uitvaartmogelijkheden", waarom: "Begraven, cremeren, thuisopbaring, natuurbegraven." },
      { naam: "Kosten", waarom: "Openheid geeft rust en voorkomt misverstanden." },
      { naam: "Over ons", waarom: "Families willen weten wie er aan de deur komt." },
      { naam: "Vooraf regelen", waarom: "Voor mensen die nu al hun wensen willen bespreken." },
    ],
    zoektermen: ["uitvaartondernemer + uw plaats", "wat te doen bij overlijden thuis", "uitvaart kosten", "uitvaartverzorger dag en nacht"],
    vindbaarheid:
      "Families zoeken bijna altijd op plaats of vragen een AI-assistent wat ze eerst moeten doen. We schrijven daarom een volledige, rustige uitleg over de eerste stappen en koppelen die duidelijk aan uw naam en werkgebied.",
    fouten: [
      "Het telefoonnummer alleen op de contactpagina.",
      "Een pop-up of chatvenster dat over de tekst heen valt.",
      "Alleen 'prijs op aanvraag' zonder enige uitleg.",
    ],
    cases: [],
    caseTekst:
      "We bouwen al herinneringspagina's voor families. Bekijk het voorbeeld met uitvaartgegevens, aanmeldlijst, levensverhaal en condoleances: zo'n pagina kan ook onderdeel worden van uw eigen website. Het gaat om een verzonnen voorbeeld, niet om een echte overledene.",
    extraLink: { href: "/voorbeeld/in-memoriam", label: "Bekijk de voorbeeld-herinneringspagina" },
    faq: [
      { question: "Kunnen nabestaanden online condoleren op mijn website?", answer: "Ja. We kunnen per overledene een pagina maken met uitvaartgegevens, aanmelden en condoleances. U bepaalt of berichten eerst worden goedgekeurd en of de pagina met een wachtwoord is afgeschermd." },
      { question: "Moet ik prijzen voor uitvaarten op mijn website zetten?", answer: "Dat raden we aan. Het hoeft geen vaste prijs te zijn: een paar voorbeelden met wat erbij hoort, geeft families al houvast. U bepaalt zelf hoe ver u gaat." },
      { question: "Hoe word ik als uitvaartondernemer gevonden in mijn regio?", answer: "Met duidelijke pagina's over uw werkgebied, een volledig Google Bedrijfsprofiel en uitleg die vragen van families beantwoordt. Wij bouwen de pagina's en de gestructureerde data; een hoge positie kan niemand garanderen." },
    ],
    verwant: ["administratiekantoor", "kunstenaar", "massagepraktijk"],
  },
  {
    slug: "loodgieter",
    vak: "loodgietersbedrijf",
    label: "Loodgieter",
    title: "Website laten maken voor loodgieters",
    description:
      "Website voor uw loodgietersbedrijf: spoedknop, werkgebied, tarieven en offerte met foto. €0 bouwkosten, hosting vanaf €20 per maand excl. btw.",
    h1: "Website laten maken voor uw loodgietersbedrijf",
    intro:
      "Bij een lekkage belt iemand de eerste loodgieter die betrouwbaar lijkt en meteen bereikbaar is. Uw website moet in een paar seconden laten zien: dit doe ik, hier werk ik, bel nu.",
    kortAntwoord:
      "Een website voor een loodgieter heeft een belknop die altijd in beeld is, een duidelijk werkgebied, een pagina per dienst zoals lekkage, ontstopping en cv, en een offerteformulier waar klanten foto's bij kunnen doen.",
    herkenbaar: [
      { titel: "U betaalt voor leads van platforms", tekst: "Op klusplatforms concurreert u per klus met anderen. Aanvragen via uw eigen site zijn van u alleen." },
      { titel: "Klanten zijn bang voor hoge spoedtarieven", tekst: "Wie voorrijkosten en uurtarief eerlijk noemt, onderscheidt zich meteen." },
      { titel: "Veel heen en weer bellen", tekst: "Met een foto van de kraan, ketel of lekkage weet u vooraf wat u mee moet nemen." },
    ],
    functies: [
      { titel: "Spoedknop", tekst: "Eén tik om te bellen, op elke pagina, met de tijden waarop u bereikbaar bent." },
      { titel: "Offerte met foto's", tekst: "Klanten sturen direct een paar foto's en hun postcode mee." },
      { titel: "Werkgebied", tekst: "Laat zien in welke plaatsen u komt, zodat u geen aanvragen van de andere kant van het land krijgt." },
      { titel: "Pagina per klus", tekst: "Lekkage, ontstopping, badkamer, cv-ketel, dakgoot en riool elk apart vindbaar." },
      { titel: "Tarieven en voorrijkosten", tekst: "Helder vooraf: dat voorkomt discussie achteraf." },
      { titel: "Keurmerken en verzekering", tekst: "CO-certificering, aansluiting bij een branchevereniging en garantie op een vaste plek." },
    ],
    paginas: [
      { naam: "Spoed en lekkage", waarom: "Voor wie nu hulp nodig heeft: kort, met een grote belknop." },
      { naam: "Diensten", waarom: "Elke klus een eigen pagina met voorbeelden." },
      { naam: "Werkgebied", waarom: "De plaatsen waar u echt komt." },
      { naam: "Tarieven", waarom: "Vertrouwen begint bij duidelijkheid over geld." },
      { naam: "Uitgevoerd werk", waarom: "Foto's van badkamers en installaties overtuigen meer dan tekst." },
    ],
    zoektermen: ["loodgieter + uw plaats", "spoed loodgieter", "wc verstopt wie bellen", "cv-ketel vervangen in de buurt"],
    vindbaarheid:
      "Een loodgieter wordt gezocht op klus én plaats. Een aparte pagina voor lekkage, ontstopping en cv levert daarom meer op dan één pagina 'diensten'. We zetten uw werkgebied en openingstijden ook als gestructureerde data in de site.",
    fouten: [
      "Een contactformulier als enige optie bij spoed.",
      "24/7 beloven terwijl u 's nachts niet opneemt.",
      "Twintig plaatsnaampagina's met steeds dezelfde tekst: Google herkent dat.",
    ],
    cases: ["holla", "geluk"],
    caseTekst: "Voor een aannemer en een garage bouwden we sites volgens hetzelfde principe: bellen met één tik, diensten apart uitgelegd en direct een aanvraag doen.",
    faq: [
      { question: "Kan een klant via mijn loodgieterswebsite foto's meesturen?", answer: "Ja. We bouwen een aanvraagformulier waarmee klanten foto's, een omschrijving en hun postcode sturen. U ontvangt alles per mail en weet vooraf beter wat u nodig heeft." },
      { question: "Heb ik een eigen website nodig als ik al op Werkspot sta?", answer: "Een platform kan klussen opleveren, maar daar staat u tussen concurrenten. Een eigen website is van uw bedrijf, laat uw werk zien en levert aanvragen op die alleen naar u gaan. Veel vakmensen gebruiken beide." },
      { question: "Hoe word ik gevonden op 'loodgieter in de buurt'?", answer: "Vooral via een goed ingevuld Google Bedrijfsprofiel, echte reviews en een website met pagina's per dienst en werkgebied. Wij regelen de website en de technische basis; het verzamelen van reviews doet u bij uw klanten." },
    ],
    verwant: ["aannemer", "garagebedrijf", "administratiekantoor"],
  },
  {
    slug: "aannemer",
    vak: "aannemersbedrijf",
    label: "Aannemer",
    title: "Website laten maken voor aannemers",
    description:
      "Website voor uw aannemers- of bouwbedrijf met projecten, diensten en offerteformulier. Bekijk de site van aannemer Holla. €0 bouwkosten bij hosting.",
    h1: "Website laten maken voor uw aannemersbedrijf",
    intro:
      "Een verbouwing is een grote uitgave. Klanten kijken daarom eerst wie u bent en wat u eerder maakte. Laat uw werk dat gesprek openen.",
    kortAntwoord:
      "Een website voor een aannemer draait om projecten: foto's van voor en na, wat er gedaan is en hoe lang het duurde, met daarnaast de diensten, het werkgebied en een offerteformulier.",
    herkenbaar: [
      { titel: "Mond-tot-mond werkt, maar mensen zoeken u daarna op", tekst: "Ook wie uw naam van de buurman krijgt, kijkt eerst online. Vindt hij niets of een site uit 2012, dan slaat de twijfel toe." },
      { titel: "Aanvragen waar u niets mee kunt", tekst: "Een gericht formulier vraagt naar soort klus, plaats, planning en budget. Zo besteedt u tijd aan serieuze aanvragen." },
      { titel: "Goed werk dat niemand ziet", tekst: "Uw mooiste projecten staan in uw telefoon. Daar haalt niemand een opdracht uit." },
    ],
    functies: [
      { titel: "Projecten met voor en na", tekst: "Per project de klus, de aanpak en het resultaat, met uw eigen foto's." },
      { titel: "Offerteformulier", tekst: "Soort werk, plaats, gewenste start, budget en foto's of tekeningen." },
      { titel: "Pagina per specialisme", tekst: "Aanbouw, dakkapel, renovatie, badkamer, onderhoud: elk met voorbeelden." },
      { titel: "Werkwijze", tekst: "Van eerste bezoek tot oplevering, zodat klanten weten wat er gebeurt en wanneer." },
      { titel: "Keurmerk en garantie", tekst: "Aansluiting bij een branchevereniging, verzekering en garantie duidelijk in beeld." },
      { titel: "Belknop op de telefoon", tekst: "Altijd zichtbaar, want veel klanten bellen liever dan dat ze typen." },
    ],
    paginas: [
      { naam: "Projecten", waarom: "Vaak de pagina die de doorslag geeft." },
      { naam: "Diensten", waarom: "Eén pagina per soort verbouwing, met een indicatie van het traject." },
      { naam: "Over het bedrijf", waarom: "Wie staat er straks in mijn huis?" },
      { naam: "Werkwijze", waarom: "Neemt de angst voor uitloop en onduidelijkheid weg." },
      { naam: "Offerte aanvragen", waarom: "Kort formulier met precies de vragen die u nodig heeft." },
    ],
    zoektermen: ["aannemer + uw plaats", "aanbouw laten plaatsen", "dakkapel kosten", "badkamer verbouwen aannemer"],
    vindbaarheid:
      "Klanten zoeken niet alleen 'aannemer', maar vooral op de klus: een aanbouw, dakkapel of renovatie. Projectpagina's met plaats, soort werk en doorlooptijd geven Google en AI-assistenten concrete informatie om naar te verwijzen.",
    fouten: [
      "Foto's zonder uitleg: wat is er gebouwd, waar en waarom zo?",
      "Alles doen en nergens in uitblinken: kies de klussen die u graag heeft.",
      "Stockfoto's van modellen met een schone helm.",
    ],
    cases: ["holla"],
    caseTekst: "Aannemers- en bouwadviesbedrijf Holla uit Ursum bouwt sinds 1995. Hun vernieuwde site toont diensten en projecten, met een offerteformulier en een belknop in het eerste scherm.",
    faq: [
      { question: "Kan ik zelf nieuwe projecten op mijn website zetten?", answer: "Ja, dat kan als we een beheeromgeving meebouwen. U kunt foto's en tekst ook naar ons sturen: bij hosting Pro is elke maand één uur aan kleine wijzigingen inbegrepen." },
      { question: "Ik heb geen goede foto's van mijn werk. Is dat een probleem?", answer: "Nee. Scherpe foto's met uw telefoon, bij daglicht en van steeds dezelfde plek voor en na de klus, zijn prima. We helpen kiezen en bewerken de foto's voor de site." },
      { question: "Heeft Allesis al een website voor een aannemer gemaakt?", answer: "Ja, onder meer voor Aannemers- en bouwadviesbedrijf Holla in Ursum. De site staat live op aannemersbedrijfholla.nl." },
    ],
    verwant: ["loodgieter", "garagebedrijf", "administratiekantoor"],
  },
  {
    slug: "schoonheidssalon",
    vak: "schoonheidssalon",
    label: "Schoonheidssalon",
    title: "Website laten maken voor uw schoonheidssalon",
    description:
      "Website voor uw schoonheidssalon met online boeken, prijslijst, cadeaubonnen en webshop. Bekijk de case van Voque Beauty Boutique. €0 bouwkosten.",
    h1: "Website laten maken voor uw schoonheidssalon",
    intro:
      "Klanten willen weten hoe uw salon voelt, wat een behandeling kost en of er zaterdag nog plek is. Een goede salonwebsite laat dat zien en vult uw agenda terwijl u behandelt.",
    kortAntwoord:
      "Een website voor een schoonheidssalon bevat een behandelmenu met prijzen, online afspraken, eigen foto's van de salon en vaak cadeaubonnen of een kleine webshop voor huidproducten.",
    herkenbaar: [
      { titel: "Losse systemen die niet samenwerken", tekst: "Agenda hier, cadeaubonnen op papier, webshop ergens anders. Samen in één website scheelt dat avondwerk." },
      { titel: "Instagram is niet genoeg", tekst: "Mooi voor sfeer, maar uw prijslijst, adres en vrije tijden zijn er lastig te vinden." },
      { titel: "Klanten die niet komen opdagen", tekst: "Een bevestiging en herinnering per mail, en zelf kunnen verzetten, helpt dat te beperken." },
    ],
    functies: [
      { titel: "Online boeken", tekst: "Behandeling kiezen, vrije tijden zien, bevestiging per mail." },
      { titel: "Behandelmenu met prijzen", tekst: "Overzichtelijk per categorie, makkelijk bij te werken." },
      { titel: "Cadeaubonnen met QR-code", tekst: "Online gekocht, in de salon gescand en (deels) afgeboekt." },
      { titel: "Webshop", tekst: "Verkoop de producten die u in de salon gebruikt, met verzenden of ophalen." },
      { titel: "Huid-check", tekst: "Een korte vragenlijst die naar de passende behandeling leidt." },
      { titel: "Lokale pagina's", tekst: "Gevonden in uw eigen plaats en de plaatsen eromheen." },
    ],
    paginas: [
      { naam: "Behandelingen", waarom: "Wat het is, voor welke huid, hoe lang en wat het kost." },
      { naam: "Prijslijst", waarom: "Alles op één pagina, goed leesbaar op de telefoon." },
      { naam: "Over de salon", waarom: "Uw opleiding, merken en hygiëne." },
      { naam: "Cadeaubon", waarom: "Extra omzet rond feestdagen." },
      { naam: "Afspraak maken", waarom: "Vanaf elke pagina met één tik bereikbaar." },
    ],
    zoektermen: ["schoonheidssalon + uw plaats", "gezichtsbehandeling in de buurt", "wenkbrauwen epileren prijs", "cadeaubon schoonheidssalon"],
    vindbaarheid:
      "Klanten zoeken op behandeling en plaats. Voor Voque maakten we daarom aparte pagina's voor de plaatsen in het werkgebied, elk met eigen informatie, en een bestand waarmee AI-assistenten de salon goed kunnen lezen.",
    fouten: [
      "De prijslijst als foto of pdf: slecht leesbaar op een telefoon en voor Google.",
      "Voor- en nafoto's zonder toestemming van de klant.",
      "Een boekknop die pas onderaan de pagina staat.",
    ],
    cases: ["voque"],
    caseTekst: "Voor Voque Beauty Boutique bouwden we een complete salonwebsite: boeken, cadeaubonnen, webshop, facturen en een spaarprogramma in één systeem.",
    extraLink: { href: "/salon-website", label: "Lees de volledige case van Voque" },
    faq: [
      { question: "Kan mijn huidige boekingssysteem aan de nieuwe website worden gekoppeld?", answer: "In de meeste gevallen wel, met een boekknop of ingebouwd venster. U kunt ook kiezen voor een afsprakenmodule in de website zelf. We bekijken vooraf wat bij uw salon past." },
      { question: "Kan ik zelf prijzen en foto's aanpassen?", answer: "Ja, als we een beheeromgeving meebouwen, zoals bij Voque. Daarin past u teksten, foto's, prijzen en acties zelf aan." },
      { question: "Zit een webshop ook in de gratis website?", answer: "Ja. Bij hosting Zorgeloos en Pro bouwen we elke soort website zonder bouwkosten, ook met webshop, tot maximaal 80 uur werk. Is er meer nodig, dan hoort u dat vooraf. Kosten van een betaalprovider zijn voor u." },
    ],
    verwant: ["kapper", "massagepraktijk", "acupuncturist"],
  },
  {
    slug: "garagebedrijf",
    vak: "garagebedrijf",
    label: "Garagebedrijf",
    title: "Website laten maken voor garagebedrijven",
    description:
      "Website voor uw garage of autobedrijf: APK-afspraak, onderhoud, schade en occasions. Bekijk de site van Garagebedrijf Geluk. €0 bouwkosten bij hosting.",
    h1: "Website laten maken voor uw garagebedrijf",
    intro:
      "De APK verloopt, er brandt een lampje of er zit een deuk in de deur. Mensen zoeken dan een garage dichtbij die ze kunnen vertrouwen. Zorg dat ze die van u vinden.",
    kortAntwoord:
      "Een website voor een garagebedrijf heeft aparte pagina's voor APK, onderhoud, banden, airco en schade, een afspraakformulier met kenteken, en duidelijke informatie over prijzen, merken en vervangend vervoer.",
    herkenbaar: [
      { titel: "Elke dienst op één hoop", tekst: "Wie zoekt op 'airco auto vullen' vindt u niet als dat ergens in een opsomming staat." },
      { titel: "De telefoon gaat terwijl u onder een auto ligt", tekst: "Een afspraakformulier met kenteken en klacht geeft u de informatie op het moment dat het u uitkomt." },
      { titel: "Klanten vrezen een hoge rekening", tekst: "Een vanafprijs voor APK en beurten, en de belofte eerst te bellen bij meerwerk, neemt dat weg." },
    ],
    functies: [
      { titel: "APK-afspraak", tekst: "Kenteken, gewenste dag en telefoonnummer: meer is niet nodig." },
      { titel: "Pagina per dienst", tekst: "APK, beurt, banden, airco, ruitschade, diagnose en schadeherstel." },
      { titel: "Occasions", tekst: "Een overzicht van uw voorraad met foto's, kilometerstand en prijs." },
      { titel: "Merken en erkenningen", tekst: "RDW-erkenning, BOVAG of andere aansluitingen en de merken waar u veel mee werkt." },
      { titel: "Leenauto en service", tekst: "Vertel wat u regelt: halen en brengen, wachten met koffie of een leenauto." },
      { titel: "Openingstijden en route", tekst: "Altijd juist, ook rond feestdagen." },
    ],
    paginas: [
      { naam: "APK", waarom: "De meest gezochte reden om een nieuwe garage te proberen." },
      { naam: "Onderhoud en beurten", waarom: "Wat zit er in een kleine en grote beurt?" },
      { naam: "Schadeherstel", waarom: "Uitleg over verzekering en afhandeling." },
      { naam: "Over de garage", waarom: "Geschiedenis en monteurs: vertrouwen." },
      { naam: "Afspraak maken", waarom: "Online, met kenteken." },
    ],
    zoektermen: ["garage + uw plaats", "APK keuring in de buurt", "airco auto bijvullen", "autoschade herstellen"],
    vindbaarheid:
      "Garagebedrijf Geluk kreeg voor elke dienst een eigen pagina, van aircoservice tot storingsdiagnose. Zo heeft Google, of een AI-assistent, voor elke vraag een pagina die precies daarover gaat.",
    fouten: [
      "Een lange lijst diensten zonder uitleg of prijs.",
      "Verouderde occasions die al maanden verkocht zijn.",
      "Openingstijden die op Google anders staan dan op de site.",
    ],
    cases: ["geluk"],
    caseTekst: "Garagebedrijf Geluk in Zwanenburg is een familiebedrijf sinds 1955. We bouwden een nieuwe site met aparte pagina's voor APK, onderhoud, schade en meer.",
    faq: [
      { question: "Kan ik occasions op mijn website zetten?", answer: "Ja. We bouwen een overzicht met foto's, prijs, bouwjaar en kilometerstand. Wilt u een automatische koppeling met een voorraadsysteem, laat dan weten welk systeem u gebruikt; dan controleren wij of dat kan." },
      { question: "Kunnen klanten online een APK-afspraak maken?", answer: "Ja, met een formulier voor kenteken en gewenste dag dat u zelf bevestigt, of met een agenda waarin klanten direct een vrij moment kiezen." },
      { question: "Heeft Allesis al een garagewebsite gemaakt?", answer: "Ja, voor Garagebedrijf Geluk in Zwanenburg. De site staat live op garagegeluk.nl." },
    ],
    verwant: ["loodgieter", "aannemer", "administratiekantoor"],
  },
  {
    slug: "administratiekantoor",
    vak: "administratiekantoor",
    label: "Administratiekantoor",
    title: "Website laten maken voor administratiekantoren",
    description:
      "Website voor uw administratie- of boekhoudkantoor: diensten, tarieven en een gezicht bij de cijfers. Bekijk QualiPhied in Alkmaar. €0 bouwkosten.",
    h1: "Website laten maken voor uw administratiekantoor",
    intro:
      "Ondernemers vertrouwen u hun cijfers toe. Voor ze bellen, willen ze weten wie u bent, wat u voor hen regelt en wat het ongeveer kost.",
    kortAntwoord:
      "Een website voor een administratiekantoor laat zien welke aangiften en diensten u verzorgt, voor wie u werkt, wie het contactpersoon is en wat een ondernemer ongeveer kwijt is.",
    herkenbaar: [
      { titel: "Alle kantoren lijken op elkaar", tekst: "'Wij ontzorgen ondernemers' staat op bijna elke site. Vertel liever voor welk soort klant u het beste werkt." },
      { titel: "Vragen over de prijs", tekst: "Een vanafprijs of voorbeeldpakket voor een zzp'er filtert aanvragen en bespaart telefoontjes." },
      { titel: "Drukte rond deadlines", tekst: "Een pagina met wat u wanneer nodig heeft, zorgt dat klanten stukken op tijd aanleveren." },
    ],
    functies: [
      { titel: "Diensten per doelgroep", tekst: "Zzp, bv, stichting of particulier: iedereen ziet direct wat voor hem geldt." },
      { titel: "Een gezicht bij het kantoor", tekst: "Foto, achtergrond en direct telefoonnummer van de contactpersoon." },
      { titel: "Tarieven of pakketten", tekst: "Een indicatie per maand of per aangifte." },
      { titel: "Kennismaking plannen", tekst: "Een kort formulier of een afspraak direct in uw agenda." },
      { titel: "Checklist aanleveren", tekst: "Welke stukken heeft u nodig voor btw, jaarrekening of aangifte?" },
      { titel: "Veilige verbinding", tekst: "Versleuteld formulier, en voor stukken een link naar het klantportaal dat u al gebruikt." },
    ],
    paginas: [
      { naam: "Diensten", waarom: "Boekhouding, btw, loon, jaarrekening, inkomsten- en vennootschapsbelasting." },
      { naam: "Voor wie", waarom: "Branches en bedrijfsvormen waar u ervaring mee heeft." },
      { naam: "Tarieven", waarom: "Geeft houvast en scheelt vrijblijvende aanvragen." },
      { naam: "Over het kantoor", waarom: "Opleiding, ervaring en aansluitingen." },
      { naam: "Veelgestelde vragen", waarom: "Overstappen, bewaartermijnen en deadlines." },
    ],
    zoektermen: ["administratiekantoor + uw plaats", "boekhouder voor zzp", "kosten boekhouder per maand", "hulp bij btw-aangifte"],
    vindbaarheid:
      "Ondernemers stellen vragen als 'wat kost een boekhouder voor een zzp'er'. Wie daar op zijn eigen site een eerlijk antwoord op geeft, maakt kans om in Google en in AI-antwoorden genoemd te worden.",
    fouten: [
      "Alleen vaktaal en afkortingen.",
      "Geen enkele naam of foto op de site.",
      "Klanten vragen om gevoelige stukken per gewone e-mail te sturen.",
    ],
    cases: ["qualiphied"],
    caseTekst: "QualiPhied in Alkmaar verzorgt administratie, belastingaangiften en financieel advies. De one-pager zet alle diensten op een rij, met direct contact met de eigenaar.",
    faq: [
      { question: "Is een one-pager genoeg voor een administratiekantoor?", answer: "Voor een klein kantoor met vaste diensten vaak wel, zoals bij QualiPhied. Wilt u gevonden worden op losse onderwerpen, zoals btw-aangifte of loonadministratie, dan zijn aparte pagina's beter." },
      { question: "Kunnen klanten stukken uploaden via de website?", answer: "Voor financiële stukken raden we een beveiligd klantportaal aan. Gebruikt u dat al via uw boekhoudpakket, dan plaatsen we een duidelijke link. Een eigen portaal kan ook; dat bespreken we vooraf." },
      { question: "Kan de website in meer talen?", answer: "Ja. Werkt u veel met internationale ondernemers, dan bouwen we de site bijvoorbeeld ook in het Engels." },
    ],
    verwant: ["aannemer", "loodgieter", "kunstenaar"],
  },
  {
    slug: "kapper",
    vak: "kapsalon",
    label: "Kapper",
    title: "Website laten maken voor kappers en barbershops",
    description:
      "Website voor uw kapsalon of barbershop: prijslijst, team, online afspraken en foto's van uw werk. €0 bouwkosten bij hosting vanaf €20 per maand.",
    h1: "Website laten maken voor uw kapsalon",
    intro:
      "Nieuwe klanten kijken naar drie dingen: de foto's, de prijzen en of er plek is. Staat dat binnen tien seconden op hun telefoon, dan zit er straks iemand in de stoel.",
    kortAntwoord:
      "Een website voor een kapper bevat een prijslijst, foto's van eigen werk, het team, openingstijden en een knop om online een afspraak te maken of te zien dat inloop mogelijk is.",
    herkenbaar: [
      { titel: "U betaalt commissie aan een boekingsplatform", tekst: "Handig voor nieuwe klanten, maar vaste klanten kunnen net zo goed rechtstreeks via uw eigen site boeken." },
      { titel: "De prijslijst op Google klopt niet", tekst: "Oude foto's van uw prijsbord zorgen voor discussie aan de kassa. Op uw eigen site bepaalt u wat er staat." },
      { titel: "Klanten volgen hun kapper", tekst: "Met een teampagina kiest een klant de juiste kapper en ziet hij wie op welke dag werkt." },
    ],
    functies: [
      { titel: "Online afspraak", tekst: "Een boekingsmodule of een knop naar het systeem waar u al mee werkt." },
      { titel: "Prijslijst", tekst: "Dames, heren, kinderen, kleuren en baard, goed leesbaar op de telefoon." },
      { titel: "Galerij", tekst: "Knipbeurten en kleuringen die u zelf heeft gedaan, met toestemming van de klant." },
      { titel: "Team", tekst: "Wie werkt er, wat is zijn specialiteit en op welke dagen?" },
      { titel: "Inloop of afspraak", tekst: "Duidelijk per dag, zodat niemand voor niets komt." },
      { titel: "Vacatures", tekst: "Een pagina voor stagiairs en kappers: personeel vinden begint ook online." },
    ],
    paginas: [
      { naam: "Home", waarom: "Foto van uw eigen zaak, adres en afspraakknop." },
      { naam: "Prijzen", waarom: "Vaak het eerste waar klanten naar zoeken." },
      { naam: "Ons werk", waarom: "Laat stijl en vakmanschap zien." },
      { naam: "Team", waarom: "Persoonlijk en handig bij het boeken." },
      { naam: "Contact", waarom: "Openingstijden, route, parkeren en fiets." },
    ],
    zoektermen: ["kapper + uw plaats", "barbershop in de buurt", "balayage kapper prijs", "kapper open op maandag"],
    vindbaarheid:
      "Bij 'kapper in de buurt' telt vooral uw Google Bedrijfsprofiel. Uw website ondersteunt dat met dezelfde openingstijden, een duidelijke prijslijst en pagina's voor specialismen zoals balayage, krullen of baard.",
    fouten: [
      "Modelfoto's van internet in plaats van eigen werk.",
      "Prijzen in een pdf die je op de telefoon moet inzoomen.",
      "Een website die automatisch muziek afspeelt.",
    ],
    cases: ["voque"],
    caseTekst: "Voor beautysalon Voque bouwden we online boeken, cadeaubonnen en een webshop in één site. Diezelfde onderdelen zijn ook voor een kapsalon goed te gebruiken.",
    faq: [
      { question: "Kan ik mijn bestaande boekingssysteem blijven gebruiken?", answer: "Ja. We plaatsen een duidelijke boekknop die naar uw huidige systeem gaat, of bouwen het venster in als uw systeem dat ondersteunt. U hoeft uw agenda dus niet over te zetten." },
      { question: "Wat kost een website voor een kapper bij Allesis?", answer: "De bouw kost €0 bij hosting Zorgeloos (€20 per maand excl. btw) of Pro (€35 per maand excl. btw), met een minimale looptijd van 12 maanden. Daarin zitten SSL, dagelijkse back-ups, beveiliging en een persoonlijke helpdesk." },
      { question: "Is een website nog nodig als ik veel volgers op Instagram heb?", answer: "Instagram is sterk voor beeld, maar mensen die nu een kapper zoeken, doen dat vooral in Google en Maps. Een eigen site laat prijzen, openingstijden en vrije tijden zien. We kunnen naar uw Instagram linken." },
    ],
    verwant: ["schoonheidssalon", "massagepraktijk", "garagebedrijf"],
  },
  {
    slug: "kunstenaar",
    vak: "atelier",
    label: "Kunstenaar",
    title: "Website laten maken voor kunstenaars",
    description:
      "Website voor kunstenaars met portfolio, exposities en webshop voor originelen en prints. Bekijk Studio Nature of Things. €0 bouwkosten bij hosting.",
    h1: "Website laten maken voor kunstenaars",
    intro:
      "Uw werk verdient meer dan een raster van vierkantjes op sociale media. Een eigen site toont het groot, vertelt het verhaal erachter en laat bezoekers direct kopen of contact opnemen.",
    kortAntwoord:
      "Een website voor een kunstenaar toont werk in groot formaat met titel, techniek, afmeting en prijs of beschikbaarheid, plus een biografie, exposities en eventueel een webshop voor originelen en prints.",
    herkenbaar: [
      { titel: "Geïnteresseerden durven niet naar de prijs te vragen", tekst: "Zet een prijs, een prijsklasse of 'verkocht' bij elk werk. Dat haalt een grote drempel weg." },
      { titel: "Uw werk verdwijnt in de tijdlijn", tekst: "Een bericht is na een dag weg. Op uw eigen site blijft een serie jaren vindbaar." },
      { titel: "Galeries en pers zoeken informatie", tekst: "Met een cv, statement en goede beelden op één plek maakt u het ze makkelijk." },
    ],
    functies: [
      { titel: "Portfolio per serie", tekst: "Groot beeld, rustige pagina's en alle gegevens van het werk erbij." },
      { titel: "Webshop", tekst: "Originelen en genummerde prints verkopen, met verzenden of ophalen." },
      { titel: "Exposities", tekst: "Wat loopt er nu, wat komt eraan en waar hing uw werk eerder?" },
      { titel: "Meertalig", tekst: "Nederlands en Engels, voor kopers en galeries in het buitenland." },
      { titel: "Zelf beheren", tekst: "Nieuw werk toevoegen of op 'verkocht' zetten zonder technische kennis." },
      { titel: "Beeldbescherming", tekst: "Naamsvermelding en verkleinde bestanden, zodat uw originelen niet zomaar te downloaden zijn." },
    ],
    paginas: [
      { naam: "Werk", waarom: "Per serie of techniek, met een eigen pagina per kunstwerk." },
      { naam: "Over de kunstenaar", waarom: "Uw verhaal en werkwijze in eigen woorden." },
      { naam: "Exposities", waarom: "Laat zien dat uw werk te bekijken is." },
      { naam: "Shop", waarom: "Voor wie direct wil kopen." },
      { naam: "Contact en opdrachten", waarom: "Leg uit hoe een opdracht in zijn werk gaat." },
    ],
    zoektermen: ["kunst kopen van de maker", "botanische kunst kopen", "kunstenaar + uw plaats", "portret in opdracht"],
    vindbaarheid:
      "Google en AI-assistenten kunnen een schilderij pas goed plaatsen met tekst erbij. Daarom krijgt elk werk een titel, techniek, formaat, jaar en een beschrijving van het beeld. Zo wordt u ook gevonden door mensen die uw naam nog niet kennen.",
    fouten: [
      "Beelden zonder titel, formaat of techniek.",
      "Een introfilm die je eerst moet wegklikken.",
      "Verkocht werk verwijderen: laat het juist staan als bewijs van belangstelling.",
    ],
    cases: ["natureofthings"],
    caseTekst: "Studio Nature of Things maakt in Amsterdam kunst met gedroogde bloemen en planten. We bouwden een tweetalige site met portfolio, exposities, journal en webshop.",
    faq: [
      { question: "Kan ik kunst verkopen via mijn website?", answer: "Ja. We bouwen een webshop voor originelen en prints. Voor online betalen heeft u een eigen account bij een betaalprovider nodig. Liever persoonlijk contact? Dan plaatsen we bij elk werk een knop om interesse te tonen." },
      { question: "Moet ik prijzen bij mijn werk zetten?", answer: "Dat is uw keuze. Een prijs of prijsklasse maakt de stap naar contact kleiner. Werkt u met een galerie, stem het dan eerst met hen af." },
      { question: "Kan ik zelf nieuw werk toevoegen?", answer: "Ja, als we een beheeromgeving meebouwen. U uploadt een foto, vult titel, techniek en formaat in en het werk staat online." },
    ],
    verwant: ["schoonheidssalon", "administratiekantoor", "uitvaartondernemer"],
  },
];

export const VAK_PAGINAS: VakPagina[] = [...DIENST_PAGINAS, ...WINKEL_PAGINAS];

export const VAK_SLUGS = VAK_PAGINAS.map((v) => v.slug);
export const vindVak = (slug: string) => VAK_PAGINAS.find((v) => v.slug === slug);

/** Vragen die voor elk vak gelden; prijzen en voorwaarden moeten gelijk blijven aan lib/gratis-website.ts. */
export function algemeneFaq(v: VakPagina): FaqItem[] {
  const prijsAlGenoemd = v.faq.some((f) => f.question.startsWith("Wat kost"));
  return [
    ...(prijsAlGenoemd
      ? []
      : [{
          question: `Wat kost een website voor een ${v.vak}?`,
          answer: `Bij Allesis kost de bouw €0 als u hosting Zorgeloos (€20 per maand excl. btw) of Pro (€35 per maand excl. btw) afneemt, met een minimale looptijd van 12 maanden. We bouwen tot maximaal 80 uur; is er meer werk nodig, dan hoort u dat vooraf en beslist u zelf.`,
        }]),
    {
      question: "Wat gebeurt er met mijn website als ik de hosting opzeg?",
      answer:
        "De website is gekoppeld aan de hosting: zegt u op, dan wordt hij inactief en vervalt hij. In de eerste 24 maanden kan de website niet naar een andere partij worden verhuisd, in verband met onze bouwkosten. Uw domeinnaam blijft altijd van u.",
    },
  ];
}
