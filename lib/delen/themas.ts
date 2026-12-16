export type Thema = {
  slug: string;
  naam: string;
  /** Voor in een zin: "tips over …" */
  over: string;
  /** Maandthema in deze maand (1 = januari). Het hoofdonderwerp heeft er geen: dat staat altijd vooraan. */
  maand?: number;
  kort: string;
  vraag: string;
  inleiding: string[];
  /** Zinnen waar je op kunt tikken om te beginnen. */
  starters: [string, string, string];
  /** Doel voor "samen verzamelen". Wordt alleen getoond met het echte aantal erbij. */
  doel: number;
  /** Vaste vragen voor het hele verhaal, met het kopje dat boven het antwoord komt. Precies vier. */
  stappen?: { kop: string; vraag: string }[];
  /** Dingen die iemand moet weten voordat hij begint. */
  letOp?: string[];
  /** Een betaalde dienst van Allesis die hierbij past. Staat los van het delen, en dat zeggen we erbij. */
  dienst?: { kop: string; tekst: string; pad: string; knop: string };
};

/** Het onderwerp waar we mee beginnen. Staat vooraan op /delen. */
export const HOOFDTHEMA = "huis-leegruimen";

export const THEMAS: Thema[] = [
  {
    slug: HOOFDTHEMA, naam: "Een huis leegruimen", over: "een huis leegruimen", doel: 100,
    kort: "Na een overlijden, een verhuizing of een verkoop",
    vraag: "Wat had je willen weten voordat je een huis leegruimde?",
    inleiding: [
      "Een heel huis leegmaken doe je meestal maar een of twee keer, en vaak op een moment dat je hoofd er niet naar staat. Waar begin je, wat bewaar je, en wie haalt die kast van drie hoog naar beneden?",
      "Op deze pagina verzamelen we hoe anderen het aanpakten, hoeveel tijd het kostte en wat ze nu anders zouden doen.",
    ],
    starters: ["Begin met ", "Gooi nooit meteen weg: ", "Wat veel meer tijd kostte dan ik dacht: "],
    stappen: [
      { kop: "De situatie", vraag: "Wat moest er leeg, en wat maakte het lastig?" },
      { kop: "De aanpak", vraag: "Waar begon je, en hoe koos je wat weg mocht?" },
      { kop: "Tijd en kosten", vraag: "Hoeveel tijd en geld kostte het ongeveer?" },
      { kop: "Wat ik nu anders zou doen", vraag: "Wat zou je nu anders doen?" },
    ],
    letOp: [
      "Gaat het om een erfenis en heb je nog niet besloten of je die aanvaardt? Vraag een notaris wat je al mag doen, voordat je spullen verkoopt, weggeeft of meeneemt.",
      "Leg papieren, sleutels en foto's eerst apart. Die kun je later altijd nog weggooien.",
      "Schrijf je er hier over, noem dan geen namen of adressen. Ook niet die van familie of van een bedrijf.",
    ],
    dienst: { kop: "Lukt het niet alleen?", tekst: "Allesis verzorgt ook woningontruimingen, in Amsterdam en omgeving. Dat is een betaalde dienst en staat los van wat je hier deelt.", pad: "/dienstverlening", knop: "Bekijk de ontruiming" },
  },
  {
    slug: "geld", naam: "Geld: wat niemand je leert", over: "geld", maand: 1, doel: 100,
    kort: "Sparen, uitgeven, schulden en spijt",
    vraag: "Wat had iemand jou eerder over geld moeten vertellen?",
    inleiding: [
      "Op school leer je rekenen, maar zelden hoe je een aanslag leest, wat je met je eerste loon doet of hoe je zegt dat iets te duur voor je is. Dat leer je meestal door het een keer verkeerd te doen.",
      "Hier staan ervaringen van mensen die dat al hebben gedaan. Het is geen financieel advies. Wel precies het soort praktijkkennis dat je anders pas achteraf hoort.",
    ],
    starters: ["Ik wou dat ik eerder wist dat ", "Geef nooit geld uit aan ", "Wat mij echt hielp met sparen: "],
  },
  {
    slug: "vriendschap-en-liefde", naam: "Vriendschap en liefde", over: "vriendschap en liefde", maand: 2, doel: 100,
    kort: "Samen zijn, ruzie maken en het goedmaken",
    vraag: "Wat leerde je over mensen waar je van houdt?",
    inleiding: [
      "Niemand krijgt een handleiding bij een vriendschap of relatie. Toch weten veel mensen precies welk gesprek ze eerder hadden moeten voeren, of waarom het bij hen al dertig jaar goed gaat.",
      "Deel wat jij ontdekte. Houd het bij jezelf en noem geen namen, dan blijft het ook voor de ander prettig.",
    ],
    starters: ["Een goed gesprek begint bij mij met ", "Na een ruzie helpt het om ", "Ik herken een echte vriend aan "],
  },
  {
    slug: "ondernemen", naam: "Voor jezelf beginnen", over: "ondernemen", maand: 3, doel: 100,
    kort: "De eerste klant, de eerste fout, de eerste factuur",
    vraag: "Wat zou je een startende ondernemer vertellen?",
    inleiding: [
      "Over ondernemen wordt veel geschreven door mensen die er een cursus over verkopen. Hier gaat het over de praktijk: de offerte die te laag was, de klant die niet betaalde, het moment waarop het wél ging lopen.",
      "Schrijf over wat jij meemaakte. Noem geen klanten of bedrijven bij naam.",
    ],
    starters: ["Mijn eerste klant kwam via ", "Reken in het begin nooit op ", "Zet dit altijd op papier: "],
  },
  {
    slug: "huis-en-klussen", naam: "Huis en klussen", over: "huis en klussen", maand: 4, doel: 100,
    kort: "Verbouwen, huren, kopen en repareren",
    vraag: "Welke klus zou je nu heel anders aanpakken?",
    inleiding: [
      "Elk huis heeft een verhaal over een muur die tegenviel. Handige mensen weten welke klus je zelf kunt doen en wanneer je beter iemand belt. De rest leert het halverwege, met de kraan open.",
      "Deel wat je weet over klussen, huren, kopen of buren. Twijfel je over gas, stroom of dragende muren, schakel dan een vakman in.",
    ],
    starters: ["Voordat je begint met verven: ", "Bij een bezichtiging let ik op ", "Koop nooit goedkoop: "],
  },
  {
    slug: "leren", naam: "Leren en studeren", over: "leren en studeren", maand: 5, doel: 100,
    kort: "Examens, studiekeuze en op latere leeftijd leren",
    vraag: "Hoe heb jij echt iets leren onthouden?",
    inleiding: [
      "Sommige mensen leren met kaartjes, anderen door het aan een ander uit te leggen. En veel mensen ontdekken pas na hun studie hoe leren voor hen werkt.",
      "Hier verzamelen we wat werkte: voor examens, voor een studiekeuze en voor wie na jaren weer begint.",
    ],
    starters: ["Voor een examen deed ik altijd ", "Een studie kiezen werd makkelijker toen ", "Ik onthoud iets pas als "],
  },
  {
    slug: "onderweg", naam: "Onderweg", over: "reizen", maand: 6, doel: 100,
    kort: "Vakantie, verre reizen en wat er misging",
    vraag: "Welke reisles leerde je op de harde manier?",
    inleiding: [
      "De mooiste reisverhalen beginnen vaak met iets dat fout ging. Een gemiste trein, een koffer in het verkeerde land, een hotel dat alleen op de foto bestond.",
      "Deel wat je ervan leerde, zodat een ander met dezelfde trein wél op tijd is.",
    ],
    starters: ["Ik ga nooit meer op reis zonder ", "Wat op vakantie altijd tegenvalt: ", "De beste reistip die ik kreeg: "],
  },
  {
    slug: "verhuizen", naam: "Verhuizen en emigreren", over: "verhuizen", maand: 7, doel: 100,
    kort: "Van de andere kant van de straat tot de andere kant van de wereld",
    vraag: "Wat had je willen weten vóór je verhuizing?",
    inleiding: [
      "Verhuizen is meer dan dozen. Het is afscheid nemen, opnieuw de supermarkt vinden en ontdekken welke spullen je nooit had hoeven meenemen.",
      "Of je nu twee straten verder ging of naar een ander land: jouw ervaring scheelt een ander tijd. Regels verschillen per land en veranderen, dus check die altijd bij de officiële bron.",
    ],
    starters: ["Begin bij een verhuizing altijd met ", "Wat ik niet had hoeven meenemen: ", "Je voelt je pas thuis als "],
  },
  {
    slug: "eerste-baan", naam: "Mijn eerste baan", over: "de eerste baan", maand: 8, doel: 100,
    kort: "Bijbaantjes, sollicitaties en de eerste werkdag",
    vraag: "Wat leerde je eerste baan je?",
    inleiding: [
      "Vakken vullen, kranten lopen, afwassen. Voor veel mensen begon werken met iets waar ze nu nog verhalen over vertellen, en waar ze meer leerden dan ze toen doorhadden.",
      "Wat zou je iemand vertellen die morgen voor het eerst begint? Noem het soort werk, niet de werkgever.",
    ],
    starters: ["Op je eerste werkdag: ", "Van mijn eerste baan leerde ik ", "In een sollicitatie zeg ik altijd "],
  },
  {
    slug: "werk", naam: "Werk en collega's", over: "werk", maand: 9, doel: 100,
    kort: "Vergaderen, grenzen stellen en weggaan",
    vraag: "Welke les over werk had je liever eerder geleerd?",
    inleiding: [
      "Hoe vraag je om meer salaris, wanneer zeg je nee en hoe weet je dat het tijd is om te gaan? Het staat in geen enkel functieprofiel.",
      "Deel wat jij leerde van goede en minder goede dagen. Zonder namen van collega's of bedrijven.",
    ],
    starters: ["Nee zeggen lukt mij door ", "Een goede leidinggevende ", "Ik wist dat het tijd was om te gaan toen "],
  },
  {
    slug: "opvoeden", naam: "Kinderen opvoeden", over: "opvoeden", maand: 10, doel: 100,
    kort: "Slapen, schermtijd, pubers en loslaten",
    vraag: "Wat werkte bij jullie thuis echt?",
    inleiding: [
      "Iedereen heeft er een mening over, vooral mensen zonder kinderen. Wat écht helpt, hoor je van ouders die er middenin zitten of er net uit zijn.",
      "Deel wat bij jullie werkte. Laat namen, scholen en herkenbare details van je kind weg: het kan er later zelf over beslissen.",
    ],
    starters: ["Wat bij ons eindelijk werkte: ", "Met een puber helpt het om ", "Ik maakte me te druk over "],
  },
  {
    slug: "online", naam: "Slim op internet", over: "internet", maand: 11, doel: 100,
    kort: "Oplichting, wachtwoorden, apps en uitstaan",
    vraag: "Welke digitale les leerde je door schade en schande?",
    inleiding: [
      "Het berichtje van de bank dat niet van de bank was. De foto's die weg waren omdat er geen back-up bestond. Het account met overal hetzelfde wachtwoord.",
      "Vertel wat er gebeurde en wat je sindsdien anders doet. Dat helpt beter dan de zoveelste waarschuwing in hoofdletters.",
    ],
    starters: ["Ik trapte bijna in ", "Sinds dat ik dit doe, slaap ik beter: ", "Leg je ouders uit dat "],
  },
  {
    slug: "opnieuw-beginnen", naam: "Opnieuw beginnen", over: "opnieuw beginnen", maand: 12, doel: 100,
    kort: "Na verlies, een breuk, ontslag of een verkeerde keuze",
    vraag: "Wat hielp jou om weer verder te gaan?",
    inleiding: [
      "Soms loopt het leven anders dan je had bedacht. Opnieuw beginnen gaat zelden in één keer, en vaak helpt juist iets kleins: een wandeling, een lijstje, iemand die bleef bellen.",
      "Deel wat jou verder hielp. Zit je er nu middenin en is het zwaar? Praten kan altijd via 113 (bel 113 of 0800-0113) of MIND Korrelatie (mind.nl).",
    ],
    starters: ["De eerste stap was voor mij ", "Wat anderen zeiden dat echt hielp: ", "Ik dacht dat het nooit meer goed kwam, tot "],
  },
];

export const THEMA_SLUGS = THEMAS.map((t) => t.slug);
export const themaVan = (slug: string) => THEMAS.find((t) => t.slug === slug);

/** Datum in Nederland als [jaar, maand, dag], los van de tijdzone van de server. */
export function nederlandseDatum(nu = new Date()): [number, number, number] {
  const d = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Amsterdam", year: "numeric", month: "2-digit", day: "2-digit" }).format(nu);
  return d.split("-").map(Number) as [number, number, number];
}

export function themaVanDeMaand(nu = new Date()): Thema {
  const [, maand] = nederlandseDatum(nu);
  return THEMAS.find((t) => t.maand === maand)!;
}

/** Vraag van de dag. Kort, en te beantwoorden in één tip. */
export const DAGVRAGEN: { vraag: string; thema: string }[] = [
  { vraag: "Waar begin je als een heel huis leeg moet?", thema: HOOFDTHEMA },
  { vraag: "Wat is het beste advies dat je ooit negeerde?", thema: "opnieuw-beginnen" },
  { vraag: "Welke aankoop was achteraf elke euro waard?", thema: "geld" },
  { vraag: "Wat vertel je iemand op de eerste werkdag?", thema: "eerste-baan" },
  { vraag: "Hoe maak jij het goed na een ruzie?", thema: "vriendschap-en-liefde" },
  { vraag: "Welke klus doe je nooit meer zelf?", thema: "huis-en-klussen" },
  { vraag: "Wat neem je altijd mee op reis, en waarom?", thema: "onderweg" },
  { vraag: "Wat gooide je bij het opruimen te snel weg?", thema: HOOFDTHEMA },
  { vraag: "Waar maakte je je als ouder veel te druk over?", thema: "opvoeden" },
  { vraag: "Hoe zeg je nee zonder gedoe?", thema: "werk" },
  { vraag: "Welke digitale valkuil zag je net op tijd?", thema: "online" },
  { vraag: "Wat had je niet hoeven meeverhuizen?", thema: "verhuizen" },
  { vraag: "Hoe leerde je iets dat maar niet wilde lukken?", thema: "leren" },
  { vraag: "Wat zou je vandaag anders doen in je eerste jaar als ondernemer?", thema: "ondernemen" },
  { vraag: "Hoe verdeel je spullen in de familie zonder ruzie?", thema: HOOFDTHEMA },
  { vraag: "Welke kleine gewoonte leverde je het meeste op?", thema: "geld" },
  { vraag: "Wat zei iemand ooit tegen je dat je nog steeds helpt?", thema: "opnieuw-beginnen" },
  { vraag: "Waaraan merk je dat een vriendschap echt is?", thema: "vriendschap-en-liefde" },
  { vraag: "Welke vraag moet je bij een sollicitatie altijd zelf stellen?", thema: "eerste-baan" },
  { vraag: "Waar kijk jij als eerste naar bij een bezichtiging?", thema: "huis-en-klussen" },
  { vraag: "Wat ging er mis op reis, en wat leerde je ervan?", thema: "onderweg" },
  { vraag: "Welke papieren bewaar je altijd als je een huis leegruimt?", thema: HOOFDTHEMA },
  { vraag: "Wat werkt bij kinderen die niet willen slapen?", thema: "opvoeden" },
  { vraag: "Hoe houd jij een vergadering kort?", thema: "werk" },
  { vraag: "Hoe bewaar jij je foto's zodat je ze nooit kwijtraakt?", thema: "online" },
  { vraag: "Wanneer voelde een nieuwe plek voor het eerst als thuis?", thema: "verhuizen" },
  { vraag: "Wat had je willen weten voor je studiekeuze?", thema: "leren" },
  { vraag: "Welke klant had je beter kunnen weigeren, en waaraan zag je dat?", thema: "ondernemen" },
  { vraag: "Wat doe je met spullen waar niemand plek voor heeft?", thema: HOOFDTHEMA },
  { vraag: "Waar geef je bewust geen geld meer aan uit?", thema: "geld" },
  { vraag: "Wat hielp je op een dag dat niets meezat?", thema: "opnieuw-beginnen" },
  { vraag: "Hoe blijf je bevriend met iemand die ver weg woont?", thema: "vriendschap-en-liefde" },
  { vraag: "Wat leerde je van je slechtste bijbaantje?", thema: "eerste-baan" },
  { vraag: "Welk gereedschap zou iedereen in huis moeten hebben?", thema: "huis-en-klussen" },
  { vraag: "Welke plek viel mee terwijl je er niets van verwachtte?", thema: "onderweg" },
  { vraag: "Wat kostte bij het leegruimen van een huis meer tijd dan je dacht?", thema: HOOFDTHEMA },
  { vraag: "Hoe praat je met een puber die niet wil praten?", thema: "opvoeden" },
  { vraag: "Wanneer wist je dat je van baan moest wisselen?", thema: "werk" },
  { vraag: "Wat leg jij je ouders uit over internet?", thema: "online" },
  { vraag: "Wat regel je als allereerste bij een verhuizing?", thema: "verhuizen" },
  { vraag: "Wat leerde je pas toen je het aan iemand anders uitlegde?", thema: "leren" },
  { vraag: "Wat kostte als ondernemer meer tijd dan je dacht?", thema: "ondernemen" },
  { vraag: "Welke fout was achteraf een cadeautje?", thema: "opnieuw-beginnen" },
];

export function vraagVanDeDag(nu = new Date()) {
  const [j, m, d] = nederlandseDatum(nu);
  const dag = Math.floor(Date.UTC(j, m - 1, d) / 86_400_000);
  return DAGVRAGEN[dag % DAGVRAGEN.length];
}
