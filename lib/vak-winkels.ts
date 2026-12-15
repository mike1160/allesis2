import type { VakPagina } from "@/lib/vak-paginas";

/**
 * Landingspagina's voor winkels en detailhandel, zelfde opzet als lib/vak-paginas.ts.
 * Geen verzonnen cijfers, reviews of klanten gebruiken.
 */
export const WINKEL_PAGINAS: VakPagina[] = [
  {
    slug: "winkel",
    vak: "winkel",
    label: "Winkel & detailhandel",
    title: "Website laten maken voor uw winkel",
    description:
      "Website of webshop voor uw winkel: assortiment, openingstijden, afhalen en online betalen. €0 bouwkosten bij hosting vanaf €20 per maand excl. btw.",
    h1: "Website laten maken voor uw winkel",
    intro:
      "Klanten kijken eerst op hun telefoon en stappen dan pas naar binnen. Bent u open? Heeft u het? Kan ik parkeren? Uw website geeft antwoord, met of zonder webshop erbij.",
    kortAntwoord:
      "Een website voor een winkel toont openingstijden, adres, assortiment en merken, en laat klanten producten reserveren, bestellen of afhalen. Een volledige webshop kan, maar is niet voor elke winkel nodig.",
    herkenbaar: [
      { titel: "Openingstijden kloppen nergens", tekst: "Op Google staat iets anders dan op de deur, en met feestdagen weet niemand het meer. Dat kost u bezoekers die voor niets komen, en niet terugkomen." },
      { titel: "Een webshop lijkt te veel werk", tekst: "Honderden producten invoeren hoeft niet. Beginnen met uw twintig beste artikelen of alleen reserveren werkt ook." },
      { titel: "Grote ketens staan bovenaan", tekst: "Op 'kopen' wint u het niet van de ketens. Op uw plaats, uw merken en uw advies wel eerder." },
    ],
    functies: [
      { titel: "Openingstijden op één plek", tekst: "Met koopzondag, feestdagen en vakantie. Ook als leesbare data voor zoekmachines." },
      { titel: "Assortiment en merken", tekst: "Laat per productgroep zien wat u heeft, ook als u niet alles online verkoopt." },
      { titel: "Reserveren en afhalen", tekst: "De klant reserveert online en past of betaalt in de winkel." },
      { titel: "Webshop met online betalen", tekst: "iDEAL en andere betaalmethoden, verzendkosten en afhaalmoment." },
      { titel: "Cadeaubonnen", tekst: "Online te koop en in de winkel in te leveren." },
      { titel: "Acties en nieuws", tekst: "Een aanbieding of nieuwe collectie die u zelf plaatst en die vanzelf weer verdwijnt." },
    ],
    paginas: [
      { naam: "Home", waarom: "Wat verkoopt u, waar zit u en bent u nu open?" },
      { naam: "Assortiment", waarom: "Een eigen pagina per productgroep, zodat die los gevonden wordt." },
      { naam: "Merken", waarom: "Klanten zoeken vaak op merk met hun plaatsnaam erbij." },
      { naam: "Service", waarom: "Ruilen, bezorgen, reparatie en garantie." },
      { naam: "Contact en route", waarom: "Parkeren, openbaar vervoer en openingstijden." },
    ],
    zoektermen: ["winkel + uw plaats", "koopzondag + uw plaats", "merk + verkooppunt", "cadeau kopen in de buurt"],
    vindbaarheid:
      "Voor een winkel telt de buurt. We zetten plaats, openingstijden, merken en productgroepen als gewone tekst en als gestructureerde data in de site, en zorgen dat die gelijk zijn aan uw Google Bedrijfsprofiel. Zo kan ook een AI-assistent zien wat u verkoopt en of u open bent.",
    fouten: [
      "Een webshop met uitverkochte producten die niemand bijhoudt.",
      "Openingstijden als plaatje: dat kan Google niet goed lezen.",
      "Alleen een Facebookpagina, waar uw assortiment niet op te vinden is.",
    ],
    cases: ["voque", "natureofthings"],
    caseTekst: "Twee ondernemers die naast hun fysieke werk online verkopen: een schoonheidssalon met productshop en een kunststudio met originelen en prints.",
    faq: [
      { question: "Heb ik als winkelier een webshop nodig?", answer: "Niet altijd. Verkoopt u vooral op advies of passen, dan is een site met assortiment, merken en reserveren vaak genoeg. Een webshop kan later worden toegevoegd. Wij denken mee over wat bij uw winkel past." },
      { question: "Kan mijn kassasysteem aan de webshop worden gekoppeld?", answer: "Dat hangt van uw kassa af. Heeft die een koppeling die wij mogen gebruiken, dan kunnen voorraad en prijzen worden uitgewisseld. Geef in uw aanvraag door welk systeem u gebruikt, dan zoeken we het vooraf uit." },
      { question: "Waar moet een webshop in Nederland aan voldoen?", answer: "Onder meer aan duidelijke prijzen inclusief btw, bedrijfsgegevens, informatie over levering en meestal 14 dagen bedenktijd voor consumenten. Grotere webshops moeten ook voldoen aan de toegankelijkheidsregels. Wij zetten de pagina's klaar; laat uw voorwaarden zo nodig juridisch nakijken." },
    ],
    verwant: ["modewinkel", "kaaswinkel", "elektronicawinkel", "woonwinkel"],
  },
  {
    slug: "kaaswinkel",
    vak: "kaas- en zuivelwinkel",
    label: "Kaas & zuivel",
    title: "Website laten maken voor uw kaaswinkel",
    description:
      "Website voor uw kaaswinkel, zuivelboerderij of marktkraam: assortiment, kaasplank bestellen, afhalen en pakketten. €0 bouwkosten bij hosting.",
    h1: "Website laten maken voor uw kaas- en zuivelwinkel",
    intro:
      "In de winkel laat u proeven. Online moet de tekst dat doen: hoe oud is de kaas, van welke boer komt hij en waar past hij bij? Zo bestelt een klant die kaasplank voor zaterdag alvast vanaf de bank.",
    kortAntwoord:
      "Een website voor een kaaswinkel toont het assortiment met herkomst, rijping en allergenen, laat klanten kaasplanken en pakketten bestellen met een afhaaldatum, en vermeldt winkeladres, markten en openingstijden.",
    herkenbaar: [
      { titel: "December is te druk aan de telefoon", tekst: "Kaasplanken, fonduepakketten en kerstgeschenken tegelijk. Met een bestelformulier en afhaaltijden staat alles netjes op een rij." },
      { titel: "Klanten kennen het verschil niet", tekst: "Boerenkaas, rauwmelks, geit of schaap: een korte uitleg maakt van een twijfelaar een vaste klant." },
      { titel: "U staat ook op de markt", tekst: "Dinsdag hier, vrijdag daar. Op uw site ziet een klant in één oogopslag waar uw kraam vandaag staat." },
    ],
    functies: [
      { titel: "Assortiment met herkomst", tekst: "Per kaas: melksoort, rijping, smaak, maker en wat erbij past." },
      { titel: "Kaasplank samenstellen", tekst: "Aantal personen, borrel of diner, wensen en afhaaldatum in één formulier." },
      { titel: "Fondue- en borrelpakketten", tekst: "Met seizoen aan of uit te zetten en een uiterste besteldatum." },
      { titel: "Relatiegeschenken", tekst: "Een zakelijke pagina met aantallen, kaartje en levering op meerdere adressen." },
      { titel: "Marktkalender", tekst: "Welke dag, welke plaats en hoe laat." },
      { titel: "Allergenen en bewaren", tekst: "Melk, rauwe melk, noten en bewaaradvies duidelijk bij elk product." },
    ],
    paginas: [
      { naam: "Onze kazen", waarom: "Per soort een pagina: Goudse, geit, schaap, buitenlands, blauw." },
      { naam: "Zuivel", waarom: "Verse melk, yoghurt, boter en eieren verdienen een eigen plek." },
      { naam: "Kaasplank bestellen", waarom: "De pagina waar klanten in december naar zoeken." },
      { naam: "Zakelijk", waarom: "Horeca en relatiegeschenken hebben andere vragen." },
      { naam: "Winkel en markt", waarom: "Waar en wanneer u te vinden bent." },
    ],
    zoektermen: ["kaaswinkel + uw plaats", "kaasplank bestellen", "boerenkaas kopen in de buurt", "kaasfondue pakket afhalen"],
    vindbaarheid:
      "Mensen vragen een zoekmachine of AI-assistent welke kaas bij een fondue past of hoeveel kaas je per persoon rekent. Wie dat op de eigen site goed uitlegt, heeft daar meteen een goede reden om het pakket eronder aan te bieden.",
    fouten: [
      "Alleen 'ruim assortiment' schrijven zonder één kaas te noemen.",
      "Allergenen pas op verzoek vermelden: bij online verkoop hoort die informatie vóór de bestelling.",
      "Het kerstpakket nog in maart op de homepage.",
    ],
    cases: ["natureofthings", "voque"],
    caseTekst: "Een kaaswinkel staat nog niet in ons portfolio. Wel bouwden we deze twee webshops, waarvan het bestellen, afrekenen en verzenden goed te vergelijken is.",
    faq: [
      { question: "Kan ik kaas verkopen via een webshop?", answer: "Ja. U kunt laten afhalen, zelf bezorgen of gekoeld versturen. Voor verkoop op afstand moeten allergenen en productinformatie vóór de bestelling te lezen zijn. Wij maken daar vaste velden voor; de juiste gegevens levert u aan." },
      { question: "Hoe verkoop ik kaas per gewicht online?", answer: "Met vaste stukken, bijvoorbeeld 250, 500 of 1000 gram, of met een prijs bij benadering die u na het snijden vaststelt. Vaste stukken zijn voor de klant en voor het afrekenen het eenvoudigst." },
      { question: "Kan ik bestellingen stoppen als het te druk wordt?", answer: "Ja. We kunnen een maximum per dag, een uiterste besteldatum en vaste afhaaltijden inbouwen, zodat u rond de feestdagen niet meer aanneemt dan u aankunt." },
    ],
    verwant: ["slagerij", "bakkerij", "winkel"],
  },
  {
    slug: "modewinkel",
    vak: "modewinkel",
    label: "Mode & accessoires",
    title: "Website laten maken voor uw modewinkel",
    description:
      "Website of webshop voor uw modezaak of boetiek: collectie, maten, merken, reserveren en retour. €0 bouwkosten bij hosting vanaf €20 per maand.",
    h1: "Website laten maken voor uw modewinkel",
    intro:
      "Uw kracht is het pashokje en uw oog voor wat iemand staat. Uw website laat de sfeer, de merken en de nieuwe collectie zien, zodat klanten gericht binnenkomen.",
    kortAntwoord:
      "Een website voor een modewinkel toont de actuele collectie, merken en maten, vertelt voor wie de winkel is en laat klanten kleding of accessoires reserveren, bestellen of een stylingafspraak maken.",
    herkenbaar: [
      { titel: "De collectie wisselt sneller dan de site", tekst: "Staat er in mei nog een winterjas op de homepage? Dan moet bijwerken net zo makkelijk zijn als een foto op Instagram zetten." },
      { titel: "Veel likes, weinig bezoek", tekst: "Op sociale media ziet men de outfit, maar niet de maten, prijs of openingstijden. Uw site maakt dat af." },
      { titel: "Retouren eten de marge op", tekst: "Goede maatinformatie en reserveren om te passen schelen dozen heen en weer." },
    ],
    functies: [
      { titel: "Lookbook", tekst: "Complete outfits in groot beeld, met de losse items eronder." },
      { titel: "Reserveren om te passen", tekst: "U legt het item in de juiste maat klaar; de klant koopt in de winkel." },
      { titel: "Maten en kleuren", tekst: "Een maattabel per merk en per kleur de juiste foto." },
      { titel: "Accessoires apart", tekst: "Tassen, sjaals, riemen en sieraden als cadeau-ideeën, ook zonder maat te kopen." },
      { titel: "Stylingafspraak", tekst: "Persoonlijk advies op een rustig moment, online in te plannen." },
      { titel: "Verkoop met duidelijke regels", tekst: "Ruilen, retour en sale overzichtelijk uitgelegd." },
    ],
    paginas: [
      { naam: "Nieuw binnen", waarom: "De reden voor vaste klanten om terug te komen." },
      { naam: "Merken", waarom: "Een pagina per merk wordt gevonden op merk plus plaats." },
      { naam: "Dames, heren, accessoires", waarom: "Bezoekers kiezen meteen hun eigen deel." },
      { naam: "Over de winkel", waarom: "Uw stijl, uw team en hoe u adviseert." },
      { naam: "Maat en retour", waarom: "Neemt twijfel weg vóór de bestelling." },
    ],
    zoektermen: ["boetiek + uw plaats", "dameskleding grote maten in de buurt", "merk + verkooppunt", "feestjurk passen op afspraak"],
    vindbaarheid:
      "Een foto alleen vertelt Google weinig. We geven kleding een omschrijving met merk, soort, materiaal, kleur en pasvorm. Wie een assistent vraagt waar je in de regio linnen broeken of grote maten vindt, kan dan ook bij u uitkomen.",
    fouten: [
      "Alleen foto's van het merk, geen enkele van uw eigen winkel.",
      "Een van-voorprijs zonder te letten op de regels: als 'van' geldt de laagste prijs van de laatste 30 dagen.",
      "Maten pas na een telefoontje noemen.",
    ],
    cases: ["voque", "natureofthings"],
    caseTekst: "Beide sites draaien om sterk beeld en een webshop, net als bij mode. Een modewinkel zelf staat nog niet in ons portfolio.",
    faq: [
      { question: "Moet ik mijn hele collectie online zetten?", answer: "Nee. Veel boetieks beginnen met een kleine selectie of een lookbook en laten klanten reserveren. U kunt later uitbreiden met een volledige webshop." },
      { question: "Kan ik zelf nieuwe kleding toevoegen?", answer: "Ja, als we een beheeromgeving meebouwen. U uploadt foto's, vult merk, maten en prijs in en het item staat online, ook vanaf uw telefoon." },
      { question: "Kan Instagram aan mijn website worden gekoppeld?", answer: "We plaatsen een duidelijke link naar uw profiel. Uw berichten in de site tonen kan ook, maar dan laadt er inhoud van Meta mee en is toestemming voor cookies meestal nodig. We bespreken wat handig is." },
    ],
    verwant: ["schoenenwinkel", "juwelier", "winkel"],
  },
  {
    slug: "schoenenwinkel",
    vak: "schoenenwinkel",
    label: "Schoenen & tassen",
    title: "Website laten maken voor uw schoenenwinkel",
    description:
      "Website voor uw schoenenwinkel: merken, maten, wijdtes, kinderschoenen opmeten en reserveren. €0 bouwkosten bij hosting vanaf €20 per maand.",
    h1: "Website laten maken voor uw schoenenwinkel",
    intro:
      "Een schoen moet passen, en dat weet u beter dan een webwinkel met gratis retour. Laat online zien welke merken, wijdtes en maten u heeft, en waarom opmeten loont.",
    kortAntwoord:
      "Een website voor een schoenenwinkel laat merken, maten en wijdtes zien, legt uit hoe u voeten opmeet en laat klanten een paar reserveren of een pasafspraak maken.",
    herkenbaar: [
      { titel: "Passen bij u, kopen bij een ander", tekst: "Met reserveren, duidelijke prijzen en goede service geeft u klanten een reden om het paar meteen mee te nemen." },
      { titel: "Uw specialisme valt niet op", tekst: "Smalle voeten, steunzolen of grote maten: wie dat nodig heeft, rijdt ervoor om. Als hij weet dat u het heeft." },
      { titel: "Ouders komen allemaal tegelijk", tekst: "Voor de start van het schooljaar loopt de winkel vol. Online een pasmoment kiezen geeft rust." },
    ],
    functies: [
      { titel: "Zoeken op maat en wijdte", tekst: "Klanten zien direct wat er in hun maat te krijgen is." },
      { titel: "Pasafspraak", tekst: "Handig voor kinderen, wandelschoenen en voeten die extra aandacht vragen." },
      { titel: "Uitleg over opmeten", tekst: "Hoe u meet, hoeveel ruimte een kinderschoen nodig heeft en hoe vaak controleren verstandig is." },
      { titel: "Merkpagina's", tekst: "Per merk de pasvorm, het soort schoen en wat u in huis heeft." },
      { titel: "Onderhoud en reparatie", tekst: "Verzolen, hakken en onderhoudsmiddelen als u die dienst aanbiedt." },
      { titel: "Tassen en accessoires", tekst: "Riemen, sokken en tassen die ook los als cadeau verkopen." },
    ],
    paginas: [
      { naam: "Dames, heren, kinderen", waarom: "De eerste keuze die iedere bezoeker maakt." },
      { naam: "Wandel- en comfortschoenen", waarom: "Hier zoeken mensen gericht op advies." },
      { naam: "Merken", waarom: "Verkooppunten worden vaak per merk gezocht." },
      { naam: "Voeten meten", waarom: "Laat zien wat u doet en een webwinkel niet." },
      { naam: "Openingstijden", waarom: "Met koopavond en drukke weken." },
    ],
    zoektermen: ["schoenenwinkel + uw plaats", "kinderschoenen laten opmeten", "schoenen voor brede voeten", "wandelschoenen met advies"],
    vindbaarheid:
      "De beste kansen liggen bij het bijzondere: wijdtematen, losse voetbedden, maat 35 of 48. We maken voor elk specialisme een eigen pagina met uitleg, want daar zoeken mensen letterlijk op en daar is de concurrentie van ketens kleiner.",
    fouten: [
      "Alle merken als rij logo's zonder tekst: daar kan een zoekmachine weinig mee.",
      "Medische beloftes over voetklachten; verwijs daarvoor naar een podotherapeut.",
      "Maten die al weken uitverkocht zijn nog tonen.",
    ],
    cases: ["voque", "natureofthings"],
    caseTekst: "We bouwden nog geen schoenenwinkel. Deze twee webshops laten zien hoe wij producten, beeld en afrekenen aanpakken.",
    faq: [
      { question: "Kunnen klanten schoenen online reserveren?", answer: "Ja. De klant kiest model en maat, u krijgt een mail en zet het paar klaar. U bepaalt hoe lang een reservering blijft staan. Er hoeft vooraf niets te worden betaald." },
      { question: "Hoe houd ik maten en voorraad bij?", answer: "Met de hand in een beheeromgeving, of via een koppeling als uw kassasysteem dat toelaat. Bij een klein online assortiment is met de hand bijwerken vaak prima te doen." },
      { question: "Is een website zinvol als ik alleen in de winkel verkoop?", answer: "Ja. Veel klanten zoeken eerst op merk, maat of openingstijden. Een site zonder webshop die dat goed laat zien, brengt mensen naar uw deur." },
    ],
    verwant: ["modewinkel", "fietsenwinkel", "winkel"],
  },
  {
    slug: "elektronicawinkel",
    vak: "elektronicawinkel",
    label: "Elektronica & witgoed",
    title: "Website laten maken voor uw elektronicawinkel",
    description:
      "Website voor uw elektronica- of witgoedzaak: advies, bezorgen, installeren, reparatie en inname. €0 bouwkosten bij hosting vanaf €20 per maand.",
    h1: "Website laten maken voor uw elektronicawinkel",
    intro:
      "De grote webwinkels leveren een doos. U levert een wasmachine die vanavond draait. Zet dat verschil vooraan: advies, plaatsen, uitleg en iemand die terugkomt als er iets is.",
    kortAntwoord:
      "Een website voor een elektronicawinkel laat naast producten vooral de service zien: advies, bezorgen, aansluiten, reparatie en het meenemen van het oude apparaat, met duidelijke kosten en een storingsformulier.",
    herkenbaar: [
      { titel: "Klanten vergelijken alleen op prijs", tekst: "Als bezorgen, aansluiten en het oude apparaat meenemen nergens staan, lijkt u duurder dan u bent." },
      { titel: "Storingen komen overal binnen", tekst: "Telefoon, balie, mail. Een formulier met merk, typenummer en foto bespaart u een rit voor niets." },
      { titel: "Duizenden producten bijhouden lukt niet", tekst: "Dat hoeft ook niet. Een selectie met uw eigen advies zegt meer dan een eindeloze lijst." },
    ],
    functies: [
      { titel: "Servicepakketten", tekst: "Bezorgen, plaatsen, aansluiten en uitleg, met de prijs erbij." },
      { titel: "Reparatie aanvragen", tekst: "Merk, typenummer, klacht en een foto van het typeplaatje." },
      { titel: "Keuzehulp", tekst: "Een paar vragen over gezin, ruimte en gebruik leiden naar het passende apparaat." },
      { titel: "Uitgelichte producten", tekst: "Uw aanraders met energielabel, maten en eerlijke plus- en minpunten." },
      { titel: "Inname oud apparaat", tekst: "Leg uit wat u meeneemt en hoe het wordt gerecycled." },
      { titel: "Zakelijke levering", tekst: "Voor verhuurders, horeca en kantoren met factuur achteraf." },
    ],
    paginas: [
      { naam: "Witgoed", waarom: "Wassen, drogen, koelen en koken elk met een eigen uitleg." },
      { naam: "Beeld en geluid", waarom: "Formaat, ophangen en instellen zijn de echte vragen." },
      { naam: "Reparatie", waarom: "Mensen met een storing zoeken direct hulp." },
      { naam: "Bezorgen en installeren", waarom: "Uw sterkste argument tegenover een webwinkel." },
      { naam: "Garantie", waarom: "Leg uit wat de klant mag verwachten, ook na jaren." },
    ],
    zoektermen: ["witgoed + uw plaats", "wasmachine reparatie in de buurt", "tv laten ophangen en instellen", "inbouwkoelkast laten plaatsen"],
    vindbaarheid:
      "Storingen worden als vraag ingetypt: 'vaatwasser pompt niet af'. Met korte, eerlijke uitleg per storing, en de melding wanneer een monteur nodig is, krijgt u bezoekers uit de buurt die precies uw dienst zoeken.",
    fouten: [
      "Het assortiment van de leverancier overnemen met exact dezelfde teksten als honderd andere winkels.",
      "Het energielabel vergeten bij producten waarvoor dat online verplicht is.",
      "Voorrijkosten pas op de factuur noemen.",
    ],
    cases: ["geluk", "voque"],
    caseTekst: "Een garage en een webshop: samen komen ze dicht bij wat een elektronicazaak nodig heeft. De eerste draait om service en reparatie, de tweede om producten en verzenden.",
    faq: [
      { question: "Kan ik producten van mijn leverancier automatisch in de webshop zetten?", answer: "Vaak wel, als uw leverancier of inkooporganisatie een productbestand of koppeling aanbiedt en u dat mag gebruiken. We bekijken vooraf of het past binnen de 80 uur bouwtijd." },
      { question: "Hoe win ik het van grote webwinkels?", answer: "Meestal niet op prijs of aantal producten, wel op nabijheid en service. Maak daarom sterke pagina's over plaatsen, reparatie en advies in uw regio, en toon een overzichtelijke selectie producten." },
      { question: "Kunnen klanten via de site een reparatie aanmelden?", answer: "Ja. Het formulier vraagt merk, typenummer, klacht en eventueel foto's, en komt in uw mail. Klanten krijgen direct een bevestiging." },
    ],
    verwant: ["telefoonwinkel", "woonwinkel", "loodgieter"],
  },
  {
    slug: "telefoonwinkel",
    vak: "telefoonwinkel",
    label: "Telefoonwinkel & reparatie",
    title: "Website laten maken voor uw telefoonwinkel",
    description:
      "Website voor uw telefoonwinkel of reparatieshop: prijs per model, afspraak, refurbished en accessoires. €0 bouwkosten bij hosting vanaf €20 p/m.",
    h1: "Website laten maken voor uw telefoonwinkel",
    intro:
      "Scherm kapot, en wel nu. Uw klant zoekt op een geleende telefoon naar drie dingen: wat kost het, hoe lang duurt het en kan ik meteen langskomen?",
    kortAntwoord:
      "Een website voor een telefoonwinkel heeft een prijslijst voor reparaties per merk en model, de reparatietijd, garantie op onderdelen, een afspraakknop en een overzicht van nieuwe, gebruikte en refurbished toestellen en accessoires.",
    herkenbaar: [
      { titel: "De hele dag dezelfde vraag", tekst: "'Wat kost een scherm voor deze telefoon?' Met een prijs per model beantwoordt uw site die vraag, ook als u staat te solderen." },
      { titel: "Klanten zijn bang voor hun gegevens", tekst: "Vertel wat u met de toegangscode doet, of een back-up nodig is en dat u niet in foto's kijkt. Dat geeft vertrouwen." },
      { titel: "Op de kaart staan er tien", tekst: "Het verschil zit in heldere prijzen, garantie en een echte winkel met een gezicht." },
    ],
    functies: [
      { titel: "Prijs per model", tekst: "Merk kiezen, model kiezen, reparatie kiezen: prijs en duur direct in beeld." },
      { titel: "Afspraak of inloop", tekst: "Een tijdstip kiezen, of zien dat binnenlopen kan." },
      { titel: "Onderdelen en garantie", tekst: "Leg uit of u originele of andere onderdelen gebruikt en hoe lang de garantie loopt." },
      { titel: "Refurbished toestellen", tekst: "Per telefoon de staat, batterijconditie, opslag en eigen foto's." },
      { titel: "Inkoop", tekst: "Klanten vullen model en staat in en krijgen van u een richtprijs." },
      { titel: "Accessoires", tekst: "Hoesjes, laders en screenprotectors, te filteren op model." },
    ],
    paginas: [
      { naam: "Reparatie per merk", waarom: "iPhone, Samsung en andere merken worden apart gezocht." },
      { naam: "Scherm, batterij, laadpoort", waarom: "Uitleg over klacht, duur en kosten." },
      { naam: "Telefoons te koop", waarom: "Nieuw, gebruikt en refurbished duidelijk gescheiden." },
      { naam: "Verkoop uw telefoon", waarom: "Levert u voorraad op." },
      { naam: "Tablets en laptops", waarom: "Veel klanten weten niet dat u die ook repareert." },
    ],
    zoektermen: ["telefoon reparatie + uw plaats", "iPhone scherm vervangen kosten", "batterij vervangen terwijl u wacht", "refurbished telefoon in de buurt"],
    vindbaarheid:
      "Een pagina per model met klacht, prijs en duur sluit precies aan op wat mensen intypen. We beginnen met de modellen die u het vaakst repareert en maken pas een pagina als er echt iets over te vertellen is. Honderd lege modelpagina's werken juist tegen u.",
    fouten: [
      "Het logo van Apple of Samsung gebruiken alsof u een officiële dealer bent.",
      "'Vanaf'-prijzen waar niemand ooit voor geholpen wordt.",
      "Niet vertellen dat een telefoon na reparatie soms minder waterdicht is.",
    ],
    cases: ["geluk", "voque"],
    caseTekst: "Een telefoonwinkel bouwden we nog niet, een reparatiebedrijf met een pagina per dienst en een webshop met online afspraken wel. Die twee onderdelen heeft u allebei nodig.",
    faq: [
      { question: "Kan ik zelf de reparatieprijzen aanpassen?", answer: "Ja, als we een beheeromgeving meebouwen. U wijzigt een prijs per model en reparatie en die staat meteen goed op de hele site." },
      { question: "Mag ik merknamen zoals iPhone op mijn website gebruiken?", answer: "U mag merknamen noemen om te vertellen wat u repareert, zolang u niet de indruk wekt dat u bij het merk hoort. Logo's zijn een ander verhaal: gebruik die alleen met toestemming. Vraag bij twijfel juridisch advies." },
      { question: "Kunnen klanten hun telefoon opsturen voor reparatie?", answer: "Ja. We kunnen een opstuurformulier maken met model, klacht en adresgegevens, plus uitleg over verpakken en een back-up maken. U spreekt zelf de verzekerde verzending af." },
    ],
    verwant: ["elektronicawinkel", "winkel", "juwelier"],
  },
  {
    slug: "bakkerij",
    vak: "bakkerij",
    label: "Bakkerij & banketbakker",
    title: "Website laten maken voor uw bakkerij",
    description:
      "Website voor uw bakkerij: taart bestellen met afhaaldatum, assortiment, allergenen en openingstijden. €0 bouwkosten bij hosting vanaf €20 per maand.",
    h1: "Website laten maken voor uw bakkerij",
    intro:
      "U begint als de rest van de straat nog slaapt. Dan wilt u 's middags niet ook nog taartbestellingen ontcijferen van een briefje. Uw website neemt ze aan, met datum, smaak en tekst op de taart.",
    kortAntwoord:
      "Een website voor een bakkerij toont brood, gebak en taarten met prijs en allergenen, en laat klanten online bestellen met een afhaaldatum en een duidelijke besteltermijn.",
    herkenbaar: [
      { titel: "Misverstanden over taarten", tekst: "Voor twaalf of twintig personen? Mokka of slagroom? Een formulier vraagt het allemaal en zet het op papier." },
      { titel: "Om elf uur is het roggebrood op", tekst: "Met vooraf bestellen weet de klant dat het klaarligt, en u hoeveel u moet bakken." },
      { titel: "Uw vakwerk is onzichtbaar", tekst: "Desem met een lange rijs of eigen gemaakte spijs: dat proef je, maar je moet het eerst wel ergens lezen." },
    ],
    functies: [
      { titel: "Taart bestellen", tekst: "Personen, smaak, tekst, foto en afhaalmoment in vaste stappen." },
      { titel: "Brood reserveren", tekst: "Eenmalig of elke zaterdag hetzelfde lijstje." },
      { titel: "Allergenen per product", tekst: "Gluten, ei, melk, noten en soja overzichtelijk op een rij." },
      { titel: "Seizoensproducten", tekst: "Oliebollen, paasstol en speculaas met een begin- en einddatum." },
      { titel: "Zakelijk bestellen", tekst: "Lunches en gebak voor kantoren, met factuur." },
      { titel: "Besteltermijn", tekst: "De agenda toont alleen dagen die u nog haalt." },
    ],
    paginas: [
      { naam: "Brood", waarom: "Soorten, meel en bereiding." },
      { naam: "Taart en gebak", waarom: "Met foto, aantal personen en prijs." },
      { naam: "Bestellen", waarom: "Eén duidelijke route voor particulier en zakelijk." },
      { naam: "Over de bakker", waarom: "Wie er bakt en met welke grondstoffen." },
      { naam: "Winkels en openingstijden", waarom: "Ook met feestdagen kloppend." },
    ],
    zoektermen: ["bakker + uw plaats", "taart bestellen met foto", "desembrood in de buurt", "oliebollen bestellen"],
    vindbaarheid:
      "Taarten worden gezocht op gelegenheid: verjaardag, bruiloft, geboorte, jubileum. Voor de gelegenheden die u echt verzorgt, maken we een eigen pagina met uw foto's, besteltermijn en vanafprijs.",
    fouten: [
      "Foto's van taarten die u niet zelf heeft gemaakt.",
      "Bestellen mogelijk maken voor morgenochtend terwijl u drie dagen nodig heeft.",
      "Allergenen alleen op een kaartje in de winkel.",
    ],
    cases: ["voque", "natureofthings"],
    caseTekst: "Een bakkerij staat nog niet in ons portfolio. Deze twee laten zien hoe online bestellen en betalen bij ons werkt. Op onze bakkerijpagina vindt u daarnaast een voorbeeldontwerp.",
    extraLink: { href: "/bakkerij", label: "Bekijk het voorbeeld voor een bakkerij" },
    faq: [
      { question: "Kunnen klanten vooraf betalen voor een taart?", answer: "Ja. U kiest zelf: volledig vooruit, een aanbetaling of betalen bij afhalen. Voor online betalen heeft u een eigen account bij een betaalprovider nodig." },
      { question: "Kan ik dagen blokkeren voor bestellingen?", answer: "Ja. U sluit vrije dagen af, stelt een maximum in en bepaalt per product hoeveel dagen vooraf er besteld moet worden." },
      { question: "Ben ik verplicht allergenen op mijn website te zetten?", answer: "Verkoopt u eten via de website, dan moet de klant allergeneninformatie kunnen zien vóór de bestelling. We maken bij elk product een vast veld; u levert de gegevens aan." },
    ],
    verwant: ["kaaswinkel", "slagerij", "bloemist"],
  },
  {
    slug: "slagerij",
    vak: "slagerij",
    label: "Slagerij & traiteur",
    title: "Website laten maken voor uw slagerij",
    description:
      "Website voor uw slagerij of traiteur: vlees, gourmet en barbecue bestellen met afhaaltijd. €0 bouwkosten bij hosting vanaf €20 per maand excl. btw.",
    h1: "Website laten maken voor uw slagerij",
    intro:
      "Gourmet in december, barbecue zodra de zon doorbreekt. Juist op uw drukste dagen staat de telefoon roodgloeiend. Laat klanten online bestellen, met aantal personen en afhaaltijd.",
    kortAntwoord:
      "Een website voor een slagerij toont vlees, vleeswaren en maaltijden met herkomst en allergenen, en laat klanten gourmet-, barbecue- en feestpakketten bestellen per aantal personen met een afhaaltijd.",
    herkenbaar: [
      { titel: "Bestellingen op losse briefjes", tekst: "Eén vergeten gourmetschotel op tweede kerstdag vergeet een klant niet snel. Online staat alles op dag en tijd gesorteerd." },
      { titel: "De supermarkt is makkelijker", tekst: "Niet als uw klant vanaf de bank bestelt en het pakket morgen klaarstaat, met bereidingstips erbij." },
      { titel: "Niemand weet van uw maaltijden", tekst: "Dagmenu's, soepen en salades zijn vaak een verrassing voor wie alleen voor gehakt komt." },
    ],
    functies: [
      { titel: "Pakketten per persoon", tekst: "De klant vult het aantal in, de prijs rekent mee." },
      { titel: "Afhaaltijden", tekst: "Tijdvakken met een maximum, zodat de rij kort blijft." },
      { titel: "Herkomst van het vlees", tekst: "Welke boer, welk ras en wat daar bijzonder aan is." },
      { titel: "Bereidingsadvies", tekst: "Kerntemperatuur en baktijd per stuk vlees." },
      { titel: "Weekaanbieding", tekst: "In een minuut aangepast, verdwijnt vanzelf na zondag." },
      { titel: "Catering", tekst: "Aanvraagformulier voor buffetten en barbecues op locatie." },
    ],
    paginas: [
      { naam: "Vlees en vleeswaren", waarom: "Per soort, met uitleg en bereiding." },
      { naam: "Gourmet en fondue", waarom: "De belangrijkste pagina vanaf november." },
      { naam: "Barbecue", waarom: "Van pakket tot huur van een barbecue." },
      { naam: "Maaltijden en traiteur", waarom: "Voor doordeweekse klanten." },
      { naam: "Over de slagerij", waarom: "Vakmanschap, herkomst en eventuele keurmerken." },
    ],
    zoektermen: ["slager + uw plaats", "gourmetschotel bestellen", "barbecuepakket afhalen", "dry aged vlees in de buurt"],
    vindbaarheid:
      "Seizoenspagina's moeten er ruim op tijd staan. Een gourmetpagina die pas in december verschijnt, komt voor zoekmachines te laat. We laten zo'n pagina het hele jaar op hetzelfde adres staan en passen alleen de inhoud aan.",
    fouten: [
      "Een bestellijst als pdf die klanten moeten printen en inleveren.",
      "Elk jaar een nieuw adres voor de gourmetpagina, waardoor u steeds opnieuw begint.",
      "'Halal' of 'biologisch' noemen zonder te vertellen welke certificering erbij hoort.",
    ],
    cases: ["voque", "natureofthings"],
    caseTekst: "We bouwden nog geen slagerij. In deze twee webshops ziet u hoe wij producten, betalen en bestelbevestigingen inrichten.",
    faq: [
      { question: "Kan ik een maximum aantal bestellingen per dag instellen?", answer: "Ja. Per dag of per tijdvak stelt u een maximum in. Is het vol, dan kan de klant alleen nog een ander moment kiezen." },
      { question: "Kunnen klanten dieetwensen doorgeven?", answer: "Ja. Bij elk pakket kan een veld komen voor wensen, zoals zonder varkensvlees of met een vegetarische portie. Voor allergieën raden we aan altijd persoonlijk te bevestigen." },
      { question: "Kan ik de website zelf bijwerken?", answer: "Ja, als we een beheeromgeving meebouwen, bijvoorbeeld voor de weekaanbieding, prijzen en openingstijden. Geeft u het liever door, dan kan dat ook; bij Pro zit maandelijks een uur wijzigingen inbegrepen." },
    ],
    verwant: ["kaaswinkel", "bakkerij", "winkel"],
  },
  {
    slug: "bloemist",
    vak: "bloemenwinkel",
    label: "Bloemist",
    title: "Website laten maken voor bloemisten",
    description:
      "Website voor uw bloemenwinkel: boeket bestellen, bezorgen in uw regio, rouw- en trouwwerk. €0 bouwkosten bij hosting vanaf €20 per maand excl. btw.",
    h1: "Website laten maken voor uw bloemenwinkel",
    intro:
      "Een boeket is vaak haast: vandaag jarig, morgen bezorgd. Maar rouw- en trouwwerk vraagt juist tijd en aandacht. Uw website moet allebei kunnen.",
    kortAntwoord:
      "Een website voor een bloemist laat klanten een boeket bestellen met bezorgdatum en kaartje, toont het bezorggebied en de uiterste besteltijd, en heeft aparte, rustige pagina's voor rouwwerk, trouwwerk en abonnementen.",
    herkenbaar: [
      { titel: "Bestelsites nemen een deel van uw marge", tekst: "Wie rechtstreeks bij u bestelt, kent uw naam en komt terug. Daarvoor moet dat wel net zo makkelijk gaan." },
      { titel: "Het boeket is nooit precies de foto", tekst: "Bloemen wisselen per seizoen. Verkoop daarom op stijl, kleur en formaat, en zeg dat er eerlijk bij." },
      { titel: "Moederdag loopt uit de hand", tekst: "Met een maximum per dag en vaste bezorgrondes blijft het werkbaar." },
    ],
    functies: [
      { titel: "Boeket op kleur en formaat", tekst: "Klein, middel of groot, met een kaartje en bezorgdatum." },
      { titel: "Bezorggebied op postcode", tekst: "De klant ziet meteen of u er komt en wat het kost." },
      { titel: "Rouwwerk", tekst: "Een ingetogen pagina met voorbeelden, linttekst en een aanvraagformulier." },
      { titel: "Trouwwerk", tekst: "Foto's per stijl en een uitgebreid wensenformulier voor het bruidspaar." },
      { titel: "Abonnement", tekst: "Wekelijks of maandelijks bloemen, ook voor kantoor en horeca." },
      { titel: "Workshops", tekst: "Data, prijs en aanmelden in één overzicht." },
    ],
    paginas: [
      { naam: "Boeketten", waarom: "Snel kiezen en bestellen." },
      { naam: "Rouwbloemen", waarom: "Families willen rust en geen aanbiedingen eromheen." },
      { naam: "Bruidswerk", waarom: "Bruidsparen kijken vooral naar beeld." },
      { naam: "Zakelijk", waarom: "Vaste boeketten op factuur." },
      { naam: "Bezorgen", waarom: "Plaatsen, tijden en kosten." },
    ],
    zoektermen: ["bloemen bezorgen + uw plaats", "rouwboeket bestellen", "bruidsboeket bloemist in de buurt", "bloemenabonnement kantoor"],
    vindbaarheid:
      "Landelijke bezorgdiensten adverteren op bijna elke plaatsnaam. U valt op met wat zij niet hebben: een winkel, eigen foto's en kennis van de plaatselijke aula, kerk en trouwlocaties. Dat verwerken we in pagina's over uw bezorggebied.",
    fouten: [
      "Catalogusfoto's van een bestelnetwerk, die op elke bloemistensite staan.",
      "Rouwwerk tussen de verjaardagsboeketten zetten.",
      "De uiterste besteltijd voor vandaag nergens noemen.",
    ],
    cases: ["natureofthings", "voque"],
    caseTekst: "Geen bloemist, wel bloemen: Studio Nature of Things maakt kunst met gedroogde bloemen en verkoopt die via de webshop die wij bouwden. Voque Beauty Boutique verkoopt online producten en cadeaubonnen.",
    faq: [
      { question: "Kan ik instellen in welke plaatsen ik bezorg?", answer: "Ja. U geeft postcodes of plaatsen op met een bezorgprijs per gebied. Buiten uw gebied kan de klant alleen afhalen kiezen." },
      { question: "Kunnen klanten een kaartje met tekst meesturen?", answer: "Ja. Bij de bestelling vult de klant de tekst in en kiest eventueel anoniem. U krijgt die tekst bij de bestelling in uw mail." },
      { question: "Kan ik mijn aansluiting bij een bestelnetwerk houden?", answer: "Ja, uw eigen website staat daar los van. Kijk wel in uw contract of er afspraken zijn over eigen online verkoop." },
    ],
    verwant: ["uitvaartondernemer", "woonwinkel", "bakkerij"],
  },
  {
    slug: "juwelier",
    vak: "juwelierszaak",
    label: "Juwelier & horloges",
    title: "Website laten maken voor juweliers",
    description:
      "Website voor uw juwelierszaak: collectie, trouwringen op afspraak, reparatie en inkoop goud. €0 bouwkosten bij hosting vanaf €20 per maand excl. btw.",
    h1: "Website laten maken voor uw juwelierszaak",
    intro:
      "Wie een ring zoekt, kijkt wekenlang rond voordat hij binnenstapt. In die weken is uw website de etalage: rustig, scherp in beeld en duidelijk over wat u zelf maakt of repareert.",
    kortAntwoord:
      "Een website voor een juwelier toont sieraden en horloges met materiaal, maat en prijs, heeft een afspraakpagina voor trouwringen en maatwerk, en legt reparatie, taxatie en inkoop helder uit.",
    herkenbaar: [
      { titel: "Sieraden zien er online flets uit", tekst: "Goud en steen vragen om goede foto's en ruimte eromheen, niet om dertig kleine plaatjes op een rij." },
      { titel: "Trouwringen zijn geen snelle aankoop", tekst: "Stellen willen tijd en uw aandacht. Een afspraak op een rustig moment levert meer op dan een bestelknop." },
      { titel: "Reparatie is onbekend", tekst: "Batterij, bandje, ring vermaken: het brengt dagelijks mensen binnen, als ze het weten." },
    ],
    functies: [
      { titel: "Collectie in groot beeld", tekst: "Met goudgehalte, steen, gewicht en maat erbij." },
      { titel: "Trouwringen op afspraak", tekst: "Het stel kiest een moment en vertelt alvast wat het mooi vindt." },
      { titel: "Maatwerk in stappen", tekst: "Van schets tot ring, met voorbeelden van eigen werk." },
      { titel: "Reparatie en service", tekst: "Horloges, kettingen en ringen met een vanafprijs en doorlooptijd." },
      { titel: "Inkoop goud", tekst: "Uitleg hoe u weegt, test en betaalt, zodat de klant weet waar hij aan toe is." },
      { titel: "Ringmaat bepalen", tekst: "Een eenvoudige uitleg voor wie verrast en niets kan vragen." },
    ],
    paginas: [
      { naam: "Sieraden", waarom: "Per soort: ringen, kettingen, armbanden, oorbellen." },
      { naam: "Horloges", waarom: "Per merk, met uw service erbij." },
      { naam: "Trouwringen", waarom: "Een eigen verhaal en een eigen afspraakknop." },
      { naam: "Atelier en reparatie", waarom: "Laat zien wie het werk doet." },
      { naam: "Verhalen", waarom: "Oud goud dat een nieuwe ring werd: dat blijft bij." },
    ],
    zoektermen: ["juwelier + uw plaats", "trouwringen laten maken", "horloge batterij vervangen in de buurt", "oud goud laten omsmelten tot ring"],
    vindbaarheid:
      "Mensen stellen vooraf vragen over karaat, steensoorten en ringmaat. Een vakman die dat op de eigen site helder uitlegt, met naam en foto van het atelier, geeft zoekmachines en AI-assistenten iets wat een groothandelstekst niet heeft.",
    fouten: [
      "Foto's met uw waardevolste voorraad en de indeling van de winkel erop: denk aan veiligheid.",
      "Verguld en massief goud door elkaar laten lopen.",
      "'Prijs op aanvraag' bij elk sieraad, ook bij een zilveren hanger.",
    ],
    cases: ["natureofthings", "voque"],
    caseTekst: "Een juwelier bouwden we nog niet. Studio Nature of Things lijkt er wel op: unieke stukken, groot in beeld, met materiaal en formaat erbij en te koop in de webshop.",
    faq: [
      { question: "Kan ik dure sieraden veilig online verkopen?", answer: "Ja, maar veel juweliers kiezen boven een bepaald bedrag voor reserveren en ophalen met identificatie. Voor verzending heeft u een verzekerde dienst nodig. We richten de shop in zoals u dat wilt." },
      { question: "Kan een klant online een afspraak maken voor trouwringen?", answer: "Ja. De klant kiest een tijdstip en vult wensen, trouwdatum en een richtbedrag in. Zo bereidt u het gesprek goed voor." },
      { question: "Is een luxere uitstraling mogelijk?", answer: "Zeker. Het ontwerp volgt uw winkel: lettertype, kleur en fotografie. Wilt u iets volledig op maat, zonder de grens van 80 uur, kijk dan naar Allesis Privé." },
    ],
    verwant: ["modewinkel", "kunstenaar", "winkel"],
  },
  {
    slug: "woonwinkel",
    vak: "woonwinkel",
    label: "Meubels, wonen & cadeaus",
    title: "Website laten maken voor uw woonwinkel",
    description:
      "Website voor uw meubelzaak, woon- of cadeauwinkel: collectie, levertijd, interieuradvies en bezorgen. €0 bouwkosten bij hosting vanaf €20 p/m.",
    h1: "Website laten maken voor uw woonwinkel",
    intro:
      "Een bank koop je niet in vijf minuten. Klanten meten, twijfelen en komen nog eens kijken. Geef ze online de maten, stoffen en sfeer, zodat het tweede bezoek een aankoop wordt.",
    kortAntwoord:
      "Een website voor een woonwinkel toont meubels en woonaccessoires met maten, materialen, levertijd en bezorgkosten, laat zien wat er in de showroom staat en biedt interieuradvies op afspraak.",
    herkenbaar: [
      { titel: "De maten ontbreken", tekst: "Past hij door het trapgat? Zonder hoogte, diepte en zithoogte haakt een serieuze koper af." },
      { titel: "De showroom verandert steeds", tekst: "Klanten rijden een uur voor een tafel die vorige week verkocht is. Laat zien wat er nu staat." },
      { titel: "Uw advies staat nergens", tekst: "U helpt met kleur, indeling en licht. Dat is precies waarom mensen bij u kopen, dus zet het vooraan." },
    ],
    functies: [
      { titel: "Meubels met alle maten", tekst: "Afmetingen, stoffen, poten en opstellingen op een rij." },
      { titel: "Nu in de showroom", tekst: "Een overzicht van wat klanten direct kunnen bekijken." },
      { titel: "Stalen aanvragen", tekst: "Stof of houtkleur thuis bekijken voordat men beslist." },
      { titel: "Interieuradvies", tekst: "Afspraak in de winkel of thuis, met een paar vragen vooraf." },
      { titel: "Showroommodellen", tekst: "Opruiming met de reden van de korting en de staat erbij." },
      { titel: "Cadeaus en accessoires", tekst: "Kleine artikelen die goed met de post kunnen." },
    ],
    paginas: [
      { naam: "Banken, tafels, kasten, bedden", waarom: "Per soort een pagina met advies en maten." },
      { naam: "Merken", waarom: "Kopers zoeken een dealer in de buurt." },
      { naam: "Binnenkijken", waarom: "Echte woonkamers van klanten, met toestemming." },
      { naam: "Levertijd en bezorgen", waarom: "Ook over verdieping, verhuislift en oude bank mee." },
      { naam: "Interieuradvies", waarom: "Kosten, werkwijze en voorbeelden." },
    ],
    zoektermen: ["woonwinkel + uw plaats", "eettafel op maat laten maken", "bank kopen met advies", "showroommodellen meubels"],
    vindbaarheid:
      "Mensen beschrijven hun huis aan een AI-assistent: kleine woonkamer, twee kinderen, hond. Teksten die ingaan op ruimte, gebruik en onderhoud sluiten daar beter op aan dan alleen een modelnaam en een prijs.",
    fouten: [
      "Levertijd pas na de bestelling noemen.",
      "Grote foto's die op een telefoon traag laden; wij verkleinen ze automatisch.",
      "Vergeten te vermelden wat maatwerk betekent voor ruilen en annuleren.",
    ],
    cases: ["natureofthings", "holla"],
    caseTekst: "Een webshop met kunst voor aan de muur en een aannemer die zijn projecten in beeld brengt. Van allebei zit iets in een goede woonwinkelsite.",
    faq: [
      { question: "Kan een klant een maatwerkmeubel online bestellen?", answer: "Dat kan, maar een offerteformulier werkt vaak prettiger: maten, materiaal en een foto van de ruimte. Voor echt maatwerk geldt de bedenktijd van 14 dagen meestal niet; vermeld dat duidelijk vooraf." },
      { question: "Kan ik bezorgkosten per regio instellen?", answer: "Ja. U werkt met postcodegebieden en kunt toeslagen toevoegen, bijvoorbeeld voor een verdieping zonder lift of voor montage." },
      { question: "Hoeveel meubels kan ik op de website zetten?", answer: "Er is geen vast maximum. Voor de start raden we een goede selectie aan, met complete gegevens. Grote aantallen invoeren kost bouwtijd; we stemmen dat vooraf met u af." },
    ],
    verwant: ["bloemist", "elektronicawinkel", "aannemer"],
  },
  {
    slug: "fietsenwinkel",
    vak: "fietsenwinkel",
    label: "Fietsenwinkel & reparatie",
    title: "Website laten maken voor uw fietsenwinkel",
    description:
      "Website voor uw fietsenwinkel of fietsenmaker: e-bikes, proefrit, onderhoud inplannen en leasefiets. €0 bouwkosten bij hosting vanaf €20 per maand.",
    h1: "Website laten maken voor uw fietsenwinkel",
    intro:
      "In het voorjaar wil iedereen tegelijk een beurt, en een e-bike koopt niemand zonder proefrit. Laat klanten beide online plannen, dan blijft uw werkplaats beheersbaar.",
    kortAntwoord:
      "Een website voor een fietsenwinkel toont fietsen en e-bikes op soort en merk, laat klanten een proefrit of onderhoudsbeurt inplannen en geeft duidelijke prijzen voor reparatie, accu's en leasefietsen.",
    herkenbaar: [
      { titel: "De werkplaats loopt vol", tekst: "Klanten staan voor de deur terwijl de planning twee weken dichtzit. Online zien ze direct wanneer er plek is." },
      { titel: "Vragen over leasefietsen", tekst: "Werkt u met leasemaatschappijen, zet dan de stappen en uw rol daarin op één pagina." },
      { titel: "Kopers oriënteren zich elders", tekst: "Motor, accu en actieradius worden online vergeleken. Geef uw eigen advies in gewone taal en nodig uit voor een rit." },
    ],
    functies: [
      { titel: "Proefrit plannen", tekst: "Model, lichaamslengte en tijdstip, zodat de fiets goed afgesteld klaarstaat." },
      { titel: "Werkplaatsafspraak", tekst: "Beurt, band of storing kiezen met een richtprijs." },
      { titel: "Fietsen op voorraad", tekst: "Nieuw, gebruikt en demo, met framemaat en kilometerstand." },
      { titel: "Uitleg over accu's", tekst: "Opladen, bewaren in de winter en wanneer vervangen zin heeft." },
      { titel: "Haal- en brengservice", tekst: "Het gebied en de kosten duidelijk op de kaart." },
      { titel: "Accessoires", tekst: "Sloten, tassen, helmen en kinderzitjes." },
    ],
    paginas: [
      { naam: "E-bikes", waarom: "Hier is de meeste uitleg nodig." },
      { naam: "Stads- en kinderfietsen", waarom: "Met maatadvies op lengte of leeftijd." },
      { naam: "Onderhoud en reparatie", waarom: "Prijslijst en afspraak op één pagina." },
      { naam: "Leasefiets", waarom: "Van aanvraag bij de werkgever tot ophalen." },
      { naam: "Gebruikte fietsen", waarom: "Gecontroleerd en met garantie, dat is uw voordeel." },
    ],
    zoektermen: ["fietsenmaker + uw plaats", "e-bike proefrit in de buurt", "fiets onderhoudsbeurt kosten", "leasefiets dealer"],
    vindbaarheid:
      "Wie een lekke band heeft, zoekt nu en dichtbij. Wie een e-bike zoekt, leest wekenlang. We maken voor beide een eigen route: een snelle reparatiepagina met prijs en plaats, en uitgebreide koopadviezen die u als vakman laten zien.",
    fouten: [
      "De specificatielijst van de fabrikant overnemen zonder eigen advies.",
      "Geen prijzen noemen voor een gewone beurt.",
      "Beloven dat een accu altijd een bepaalde afstand haalt: wind, gewicht en stand maken veel uit.",
    ],
    cases: ["geluk", "voque"],
    caseTekst: "Garagebedrijf Geluk heeft voor elke dienst een eigen pagina, precies wat een fietswerkplaats ook nodig heeft. Voque laat zien hoe online afspraken en een webshop samengaan.",
    faq: [
      { question: "Kunnen klanten online een onderhoudsbeurt plannen?", answer: "Ja. U bepaalt hoeveel beurten u per dag aankunt en welke dagen vrij zijn. De klant kiest een moment en krijgt een bevestiging per mail." },
      { question: "Kan ik gebruikte fietsen op de site zetten?", answer: "Ja. Per fiets zet u foto's, framemaat, staat, garantie en prijs neer. Is hij verkocht, dan haalt u hem met één klik offline." },
      { question: "Kan ik fietsen van merken automatisch tonen?", answer: "Soms. Het hangt ervan af of het merk of uw inkooporganisatie een productbestand aanbiedt dat u mag gebruiken. Dat zoeken we vooraf uit." },
    ],
    verwant: ["garagebedrijf", "schoenenwinkel", "winkel"],
  },
];
