import type { FaqItem } from "@/lib/json-ld";
import { FOTOS, type Foto } from "@/lib/fotos";
import { EXTRA_THEMAS } from "@/lib/particulier-extra";

/**
 * Thema-sites voor particulieren: gratis ingericht, €5,99 per maand incl. btw, per jaar vooruit betaald.
 * Eén bron voor de overzichtspagina, themapagina's, sitemap, llms.txt en de popup.
 */

export const PARTICULIER_BESTEL = (thema: string) =>
  `/hosting?pakket=particulier&termijn=jaar&thema=${encodeURIComponent(thema)}#hosting-bestellen`;

export const PARTICULIER_KLEINE_LETTERTJES = [
  "Gratis ingericht op basis van het gekozen thema. Extra maatwerk in overleg.",
  "Actie: €5,99 per maand incl. btw voor website en hosting bij Vercel, in één keer te betalen: €71,88 voor 12 maanden. Per maand betalen kan niet. De actieprijs geldt 12 maanden (minimaal en maximaal 1 jaar); daarna geldt een andere prijs. Na het eerste jaar jaarlijks opzegbaar. E-mail is niet inbegrepen.",
  "Uw site staat op een Vercel-adres (uwnaam.vercel.app). Een domeinnaam is niet inbegrepen. Domeinnaam koppelen kan in overleg: alleen als u bruikbare inloggegevens aanlevert en het soepel gaat. Is het lastig, dan doen wij het niet, of tegen €65 ex btw (€78,65 incl. btw) per uur.",
  "Eén update per maand inbegrepen: u stuurt foto's en tekst per mail of WhatsApp, wij plaatsen ze.",
  "Stopt het abonnement, dan gaat de site offline. Op verzoek ontvangt u een kopie van uw teksten en foto's.",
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
  /** Eigen filmpje en foto's in de header, in plaats van een achtergrondfoto. */
  media?: { video: string; poster: string; videoTekst: string; fotos: { src: string; alt: string }[] };
};

const BASIS_THEMAS: Thema[] = [
  {
    slug: "cake-bakken-website",
    naam: "Cake bakken",
    kort: "Recepten, bakfilmpjes en foto's op uw eigen site",
    emoji: "🍰",
    metaTitel: "Eigen website over cake bakken: recepten, filmpjes en foto's",
    omschrijving:
      "Een eigen website voor wie graag cake bakt: recepten, bakfilmpjes, foto's en reacties van proevers. Gratis gemaakt, €5,99 per maand incl. btw, per jaar vooruit.",
    intro:
      "Bakt u graag? Zet uw recepten, filmpjes en mooiste baksels bij elkaar op een eigen website. Familie en vrienden kijken mee, bakken het na en laten weten hoe het smaakte.",
    foto: { id: "", fotograaf: "", profiel: "", pagina: "", alt: "Twee versgebakken cakes met chocoladedruppels", src: "/cake/twee-cakes.webp" },
    media: {
      video: "/cake/cake-bakken.mp4",
      poster: "/cake/cake-bakken-poster.webp",
      videoTekst: "Filmpje: de ingrediënten voor de cake staan klaar, met geprakte banaan en gesmolten boter",
      fotos: [
        { src: "/cake/twee-cakes.webp", alt: "Twee versgebakken cakes met chocoladedruppels" },
        { src: "/cake/cakes-op-plank.webp", alt: "Twee cakes in aluminium bakjes op een houten plank" },
        { src: "/cake/cake-chocoladedruppels.webp", alt: "Goudbruine cake met veel chocoladedruppels in een bakblik" },
        { src: "/cake/cake-uit-de-oven.webp", alt: "Cake in een bakblik, net uit de oven" },
        { src: "/cake/cake-van-binnen.webp", alt: "Luchtige binnenkant van een aangesneden cake" },
      ],
    },
    markt: [
      "Recepten staan op losse briefjes, in appjes en in schriftjes en raken kwijt.",
      "Receptensites staan vaak vol advertenties.",
      "Op sociale media zijn oude filmpjes en foto's lastig terug te vinden.",
    ],
    anders: [
      "Een eigen adres voor uw recepten, zonder advertenties.",
      "Uw eigen foto's en filmpjes, groot in beeld.",
      "Openbaar voor iedereen, of met een wachtwoord alleen voor familie en vrienden.",
    ],
    onderdelen: [
      { titel: "Recepten", tekst: "Ingrediënten en stappen, overzichtelijk op de telefoon naast de mixer." },
      { titel: "Bakfilmpjes", tekst: "Laat zien hoe het beslag eruit hoort te zien." },
      { titel: "Fotogalerij", tekst: "Van het beslag tot de eerste plak." },
      { titel: "Reacties van proevers", tekst: "Wie nabakt of meeproeft, laat een bericht achter." },
      { titel: "Tips en variaties", tekst: "Banaan, chocolade of citroen: wat werkt en wat niet." },
      { titel: "Familierecepten", tekst: "Het recept van oma, met het verhaal erbij." },
    ],
    voorbeeld: "/voorbeeld/cake-bakken",
    faq: [
      { question: "Kan ik zelf filmpjes en foto's aanleveren?", answer: "Ja. U stuurt ze per mail of WhatsApp en wij plaatsen ze. Eén update per maand is inbegrepen." },
      { question: "Kan ik via de site cake verkopen?", answer: "Deze themasite is bedoeld om recepten en baksels te delen. Wilt u verkopen, neem dan eerst contact met ons op; daarvoor gelden ook regels voor voedselverkoop." },
    ],
  },
  {
    slug: "huis-te-koop-website",
    naam: "Huis te koop-website",
    kort: "Eigen site voor uw woning, naast Funda",
    emoji: "🏡",
    metaTitel: "Eigen website voor uw huis te koop, naast Funda",
    omschrijving:
      "Een eigen website voor uw woning, met eigen webadres, foto's, plattegrond, buurtinformatie en een bezichtigingsformulier. Gratis gemaakt, €5,99 per maand incl. btw, per jaar vooruit.",
    intro:
      "Op Funda staat uw huis tussen duizenden andere, in hetzelfde vaste format. Met een eigen website vertelt u het hele verhaal van uw woning, onder een eigen, makkelijk te onthouden adres. Ideaal voor op het te-koopbord, in een advertentie of naast de Funda-link van uw makelaar.",
    foto: FOTOS.huis,
    markt: [
      "Funda is alleen toegankelijk via een makelaar; zelfverkopers vallen erbuiten of betalen een doe-het-zelfmakelaar.",
      "Advertenties op Funda, Jaap of Marktplaats hebben allemaal hetzelfde vaste format, zonder ruimte voor het verhaal van de woning.",
      "Losse woningpresentaties van fotografen zijn vaak duur en verdwijnen na de verkoop.",
    ],
    anders: [
      "Een eigen webadres (heeft u al een domeinnaam, dan koppelen wij die) en een QR-code voor op het bord.",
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
      "Een eigen website voor uw kind: vanaf de geboorte elke week, daarna elke maand en elk jaar een update, tot 21 jaar. Afgeschermd voor familie. Gratis gemaakt, €5,99 per maand incl. btw, per jaar vooruit.",
    intro:
      "Babyapps houden mijlpalen bij, maar ze zijn niet makkelijk te delen en verdwijnen als de app stopt. Wij maken een eigen website voor uw kind die meegroeit: het eerste jaar per week, daarna per maand, en vanaf 2 jaar per jaar. Tot 21 jaar. En op hun 18e of 21e geeft u de site cadeau.",
    foto: FOTOS.baby,
    markt: [
      "Babyapps houden mijlpalen bij tot een jaar of zes, maar delen met opa en oma is vaak lastig of kan niet.",
      "Foto's in een groepsapp of op sociale media raken kwijt en zijn openbaarder dan u wilt.",
      "Een papieren babyboek houdt na het eerste jaar meestal op.",
    ],
    anders: [
      "Een tijdlijn van 0 tot 21 jaar: per week, per maand, per jaar.",
      "Standaard afgeschermd met een wachtwoord en niet vindbaar in Google: alleen familie en vrienden kijken mee.",
      "Overdraagbaar: op de 18e of 21e verjaardag krijgt uw kind de site.",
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
      "Een eigen herinneringswebsite na een overlijden: uitvaartgegevens, aanmelden voor de uitvaart, levensverhaal, condoleances en een herinneringskalender. Gratis gemaakt, €5,99 per maand incl. btw, per jaar vooruit.",
    intro:
      "Na een overlijden moet er veel tegelijk geregeld en gedeeld worden. Met een eigen in memoriam-website staat alles op één plek: de gegevens van de uitvaart, wie er komt, het levensverhaal, foto's en de berichten van iedereen die wil meeleven. En daarna blijft het een plek om te herdenken, met een kalender voor de dagen die ertoe doen.",
    foto: FOTOS.kaars,
    markt: [
      "Gratis condoleancepagina's verdwijnen vaak na drie maanden, tenzij u bijbetaalt.",
      "Platforms tonen herdenkingen tussen advertenties en andere overlijdensberichten.",
      "Uitvaartinformatie, aanmeldingen en herinneringen staan verspreid over mail, appgroepen en papieren kaarten.",
    ],
    anders: [
      "Een eigen, rustige plek zonder advertenties, onder een eigen webadres.",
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
      { question: "Blijft de site daarna bestaan?", answer: "Zolang uw abonnement loopt, blijft de site online. Na de eerste 12 maanden betaalt u maandelijks en kunt u maandelijks opzeggen." },
    ],
  },
  {
    slug: "huisdier-in-memoriam",
    naam: "In memoriam voor uw huisdier",
    kort: "Herinneringsplek voor hond, kat, paard en meer",
    emoji: "🐾",
    metaTitel: "In memoriam-website voor uw huisdier: hond, kat, paard, konijn en meer",
    omschrijving:
      "Een herinneringswebsite voor uw overleden huisdier: foto's, levensverhaal, herinneringskalender en berichten van vrienden. Voor hond, kat, paard, konijn, hamster, varken, goudvis en elk ander dier. €5,99 per maand, per jaar vooruit.",
    intro:
      "Een huisdier is familie. Toch zijn er in Nederland nauwelijks mooie plekken om een dier te herdenken; het aanbod is vooral Engelstalig of beperkt tot een kaarsje op een forum. Wij maken een eigen herinneringssite voor uw dier, met het verhaal, de foto's en de dagen die u niet wilt vergeten.",
    foto: FOTOS.hond,
    markt: [
      "Online gedenkplekken voor dieren zijn vooral Engelstalig en internationaal.",
      "Nederlandse opties beperken zich vaak tot een kaarsje op een forum of een post op sociale media.",
      "Fysieke herinneringen (fotocollage, urn) zijn er volop, een eigen digitale plek nauwelijks.",
    ],
    anders: [
      "Een eigen Nederlandstalige site per dier, te koppelen aan uw bestaande domeinnaam als u die heeft.",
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
      "Een eigen pagina voor uw loterijpot met collega's, buren of vrienden: wie doet mee, wie heeft betaald, welke loten, hoe vaak gespeeld en wat er gewonnen is. Transparant en eerlijk gedeeld. €5,99 per maand, per jaar vooruit.",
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
  {
    slug: "bruiloft-website",
    naam: "Bruiloft-website",
    kort: "Uitnodiging, aanmelden en foto's op één plek",
    emoji: "💍",
    metaTitel: "Eigen bruiloft-website met aanmelden, programma en foto's",
    omschrijving:
      "Een eigen website voor uw bruiloft: programma, route, aanmelden met dieetwensen, cadeautip en na afloop de foto's. Gratis gemaakt, €5,99 per maand incl. btw, per jaar vooruit.",
    intro:
      "Wie komt er, wie eet vegetarisch en waar is het feest ook alweer? Zet alles op één website met jullie eigen namen. Gasten melden zich daar aan en na de grote dag vinden ze er de foto's.",
    foto: FOTOS.bruiloft,
    markt: [
      "Aanmeldingen komen binnen via kaartjes, appjes en familie, en raken door elkaar.",
      "Gasten blijven vragen naar adres, tijd en dresscode.",
      "Foto's verdwijnen in een groepsapp.",
    ],
    anders: [
      "Een adres met jullie eigen namen, om op de uitnodiging te zetten.",
      "Aanmelden met aantal personen en dieetwensen, in één overzicht.",
      "Na de bruiloft wordt dezelfde site jullie fotoalbum.",
    ],
    onderdelen: [
      { titel: "Programma", tekst: "Ceremonie, diner en feest, met tijden en wie waarbij welkom is." },
      { titel: "Aanmelden", tekst: "Komen ze, met hoeveel, en wat eten ze niet?" },
      { titel: "Route en slapen", tekst: "Kaart, parkeren en tips voor een hotel." },
      { titel: "Aftellen", tekst: "Nog zoveel dagen tot het jawoord." },
      { titel: "Cadeautip", tekst: "Jullie wens, in jullie eigen woorden." },
      { titel: "Foto's na afloop", tekst: "Achter een wachtwoord, alleen voor de gasten." },
    ],
    voorbeeld: "/voorbeeld/bruiloft",
    faq: [
      { question: "Kunnen gasten zich via de bruiloft-website aanmelden?", answer: "Ja. Gasten geven door of ze komen, met hoeveel personen en wat ze niet eten. Jullie krijgen een overzicht." },
      { question: "Kan de site alleen voor gasten zichtbaar zijn?", answer: "Ja. We kunnen de site afschermen met een wachtwoord en vragen zoekmachines om hem niet op te nemen." },
    ],
  },
  {
    slug: "verjaardag-jubileum-website",
    naam: "Verjaardag of jubileum",
    kort: "Abraham, Sarah of vijftig jaar getrouwd",
    emoji: "🎉",
    metaTitel: "Website voor een verjaardag of jubileum: uitnodiging, verhalen en foto's",
    omschrijving:
      "Een feestwebsite voor een verjaardag of jubileum: uitnodiging, aanmelden, oude foto's en verhalen van familie en vrienden. Gratis gemaakt, €5,99 per maand incl. btw, per jaar vooruit.",
    intro:
      "Een rond getal verdient meer dan een taart. Wij maken een website met de uitnodiging, de mooiste foto's van vroeger en de verhalen van iedereen die erbij was.",
    foto: FOTOS.feest,
    markt: [
      "Een uitnodiging per app is snel weggezakt tussen andere berichten.",
      "Mooie verhalen worden één keer verteld op het feest en daarna vergeten.",
      "Een gedrukt fotoboek kan niemand meer aanvullen.",
    ],
    anders: [
      "Familie en vrienden sturen vooraf hun foto en verhaal in.",
      "Geheim te houden met een wachtwoord tot de grote dag.",
      "Een blijvend cadeau met een eigen webadres.",
    ],
    onderdelen: [
      { titel: "Uitnodiging", tekst: "Datum, plaats, tijd en wat gasten moeten weten." },
      { titel: "Aanmelden", tekst: "Zo weet u hoeveel stoelen en hapjes er nodig zijn." },
      { titel: "Toen en nu", tekst: "Een tijdlijn met foto's van vroeger tot vandaag." },
      { titel: "Verhalenmuur", tekst: "Berichten van iedereen die iets wil vertellen." },
      { titel: "Verrassing", tekst: "Achter een wachtwoord tot u het verklapt." },
      { titel: "Foto's van het feest", tekst: "Na afloop op dezelfde plek terug te zien." },
    ],
    voorbeeld: "#proef",
    faq: [
      { question: "Kan het een verrassing blijven?", answer: "Ja. We zetten de site achter een wachtwoord. Alleen wie u het geeft, kan meekijken." },
      { question: "Kunnen anderen verhalen en foto's insturen?", answer: "Ja. Berichten verschijnen pas als u of wij ze hebben goedgekeurd." },
    ],
  },
  {
    slug: "reisblog-website",
    naam: "Reisblog",
    kort: "Uw route, foto's en verhalen voor thuis",
    emoji: "🧭",
    metaTitel: "Eigen reisblog zonder advertenties: route, foto's en verhalen",
    omschrijving:
      "Een eigen reisblog met kaart, foto's en verhalen, zonder advertenties en onder uw eigen naam. Gratis gemaakt, €5,99 per maand incl. btw, per jaar vooruit.",
    intro:
      "Thuis willen ze weten waar u bent en wat u meemaakt. Op uw eigen reisblog volgen familie en vrienden de route, zonder advertenties en zonder account.",
    foto: FOTOS.reis,
    markt: [
      "Gratis blogplatforms tonen vaak advertenties tussen uw verhalen.",
      "Op sociale media zijn oude berichten lastig terug te vinden.",
      "Niet iedereen thuis heeft een account op dezelfde app.",
    ],
    anders: [
      "Een eigen adres dat ook oma kan onthouden.",
      "De route op een kaart, met bij elke plek een verhaal.",
      "Af te schermen met een wachtwoord, zodat niet iedereen weet dat u weg bent.",
    ],
    onderdelen: [
      { titel: "Kaart met route", tekst: "Waar u bent geweest en waar u naartoe gaat." },
      { titel: "Verhalen", tekst: "Op volgorde, met grote foto's." },
      { titel: "Reacties", tekst: "Thuis reageert, u keurt goed." },
      { titel: "Praktische tips", tekst: "Slapen, eten en vervoer voor wie na u gaat." },
      { titel: "Wachtwoord", tekst: "Alleen voor familie en vrienden, als u dat wilt." },
      { titel: "Na thuiskomst", tekst: "Eén mooi album van de hele reis." },
    ],
    voorbeeld: "#proef",
    faq: [
      { question: "Hoe vaak kan ik een verhaal plaatsen?", answer: "Eén update per maand is inbegrepen: u stuurt tekst en foto's en wij plaatsen ze. In één update mogen meerdere verhalen zitten. Wilt u vaker plaatsen, dan spreken we dat vooraf af." },
      { question: "Is het veilig om te laten zien dat ik op reis ben?", answer: "We raden aan de site af te schermen met een wachtwoord of verhalen later te plaatsen, zodat vreemden niet weten dat uw huis leeg staat." },
    ],
  },
];

export const THEMAS: Thema[] = [...BASIS_THEMAS, ...EXTRA_THEMAS];

export const THEMA_GROEPEN: { titel: string; slugs: string[] }[] = [
  { titel: "Mooie momenten", slugs: ["geboortesite-kind-0-tot-21", "bruiloft-website", "verjaardag-jubileum-website", "pensioen-afscheid-website", "reunie-website", "carnaval-website", "huis-te-koop-website", "verbouwdagboek-website"] },
  { titel: "Hobby en creatief", slugs: ["cake-bakken-website", "hobby-website", "kunst-website", "koor-band-website", "volkstuin-website", "gameclub-website", "loterijpot-pagina", "fanclub-website"] },
  { titel: "Voor kinderen", slugs: ["kinderfeestje-website", "kindertekeningen-website", "kinderverzameling-website", "groep-8-afscheid-website"] },
  { titel: "Sport en buiten", slugs: ["voetbalteam-website", "tennis-padel-website", "wandelclub-website", "hardloop-website", "vis-website", "tourtocht-website"] },
  { titel: "Onderweg", slugs: ["reisblog-website", "auto-website", "motor-website", "brommer-website", "boot-website", "caravanclub-website", "camperclub-website", "puzzelrit-website"] },
  { titel: "Herinneren en steunen", slugs: ["in-memoriam-website", "huisdier-in-memoriam", "ziekte-blog-website", "inzamelingsactie-website"] },
];
/** Hier geen feestelijke sterretjes. */
export const RUSTIGE_THEMAS = ["in-memoriam-website", "huisdier-in-memoriam", "ziekte-blog-website"];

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
  "Familiestamboom",
  "Buurt- of straatfeest",
  "Uw eigen idee",
];

export function vindThema(slug: string) {
  return THEMAS.find((t) => t.slug === slug);
}
