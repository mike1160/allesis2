import type { Soort } from "@/lib/delen/soorten";

/**
 * Teksten van Allesis zelf, zodat niemand op een lege pagina begint.
 * Ze staan in de code en niet in de database: ze tellen nergens mee, gaan nooit in een export en krijgen geen reacties.
 * Regels: algemene raad, nooit geschreven alsof iemand het meemaakte. Een feit met een regel, termijn of onderzoek krijgt een bron.
 */
export type Bron = { naam: string; url: string };
export type Voorbeeld = { titel: string; tekst: string; bron?: Bron };

const RIJK = "https://www.rijksoverheid.nl";
const BRON = {
  erfenis: { naam: "Rechtspraak", url: "https://www.rechtspraak.nl/onderwerpen/erfenis/veelgestelde-vragen-erfenis" },
  bewaren: { naam: "Rijksoverheid", url: `${RIJK}/vraag-en-antwoord/inkomstenbelasting/hoe-lang-moet-ik-mijn-financiele-administratie-bewaren` },
  zakelijkBewaren: { naam: "Belastingdienst", url: "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/zakelijk/btw/administratie_bijhouden/administratie_bewaren/" },
  geldfit: { naam: "Geldfit", url: "https://geldfit.nl/" },
  asbest: { naam: "Informatiepunt Leefomgeving", url: "https://iplo.nl/thema/asbest/asbestwegwijzer/binnen-huis/" },
  leren: { naam: "Dunlosky, American Educator", url: "https://www.aft.org/ae/fall2013/dunlosky" },
  reis: { naam: "NederlandWereldwijd", url: "https://www.nederlandwereldwijd.nl/reisadvies" },
  verhuizen: { naam: "Rijksoverheid", url: `${RIJK}/vraag-en-antwoord/gemeenten/hoe-kan-ik-mijn-verhuizing-doorgeven-aan-de-gemeente` },
  ontslag: { naam: "Rijksoverheid", url: `${RIJK}/vraag-en-antwoord/ontslag/hoe-kan-ik-ontslag-nemen` },
  nepbank: { naam: "Rijksoverheid", url: `${RIJK}/vraag-en-antwoord/identiteitsfraude/wat-kan-ik-doen-bij-een-raar-of-nep-telefoontje-spoofing` },
  inloggen: { naam: "Veiliginternetten.nl", url: "https://veiliginternetten.nl/veilig-inloggen/" },
} satisfies Record<string, Bron>;

export const VOORBEELDEN: Record<string, Voorbeeld[]> = {
  "huis-leegruimen": [
    { titel: "Begin met de kamer waar de minste herinneringen liggen", tekst: "De berging, de badkamer of het keukenkastje. Je komt op gang zonder bij elk ding stil te staan. Bewaar foto's, brieven en sieraden voor het laatst, en doe die niet alleen." },
    { titel: "Verkoop of verdeel nog niets als je twijfelt over de erfenis", tekst: "Neem je spullen voor jezelf mee of verkoop je ze, dan heb je de erfenis volgens de wet meestal aanvaard. Ook de schulden. Spullen tijdelijk veilig opslaan mag wel. Vraag bij twijfel eerst een notaris.", bron: BRON.erfenis },
    { titel: "Werk met vier hoeken: houden, weggeven, verkopen, weg", tekst: "Plak op elke hoek een groot vel papier. Weet je iets niet binnen een minuut, leg het dan in een vijfde doos met de datum erop. Die doos bekijk je pas als de rest klaar is." },
  ],
  geld: [
    { titel: "Zet sparen op de dag dat je loon binnenkomt", tekst: "Laat een vast bedrag meteen automatisch naar je spaarrekening gaan. Wat je niet ziet staan, geef je minder snel uit. Begin klein: het bedrag mag later omhoog." },
    { titel: "Bewaar je papieren vijf jaar", tekst: "Als particulier ben je niet verplicht je administratie te bewaren. Toch is vijf jaar verstandig, want zo lang kan de Belastingdienst nog geld terugvragen. Dan heb je het bewijs bij de hand.", bron: BRON.bewaren },
    { titel: "Bel bij geldzorgen voordat de tweede brief komt", tekst: "Hoe eerder je belt, hoe meer er te regelen valt. Vraag het bedrijf om een betalingsregeling. Wil je eerst met iemand praten die niets van je moet hebben? Geldfit helpt gratis.", bron: BRON.geldfit },
  ],
  "vriendschap-en-liefde": [
    { titel: "Vraag eerst: wil je raad, of wil je dat ik luister?", tekst: "Veel gesprekken lopen mis omdat de een een oplossing geeft terwijl de ander alleen gehoord wil worden. Met deze ene vraag weet je het meteen." },
    { titel: "Zeg sorry zonder het woord 'maar'", tekst: "Alles wat na 'maar' komt, klinkt als een verdediging. Noem wat je deed, zeg dat het je spijt en vraag wat de ander nodig heeft. Uitleggen kan altijd nog." },
    { titel: "Maak van 'we moeten eens afspreken' meteen een datum", tekst: "Stuur twee dagen waarop je kunt. De ander hoeft alleen nog te kiezen. Lukt het niet vaak? Dan is een vaste avond per maand makkelijker dan steeds opnieuw plannen." },
  ],
  ondernemen: [
    { titel: "Zet altijd op papier wat er níet bij de prijs zit", tekst: "De meeste ruzies over een offerte gaan over iets waarvan de klant dacht dat het erbij hoorde. Schrijf op wat je doet, wat je niet doet en wat extra werk kost." },
    { titel: "Open een aparte rekening voor de belasting", tekst: "Zet bij elke betaling de btw en een deel voor de inkomstenbelasting meteen opzij. Dat geld is niet van jou, ook al staat het er. Vraag een boekhouder welk deel bij jou past." },
    { titel: "Bewaar je administratie zeven jaar", tekst: "Dat is verplicht voor ondernemers. Voor gegevens over een pand of ander onroerend goed is het zelfs tien jaar. Maak dus ook een reservekopie van je digitale bonnen en facturen.", bron: BRON.zakelijkBewaren },
  ],
  "huis-en-klussen": [
    { titel: "Huis van vóór 1994? Denk aan asbest voordat je breekt", tekst: "In die huizen is vaak asbest gebruikt, bijvoorbeeld in oude vloerbedekking of platen. Je ziet het er niet aan: alleen een laboratorium weet het zeker. Niet boren, zagen of breken, maar eerst laten onderzoeken.", bron: BRON.asbest },
    { titel: "Zoek de hoofdkraan op vóórdat er iets lekt", tekst: "Draai hem een keer dicht en weer open, en laat iedereen in huis zien waar hij zit. Doe hetzelfde met de meterkast. Het kost vijf minuten op een rustige dag." },
    { titel: "Maak foto's voordat je iets dichtmaakt", tekst: "Leg vast waar leidingen en balken lopen voordat het plafond of de wand erop gaat, met een rolmaat in beeld. Over een paar jaar weet je dan precies waar je veilig kunt boren." },
  ],
  leren: [
    { titel: "Sluit je boek en vertel wat je nog weet", tekst: "Jezelf overhoren werkt volgens onderzoek veel beter dan nog een keer lezen of strepen met een markeerstift. Wat je niet kunt navertellen, is precies wat je nog moet leren.", bron: BRON.leren },
    { titel: "Vier keer een half uur is beter dan één keer twee uur", tekst: "Verdeel het leren over meerdere dagen. Je vergeet tussendoor een beetje, en juist door het terug te halen blijft het hangen. Zet de momenten in je agenda, niet alleen het examen.", bron: BRON.leren },
    { titel: "Loop een dag mee voordat je een studie kiest", tekst: "Een open dag laat de mooiste kant zien. Vraag een student hoe een gewone dinsdag eruitziet, en iemand met het beroep wat er saai aan is. Daar leer je meer van dan van de folder." },
  ],
  onderweg: [
    { titel: "Controleer je paspoort als je boekt, niet als je inpakt", tekst: "In sommige landen moet je paspoort na je reis nog maanden geldig zijn. Kijk bij het reisadvies van je land wat je nodig hebt, en doe dat kort voor vertrek nog een keer.", bron: BRON.reis },
    { titel: "Stop één set kleren in je handbagage", tekst: "Samen met je medicijnen, oplader en tandenborstel. Raakt je koffer een dag zoek, dan is het vervelend in plaats van een ramp. Reis je samen, verdeel de kleren dan over beide koffers." },
    { titel: "Laat één ochtend leeg", tekst: "Plan niet elke dag vol. Er valt altijd iets tegen, zoals het weer of een gemiste trein. Met een lege ochtend haal je het in. Is alles goed gegaan, dan heb je tijd voor een rustig ontbijt." },
  ],
  verhuizen: [
    { titel: "Geef je verhuizing op tijd door aan de gemeente", tekst: "Dat kan vanaf vier weken voor je verhuizing tot uiterlijk vijf dagen erna. Je doet het bij de gemeente waar je gaat wonen. Verhuis je naar het buitenland, dan gelden andere regels.", bron: BRON.verhuizen },
    { titel: "Pak één doos die als laatste de wagen in gaat", tekst: "Koffie, bekers, wc-papier, opladers, beddengoed, medicijnen en een schaar. Schrijf er groot EERST op. Dan hoef je de eerste avond geen twintig dozen open te maken." },
    { titel: "Fotografeer de meterstanden én elke lege kamer", tekst: "Doe dat in het oude en in het nieuwe huis, op de dag van de sleutel. Het kost een paar minuten. Komt er later een vraag over het verbruik of een beschadiging, dan heb je bewijs." },
  ],
  "eerste-baan": [
    { titel: "Schrijf op je eerste dag de namen op", tekst: "Maak in de pauze een lijstje: naam, wat iemand doet en iets om het te onthouden. Niemand verwacht dat je alles meteen weet. Maar iedereen vindt het fijn als je de volgende dag de naam nog kent." },
    { titel: "Vraag bij een opdracht wanneer het goed is", tekst: "'Wanneer is dit klaar, en hoe ziet goed eruit?' Met die vraag voorkom je dat je iets twee keer moet doen. Het laat zien dat je meedenkt, niet dat je het niet snapt." },
    { titel: "Stel zelf ook een vraag bij je sollicitatie", tekst: "Bijvoorbeeld: 'Hoe ziet mijn eerste week eruit?' of 'Wat vinden mensen hier lastig?' Aan het antwoord merk je of de plek bij je past. Jij kiest ook." },
  ],
  werk: [
    { titel: "Zeg niet meteen ja, zeg wanneer je antwoord geeft", tekst: "'Ik kijk of het past en laat het je voor drie uur weten.' Zo win je tijd zonder nee te zeggen. Past het niet, vraag dan wat er in plaats daarvan mag blijven liggen." },
    { titel: "Begin een vergadering met wat er aan het eind besloten moet zijn", tekst: "Zet die ene zin bovenaan de uitnodiging. Kun je hem niet schrijven, dan is een bericht misschien genoeg. Eindig met wie wat doet, en voor wanneer." },
    { titel: "Zeg je baan pas op als je contract erbij ligt", tekst: "Met een vast contract is de opzegtermijn meestal een maand, en die gaat in op de eerste van de volgende maand. In je contract of cao kan iets anders staan. Opzeggen doe je schriftelijk.", bron: BRON.ontslag },
  ],
  opvoeden: [
    { titel: "Geef twee keuzes die allebei goed zijn", tekst: "'Wil je eerst tandenpoetsen of eerst je pyjama aan?' Je kind beslist mee, en het gaat toch naar bed. Dat werkt vaak beter dan een open vraag of een bevel." },
    { titel: "Praat met een puber naast elkaar, niet tegenover elkaar", tekst: "In de auto, tijdens het afwassen of met de hond. Niemand hoeft elkaar aan te kijken en stiltes zijn gewoon. Stel één vraag en wacht langer dan je prettig vindt." },
    { titel: "Doe elke avond dezelfde drie dingen", tekst: "Wassen, voorlezen, licht uit. Steeds in dezelfde volgorde en rond dezelfde tijd. Een kind weet dan wat er komt. Blijft slapen een probleem, vraag dan het consultatiebureau of de huisarts." },
  ],
  online: [
    { titel: "Belt de bank? Hang op en bel zelf terug", tekst: "Zoek het nummer zelf op, want het nummer op je scherm kan nep zijn. Je bank vraagt nooit om je pincode en laat je nooit geld overmaken naar een 'veilige' rekening. Ophangen is niet onbeleefd.", bron: BRON.nepbank },
    { titel: "Beveilig eerst je e-mail", tekst: "Wie in je mail komt, kan bijna al je andere wachtwoorden opnieuw instellen. Geef je mail dus een eigen, lang wachtwoord en zet inloggen in twee stappen aan. Een wachtwoordmanager onthoudt de rest.", bron: BRON.inloggen },
    { titel: "Bewaar je foto's op meer dan één plek", tekst: "Bijvoorbeeld op je telefoon, in een online opslag en op een losse schijf bij iemand anders thuis. Kijk een keer per jaar of je ze ook echt kunt openen. Dan pas heb je een reservekopie." },
  ],
  "opnieuw-beginnen": [
    { titel: "Maak de eerste stap zo klein dat hij bijna niet telt", tekst: "Eén telefoontje, één la, één rondje buiten. Op een zware dag is dat genoeg. Schrijf 's avonds op wat wél lukte, ook als het weinig lijkt." },
    { titel: "Vraag om iets wat mensen echt kunnen doen", tekst: "Veel mensen zeggen: 'Laat maar weten als ik iets kan doen.' Geef ze iets concreets: dinsdag koken, meegaan naar een afspraak of elke zondag even bellen. De meesten zijn daar blij mee." },
    { titel: "Stel grote besluiten uit als dat kan", tekst: "Vlak na een verlies of een breuk voelt alles dringend. Maak twee lijstjes: wat moet deze week, en wat kan wachten. De tweede lijst is meestal langer. Wordt het te zwaar, praat dan met je huisarts." },
  ],
};

/** Vragen die vaak spelen, met een antwoord van Allesis. */
export const VOORBEELD_VRAGEN: { vraag: string; antwoord: string; thema: string; bron?: Bron }[] = [
  { thema: "huis-leegruimen", vraag: "Mag ik al spullen uit het huis halen als de erfenis nog niet geregeld is?", antwoord: "Tijdelijk opslaan om ze veilig te bewaren mag. Houd je ze zelf of verkoop je ze, dan heb je de erfenis volgens de wet meestal aanvaard, met de schulden erbij. Vraag het bij twijfel eerst aan een notaris.", bron: BRON.erfenis },
  { thema: "huis-leegruimen", vraag: "Hoe verdeel je spullen zonder ruzie?", antwoord: "Laat iedereen eerst apart opschrijven wat belangrijk is, en waarom. Vaak willen mensen verschillende dingen. Willen twee mensen hetzelfde, kies dan om de beurt en loot wie begint. Spreek dat af voordat je het huis in gaat." },
  { thema: "verhuizen", vraag: "Wanneer moet de gemeente weten dat ik verhuis?", antwoord: "Vanaf vier weken voor de verhuizing tot uiterlijk vijf dagen erna. Je geeft het door bij de gemeente waar je gaat wonen.", bron: BRON.verhuizen },
  { thema: "online", vraag: "Hoe weet ik of ik echt mijn bank aan de telefoon heb?", antwoord: "Dat kun je aan het nummer niet zien. Hang op, zoek zelf het nummer van je bank op en bel terug. Een echte medewerker vindt dat nooit erg.", bron: BRON.nepbank },
  { thema: "leren", vraag: "Helpt het om alles nog een keer door te lezen?", antwoord: "Minder dan je denkt. Jezelf overhoren en het leren over meerdere dagen verdelen werken volgens onderzoek beter.", bron: BRON.leren },
  { thema: "werk", vraag: "Hoe lang van tevoren moet ik mijn baan opzeggen?", antwoord: "Bij een vast contract meestal een maand, gerekend vanaf de eerste van de volgende maand. Kijk altijd eerst in je contract of cao. Opzeggen doe je schriftelijk.", bron: BRON.ontslag },
];

/** Verzonnen voorbeelden bij het schrijven, om te laten zien hoe kort en gewoon het mag zijn. Zo staan ze ook op het scherm. */
export const SCHRIJFVOORBEELD: Partial<Record<Soort, string>> = {
  verhaal: "Het huis van mijn tante moest in drie weken leeg. Ik begon op zolder, en dat was een vergissing: daar stonden alle fotoalbums. Na twee dagen zat ik nog steeds te bladeren.\n\nToen zijn we opnieuw begonnen in de keuken. Dat ging wel snel. De albums namen we mee in één doos, en die hebben we later samen bekeken.\n\nIk zou nu altijd beginnen waar geen herinneringen liggen.",
  brief: "Lieve ik van achttien,\n\nJe denkt dat iedereen al weet wat hij wil. Dat is niet zo. De meesten doen alsof, net als jij.\n\nKies gerust iets en verander later van gedachten. Dat is geen verloren tijd. En bel oma wat vaker.",
  wijsheid: "De situatie: ik kocht mijn eerste tweedehands auto en had haast.\nWat er misging: ik keek alleen naar de prijs en de kleur.\nWat ik leerde: de reparaties kostten meer dan ik had bespaard.\nMijn tip: neem iemand mee die verstand van auto's heeft, en slaap er een nacht over.",
  ingesproken: "Nou, wat ik geleerd heb van twintig jaar in hetzelfde huis: doe die dakgoot elk najaar. Het is een rotklus van een uurtje. Maar één keer overslaan, en het water liep bij ons langs de muur naar binnen.",
  vraag: "Mijn vader gaat kleiner wonen en kan van niets afscheid nemen. Hoe hielpen jullie iemand kiezen, zonder steeds te duwen?",
  antwoord: "Bij ons hielp het om te vragen wat mee mócht, in plaats van wat weg moest. We tekenden de nieuwe kamer op papier. Toen zag ze zelf dat er drie kasten pasten en geen zeven.",
};

/** Van elk opgegeven onderwerp de eerste tip. Voor de startpagina. */
export const keuzeVoorbeelden = (slugs: string[]) => slugs.flatMap((s) => (VOORBEELDEN[s]?.[0] ? [{ ...VOORBEELDEN[s][0], thema: s }] : []));
