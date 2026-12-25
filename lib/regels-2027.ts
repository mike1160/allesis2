import type { FaqItem } from "@/lib/json-ld";
import { VOLGORDE } from "@/lib/regel-paden";

/**
 * Regels voor 2027 per branche, op /regels-2027/[slug]. Gecontroleerd op 25 december 2026.
 * Zet hier alleen iets neer met een bron. Is iets nog geen wet, geef dat dan aan met status "plan".
 */
export const REGELS_BIJGEWERKT = "2026-12-25";

export type Status = "vast" | "plan";
export type RegelBranche = {
  slug: "zonnepanelen" | "uitzendbureau" | "schoonmaak" | "transport" | "kinderopvang" | "rijschool";
  naam: string;
  meervoud: string;
  title: string;
  description: string;
  h1: string;
  /** Kort, citeerbaar antwoord. */
  kort: string;
  let_op?: string;
  /** Laatste dag waarop let_op getoond wordt (jjjj-mm-dd). */
  let_op_tot?: string;
  kalender: { wanneer: string; datum: string; titel: string; tekst: string; status: Status }[];
  checklist: string[];
  hulp: { titel: string; tekst: string }[];
  faq: FaqItem[];
  bronnen: { naam: string; url: string }[];
  /** Bestaande branchepagina op allesis.nl. */
  meer?: { href: string; label: string };
};

const LIJST: RegelBranche[] = [
  {
    slug: "rijschool",
    naam: "Rijschool",
    meervoud: "rijscholen",
    title: "Regels voor rijscholen in 2027: wat verandert er?",
    description: "Vanaf 1 april 2027 logt u bij het CBR alleen nog in met eHerkenning. Lees wat er in 2027 verandert voor rijscholen, wat nog geen wet is en hoe u zich voorbereidt.",
    h1: "Rijscholen in 2027: dit verandert er",
    kort: "Voor rijscholen is één verandering in 2027 zeker: vanaf 1 april 2027 logt u bij het CBR alleen nog in met eHerkenning, minimaal niveau 3. De strengere eisen voor rijinstructeurs zijn nog een plan en gelden nog niet.",
    kalender: [
      { wanneer: "Uiterlijk 1 februari 2027", datum: "2027-02-01", titel: "Uitleg over artikel 8 van de WRM", tekst: "Volgens vakblad RijschoolPro komt er uiterlijk op deze datum meer duidelijkheid over artikel 8 van de Wet rijonderricht motorrijtuigen.", status: "plan" },
      { wanneer: "Tot en met 31 maart 2027", datum: "2027-03-31", titel: "Laatste dag van TOP internet", tekst: "Tot deze dag werkt uw bestaande gebruikersnaam en wachtwoord bij het CBR nog.", status: "vast" },
      { wanneer: "Vanaf 1 april 2027", datum: "2027-04-01", titel: "CBR alleen nog met eHerkenning", tekst: "U komt alleen nog in het Opleidersportaal met eHerkenning, minimaal niveau 3 (EH3). Het middel is persoonlijk: iedereen die inlogt heeft een eigen eHerkenning nodig.", status: "vast" },
      { wanneer: "In de loop van 2027", datum: "2027-12-31", titel: "Wetsvoorstel voor beter rijonderwijs", tekst: "Het ministerie werkt het voorstel verder uit en legt het voor aan het publiek. Plannen zijn onder meer een opleiding bij een erkend instituut en elke vijf jaar een theorie- en praktijkexamen voor instructeurs. De Tweede en Eerste Kamer moeten nog beslissen.", status: "plan" },
    ],
    checklist: [
      "Ik heb eHerkenning niveau 3 aangevraagd bij een erkende leverancier",
      "Iedere collega die bij het CBR inlogt, heeft een eigen eHerkenning",
      "Mijn planning- of lessoftware werkt met het nieuwe Opleidersportaal van het CBR",
      "Mijn lespakketten en prijzen staan duidelijk op mijn website",
      "Leerlingen kunnen online een proefles aanvragen",
      "Mijn website heeft een privacyverklaring en een beveiligd formulier",
    ],
    hulp: [
      { titel: "Proefles in drie tikken", tekst: "Leerlingen kiezen online een dag en tijd. U krijgt de aanvraag direct binnen." },
      { titel: "Inzicht in de les", tekst: "Leerling, instructeur en eigenaar zien elk hun eigen scherm, met de voortgang per onderdeel." },
      { titel: "Gevonden in uw plaats", tekst: "Eigen pagina's voor schakel, automaat en spoedcursus, met uw plaatsnaam erin." },
      { titel: "Uitleg die vertrouwen geeft", tekst: "Een heldere pagina over uw instructeurs, werkwijze en prijzen. Komen er nieuwe eisen, dan passen we de tekst aan." },
    ],
    faq: [
      { question: "Moet een rijinstructeur in 2027 opnieuw examen doen?", answer: "Nee, niet door een nieuwe wet. Er is een plan voor een examen om de vijf jaar, maar daar moeten de Tweede en Eerste Kamer nog over beslissen. Een ingangsdatum is er niet. De bestaande regels voor uw WRM-certificaat blijven gelden." },
      { question: "Wanneer moet mijn rijschool eHerkenning hebben?", answer: "Vanaf 1 april 2027 komt u bij het CBR alleen nog binnen met eHerkenning niveau 3 of hoger. Vraag het op tijd aan, want de leverancier controleert uw aanvraag eerst." },
      { question: "Regelt Allesis de eHerkenning voor mij?", answer: "Nee. eHerkenning is persoonlijk en vraagt u zelf aan bij een erkende leverancier. Wij bouwen uw website en uw online aanvragen." },
    ],
    bronnen: [
      { naam: "CBR: inloggen met eHerkenning", url: "https://www.cbr.nl/nl/inloggen-met-eherkenning" },
      { naam: "Ondernemersplein: nieuwe regels voor rijinstructeurs en rijexamens", url: "https://ondernemersplein.overheid.nl/wetswijzigingen/nieuwe-regels-voor-rijinstructeurs-en-rijexamens/" },
      { naam: "RijschoolPro", url: "https://www.rijschoolpro.nl/" },
      { naam: "Rijloket: rijinstructeur worden", url: "https://rijloket.nl/voor-rijscholen/rijinstructeur-worden" },
    ],
    meer: { href: "/rijschool", label: "Alles over websites voor rijscholen" },
  },
  {
    slug: "uitzendbureau",
    naam: "Uitzendbureau",
    meervoud: "uitzendbureaus",
    title: "Wtta 2027 voor uitzendbureaus: regels, data en eisen",
    description: "De Wtta geldt vanaf 1 januari 2027. Aanmelden voor de overgangsregeling kan tot en met 31 december 2026. Alle data, eisen en een checklist voor uitzendbureaus.",
    h1: "Uitzendbureaus en de Wtta: dit moet u in 2027 regelen",
    kort: "Vanaf 1 januari 2027 geldt de Wtta: wie personeel uitleent, heeft een toelating nodig. U vraagt die aan tussen 1 mei en 30 juni 2027. Vanaf 1 januari 2028 controleert de Arbeidsinspectie en mag u zonder toelating of overgangsregeling geen personeel meer uitlenen.",
    let_op: "Aanmelden voor de overgangsregeling kan tot en met 31 december 2026, op toelatinguitleenmarkt.nl. Twijfelt u of de wet voor u geldt? De toezichthouder raadt aan u dan toch aan te melden.",
    let_op_tot: "2026-12-31",
    kalender: [
      { wanneer: "Tot en met 31 december 2026", datum: "2026-12-31", titel: "Aanmelden voor de overgangsregeling", tekst: "Met de overgangsregeling mag u personeel blijven uitlenen tot de Nederlandse Autoriteit Uitleenmarkt (NAU) over uw aanvraag beslist. Aanmelden is nog geen aanvraag: die volgt in mei of juni.", status: "vast" },
      { wanneer: "1 januari 2027", datum: "2027-01-01", titel: "De Wtta gaat in", tekst: "Het eerste jaar is een overgangsjaar. Er wordt dan nog niet gecontroleerd of u een toelating heeft.", status: "vast" },
      { wanneer: "1 mei tot en met 30 juni 2027", datum: "2027-06-30", titel: "Toelating aanvragen", tekst: "U levert onder meer een VOG en een inspectierapport aan. Ook hoort er een waarborgsom van € 100.000 bij. Na vier jaar goed gedrag krijgt u die terug.", status: "vast" },
      { wanneer: "Vanaf 1 juli 2027", datum: "2027-07-01", titel: "Het openbare register opent", tekst: "De NAU begint met beoordelen. Opdrachtgevers kunnen opzoeken of u bent toegelaten, ontheffing heeft of onder de overgangsregeling valt.", status: "vast" },
      { wanneer: "Vanaf 1 januari 2028", datum: "2028-01-01", titel: "Controle en boetes", tekst: "Wie zonder toelating uitleent, krijgt een boete. Die boete geldt ook voor het bedrijf dat het personeel inhuurt.", status: "vast" },
    ],
    checklist: [
      "Ik ben vóór 1 januari 2027 aangemeld voor de overgangsregeling",
      "Mijn VOG is geregeld (voor mijzelf of voor de bv)",
      "Ik heb een afspraak voor het inspectierapport",
      "Ik weet of ik de waarborgsom van € 100.000 moet betalen of een uitzondering kan krijgen",
      "Mijn uitzendkrachten verdienen ongeveer hetzelfde als vast personeel bij de opdrachtgever",
      "Op mijn website staat hoe het met onze toelating zit",
    ],
    hulp: [
      { titel: "Een pagina over uw toelating", tekst: "Opdrachtgevers gaan ernaar vragen. Op uw site zien zij meteen uw status, uw keurmerken en een link naar het register." },
      { titel: "Vacatures die u zelf plaatst", tekst: "Met uurloon, plaats en diensten. Kandidaten reageren vanaf hun telefoon, zonder account." },
      { titel: "Drie schermen, één systeem", tekst: "Kandidaat, bureau en opdrachtgever zien elk wat voor hen telt." },
      { titel: "Zorgvuldig met gegevens", tekst: "Het formulier vraagt alleen wat u in de eerste stap nodig heeft, dus geen kopie van een paspoort." },
    ],
    faq: [
      { question: "Wat gebeurt er als ik mij niet heb aangemeld voor de overgangsregeling?", answer: "Dan kunt u nog steeds van 1 mei tot en met 30 juni 2027 een toelating aanvragen. U mist wel de zekerheid dat u vanaf 1 januari 2028 mag doorwerken zolang de NAU uw aanvraag nog bekijkt. Vraag bij de NAU na wat dit voor u betekent." },
      { question: "Moet ieder uitzendbureau € 100.000 waarborgsom betalen?", answer: "Dat is de hoofdregel, maar er zijn uitzonderingen. Volgens de KVK hoeft u soms geen waarborg te betalen als uw bedrijf al vier jaar staat ingeschreven en u met een schone verklaring van de Belastingdienst laat zien dat u altijd op tijd en genoeg belasting betaalde." },
      { question: "Geldt de Wtta ook voor detacheerders?", answer: "Ja, de wet geldt voor bedrijven die personeel uitlenen, ook als zij zichzelf geen uitzendbureau noemen. Er zijn uitzonderingen, zoals uitlenen binnen hetzelfde bedrijf. De NAU heeft een beslisboom op haar website." },
      { question: "Kan Allesis de toelating voor mij aanvragen?", answer: "Nee. De aanvraag doet u zelf bij de NAU, eventueel met uw accountant of jurist. Wij zorgen dat uw website klopt met uw nieuwe status en dat kandidaten en opdrachtgevers u vinden." },
    ],
    bronnen: [
      { naam: "Toelating uitleenmarkt (NAU)", url: "https://toelatinguitleenmarkt.nl/" },
      { naam: "KVK: strengere regels voor uitzendbureaus en andere uitleners", url: "https://www.kvk.nl/wetten-en-regels/wtta-strengere-regels-voor-uitzendbureaus-en-andere-uitleners/" },
      { naam: "Rijksoverheid: aanpak misstanden bij uitleners", url: "https://www.rijksoverheid.nl/themas/werk/hervormingen-arbeidsmarkt/aanpak-missstanden-bij-uitzendbureaus-en-andere-uitleners" },
    ],
  },
  {
    slug: "schoonmaak",
    naam: "Schoonmaakbedrijf",
    meervoud: "schoonmaakbedrijven",
    title: "Cao schoonmaak 2027: wat verandert er voor uw bedrijf?",
    description: "Per 1 januari 2027 stijgen de lonen in de schoonmaak met 3,1% en krijgt iedere schoonmaker reiskosten. Alle wijzigingen, een checklist en tips voor uw tarieven.",
    h1: "Schoonmaakbedrijven in 2027: hogere lonen, reiskosten voor iedereen",
    kort: "Valt u onder de cao Schoonmaak, dan stijgen de basisuurlonen per 1 januari 2027 met 3,1 procent. Het startloon wordt € 16 per uur en alle schoonmakers krijgen reiskosten van deur tot deur.",
    kalender: [
      { wanneer: "Sinds 1 juli 2026", datum: "2026-07-01", titel: "Loon bij ziekte hangt af van diensttijd", tekst: "Het percentage dat u doorbetaalt, hangt af van hoelang iemand in dienst is.", status: "vast" },
      { wanneer: "1 januari 2027", datum: "2027-01-01", titel: "Lonen 3,1 procent omhoog", tekst: "Het startloon in de laagste loongroep wordt € 16 per uur.", status: "vast" },
      { wanneer: "1 januari 2027", datum: "2027-01-01", titel: "Reiskosten voor iedere schoonmaker", tekst: "De vergoeding geldt van deur tot deur, tot het bedrag dat onbelast mag. In 2027 is dat maximaal 25 cent per kilometer.", status: "vast" },
      { wanneer: "In deze cao", datum: "2027-01-02", titel: "Eerder een vast contract", tekst: "U mag drie tijdelijke contracten geven binnen 21 maanden. Dat was 24 maanden.", status: "vast" },
      { wanneer: "1 januari 2028", datum: "2028-01-01", titel: "Lonen nog eens 3 procent omhoog", tekst: "Houd hier rekening mee in contracten die doorlopen na 2027. De cao loopt tot en met 30 juni 2028.", status: "vast" },
    ],
    checklist: [
      "De nieuwe uurlonen staan klaar in mijn loonadministratie",
      "Ik weet van iedere medewerker de reisafstand van deur tot deur",
      "Ik heb mijn uurtarief voor 2027 opnieuw berekend",
      "Klanten met een lopend contract hebben bericht over de nieuwe prijs",
      "Ik weet welke tijdelijke contracten dit jaar aflopen",
      "Leen ik personeel uit? Dan heb ik gekeken of de Wtta voor mij geldt",
    ],
    hulp: [
      { titel: "Offerte met het juiste tarief", tekst: "Bezoekers vullen vierkante meters en wensen in en zien een richtprijs. U past het tarief voor 2027 op één plek aan." },
      { titel: "Uw prijsverhoging uitgelegd", tekst: "Een korte pagina voor klanten over lonen en reiskosten. Dat scheelt discussie per telefoon." },
      { titel: "Personeel vinden", tekst: "Een vacaturepagina met het nieuwe loon en de reiskosten. Solliciteren kan vanaf een telefoon." },
      { titel: "Controle met foto's", tekst: "Medewerkers vinken taken af en voegen foto's toe. De klant ziet wat er is gedaan." },
    ],
    faq: [
      { question: "Hoeveel gaan de lonen in de schoonmaak omhoog in 2027?", answer: "De basisuurlonen stijgen per 1 januari 2027 met 3,1 procent. Het startloon in de laagste loongroep wordt € 16 per uur. Per 1 januari 2028 volgt nog 3 procent." },
      { question: "Hoeveel reiskosten moet ik betalen aan schoonmakers?", answer: "Vanaf 1 januari 2027 krijgen alle schoonmakers onder de cao een vergoeding van deur tot deur, tot het bedrag dat onbelast mag. In 2027 is dat maximaal 25 cent per kilometer." },
      { question: "Mag ik mijn prijzen verhogen bij lopende contracten?", answer: "Dat hangt af van uw contract. Staat er een afspraak over indexering in, volg die dan. Staat er niets in, overleg dan met uw klant. Vraag bij twijfel een jurist of uw brancheorganisatie." },
    ],
    bronnen: [
      { naam: "Facto: akkoord over de cao schoonmaak", url: "https://www.facto.nl/43996/cao-schoonmaak-er-is-een-akkoord-schoonmakers-61-procent-meer-loon" },
      { naam: "Reino: cao schoonmaak 2027", url: "https://www.reino.nl/nieuws/cao-schoonmaak-2027/" },
      { naam: "RAS: de cao-tekst", url: "https://www.ras.nl/cao" },
    ],
    meer: { href: "/schoonmaak", label: "Alles over websites voor schoonmaakbedrijven" },
  },
  {
    slug: "zonnepanelen",
    naam: "Zonnepanelen",
    meervoud: "zonnepanelenbedrijven",
    title: "Salderen stopt in 2027: gevolgen voor installateurs",
    description: "De salderingsregeling stopt op 1 januari 2027. Lees wat u klanten vertelt over terugleveren, vergoeding en thuisbatterijen, met data, checklist en bronnen.",
    h1: "Salderen stopt: dit verandert er voor zonnepanelenbedrijven",
    kort: "De salderingsregeling stopt op 1 januari 2027. Klanten strepen teruggeleverde stroom dan niet meer weg tegen hun verbruik. Ze krijgen nog wel een vergoeding, tot 2030 minimaal de helft van het kale leveringstarief. Daardoor komen er meer vragen over thuisbatterijen en eigen verbruik.",
    kalender: [
      { wanneer: "Tot en met 31 december 2026", datum: "2026-12-31", titel: "Laatste dag met salderen", tekst: "Huishoudens en kleine bedrijven strepen tot deze dag teruggeleverde stroom weg tegen hun verbruik.", status: "vast" },
      { wanneer: "1 januari 2027", datum: "2027-01-01", titel: "Vergoeding in plaats van salderen", tekst: "Klanten krijgen voor alle teruggeleverde stroom een vergoeding van hun energieleverancier. Hoe hoog die is, hangt af van het contract.", status: "vast" },
      { wanneer: "1 januari 2027", datum: "2027-01-01", titel: "Terugleverkosten moeten duidelijk zijn", tekst: "Energieleveranciers leggen bij een aanbod uit hoe zij de kosten voor terugleveren berekenen. Op de factuur staat het bedrag per teruggeleverde kilowattuur.", status: "vast" },
      { wanneer: "Tot 2030", datum: "2029-12-31", titel: "Ondergrens voor de vergoeding", tekst: "De vergoeding is minimaal 50 procent van het kale leveringstarief. Dat is de stroomprijs zonder belastingen.", status: "vast" },
    ],
    checklist: [
      "Op mijn website staat dat salderen stopt en wat ervoor in de plaats komt",
      "Mijn rekenvoorbeelden gaan niet meer uit van salderen",
      "Klanten kunnen zien wat een thuisbatterij doet bij hun verbruik",
      "Mijn offerte noemt terugleververgoeding en terugleverkosten apart",
      "Bestaande klanten kunnen een batterij of advies aanvragen",
      "Een dakbezoek of adviesgesprek is online te plannen",
    ],
    hulp: [
      { titel: "Rekenhulp zonder verkooppraat", tekst: "Bezoekers vullen panelen, verbruik en batterij in en zien één dag in beeld. U bepaalt de rekenregels." },
      { titel: "Een heldere pagina over salderen", tekst: "Kort uitgelegd, met een link naar de Rijksoverheid. Verandert er iets, dan passen we de tekst aan." },
      { titel: "Dakbezoek plannen", tekst: "Klanten kiezen een vrij moment. U krijgt de gegevens uit de rekenhulp erbij." },
      { titel: "Drie schermen, één klus", tekst: "Eigenaar, monteur en bewoner zien elk hun eigen deel, van afspraak tot oplevering." },
    ],
    faq: [
      { question: "Krijgen mijn klanten na 2026 nog geld voor teruggeleverde stroom?", answer: "Ja. De energieleverancier betaalt een vergoeding voor alle teruggeleverde stroom. Tot 2030 is die minimaal 50 procent van het kale leveringstarief. Leveranciers mogen ook kosten rekenen voor terugleveren." },
      { question: "Is een thuisbatterij voor iedereen verstandig?", answer: "Nee. Dat hangt af van het verbruik, het energiecontract en de prijs van de batterij. Laat klanten daarom met hun eigen cijfers rekenen en beloof geen vaste terugverdientijd." },
      { question: "Kan Allesis de rekenhulp op mijn producten instellen?", answer: "Ja. U geeft de panelen, batterijen en rekenregels door en wij verwerken die in uw website. De demo gebruikt een voorbeeldberekening." },
    ],
    bronnen: [
      { naam: "Rijksoverheid: salderingsregeling stopt in 2027", url: "https://www.rijksoverheid.nl/themas/klimaat-milieu-en-natuur/energie-thuis/salderingsregeling" },
    ],
    meer: { href: "/zonnepanelen", label: "Alles over websites voor zonnepanelenbedrijven" },
  },
  {
    slug: "transport",
    naam: "Transport",
    meervoud: "transportbedrijven",
    title: "Vrachtwagenheffing 2027: tarieven en regels transport",
    description: "Per 1 januari 2027 vervalt de korting op de vrachtwagenheffing en stijgen de tarieven met 2,6%. Alle data, een checklist en bronnen voor transportbedrijven.",
    h1: "Transport in 2027: hogere heffing, einde van de korting",
    kort: "De tijdelijke korting van 22,3 procent op de vrachtwagenheffing stopt na 31 december 2026. Op 1 januari 2027 stijgen de tarieven met 2,6 procent. Een Euro 6-diesel boven 32.000 kilo gaat dan volgens de RDW 20,6 cent per kilometer betalen, een elektrische vrachtwagen in dezelfde klasse 4,0 cent.",
    kalender: [
      { wanneer: "Tot en met 31 december 2026", datum: "2026-12-31", titel: "Laatste dag met korting op de heffing", tekst: "Sinds 1 september geldt een korting van 22,3 procent voor alle vrachtwagens.", status: "vast" },
      { wanneer: "1 januari 2027", datum: "2027-01-01", titel: "Heffing 2,6 procent omhoog", tekst: "De bedragen per kilometer gaan mee met de inflatie. Hoe schoner en lichter het voertuig, hoe lager het bedrag.", status: "vast" },
      { wanneer: "1 januari 2027", datum: "2027-01-01", titel: "Voordeel op wegenbelasting stopt", tekst: "Voor vrachtauto's vanaf 12.000 kilo eindigt het tijdelijke nihiltarief. Voor bestelauto's met ondernemerstarief stopt de korting van 50 procent.", status: "vast" },
      { wanneer: "1 januari 2027", datum: "2027-01-01", titel: "Euro 5-bestelauto's niet meer in zero-emissiezones", tekst: "De overgangsregeling voor deze bestelauto's stopt. U kunt voor maximaal 12 dagen per jaar een ontheffing aanvragen.", status: "vast" },
      { wanneer: "1 januari 2027", datum: "2027-01-02", titel: "Cao: lonen 4 procent omhoog", tekst: "Dit staat in het onderhandelingsresultaat voor de cao Beroepsgoederenvervoer 2027. Kijk of de cao voor u geldt en of deze definitief is.", status: "plan" },
    ],
    checklist: [
      "Mijn kilometerprijs rekent met de heffing zonder korting",
      "De heffing staat apart op offertes en facturen",
      "Klanten met een vast contract weten wat er verandert",
      "Ik heb per kenteken gecontroleerd of ik de stad nog in mag",
      "De loonstijging uit de cao zit in mijn tarieven voor 2027",
      "Klanten kunnen online een rit aanvragen en een zending volgen",
    ],
    hulp: [
      { titel: "Ritprijs met de heffing erbij", tekst: "Bezoekers geven de route en het aantal pallets door. Een nieuw tarief past u op één plek aan." },
      { titel: "Uitleg voor uw klanten", tekst: "Een korte pagina over de heffing en uw prijzen. Dat scheelt uitleg per telefoon." },
      { titel: "Zending volgen", tekst: "Klanten zien vertrek, vertraging en aflevering. Uw planning wordt minder gebeld." },
      { titel: "Tekenen op de telefoon", tekst: "De chauffeur laat de ontvanger tekenen. Klant en planner zien de handtekening direct." },
    ],
    faq: [
      { question: "Hoeveel is de vrachtwagenheffing in 2027?", answer: "Dat hangt af van gewicht, CO2-klasse en Euro-klasse. De RDW noemt 20,6 cent per kilometer voor een Euro 6-diesel boven 32.000 kilo en 4,0 cent voor een elektrische vrachtwagen in dezelfde klasse. Het bedrag voor uw voertuig staat op vrachtwagenheffing.nl." },
      { question: "Mag ik de heffing doorberekenen aan mijn klant?", answer: "Dat hangt af van uw afspraken. Leg vast hoe u de heffing berekent en zet het bedrag apart op de factuur. Vraag bij lopende contracten advies als er niets over is afgesproken." },
      { question: "Mag mijn Euro 6-bestelauto nog een zero-emissiezone in?", answer: "Volgens de KVK mag dat tot en met 31 december 2027. Het kabinet wil dit met een jaar verlengen. Controleer uw kenteken en de datum van de gemeente." },
    ],
    bronnen: [
      { naam: "RDW: tarieven vrachtwagenheffing 2027", url: "https://www.rdw.nl/over-rdw/nieuws/2026/tarieven-vrachtwagenheffing-2027" },
      { naam: "Ondernemersplein: vrachtwagenheffing tijdelijk lager", url: "https://ondernemersplein.overheid.nl/wetswijzigingen/tijdelijk-lagere-vrachtwagenheffing/" },
      { naam: "Ondernemersplein: tijdelijk minder wegenbelasting", url: "https://ondernemersplein.overheid.nl/wetswijzigingen/bedrijfsvoertuigen-betalen-tijdelijk-minder-wegenbelasting/" },
      { naam: "KVK: zero-emissiezones en milieuzones (Engels)", url: "https://www.kvk.nl/en/sustainability/zero-emission-zones-what-do-they-mean-for-your-deliveries/" },
      { naam: "FNV: resultaat cao Beroepsgoederenvervoer 2027", url: "https://www.fnv.nl/nieuwsbericht/sectornieuws/vervoer/2026/12/resultaat-cao-beroepsgoederenvervoer-2027" },
    ],
    meer: { href: "/transport", label: "Alles over websites voor transportbedrijven" },
  },
  {
    slug: "kinderopvang",
    naam: "Kinderopvang",
    meervoud: "kinderopvangorganisaties",
    title: "Kinderopvang 2027: uurprijzen, toeslag en nieuwe regels",
    description: "In 2027 gaat de maximale uurprijs naar € 11,60 voor dagopvang en € 10,31 voor bso. Lees wat er verandert voor kinderopvangorganisaties en wat nog een plan is.",
    h1: "Kinderopvang in 2027: hogere toeslag, meer vragen van ouders",
    kort: "In 2027 vergoedt de overheid maximaal € 11,60 per uur voor dagopvang en € 10,31 voor buitenschoolse opvang. Ouders met een gezamenlijk inkomen tot ongeveer € 72.000 krijgen het hoogste percentage. Vraagt u meer per uur, dan betalen ouders dat verschil zelf.",
    kalender: [
      { wanneer: "1 januari 2027", datum: "2027-01-01", titel: "Nieuwe maximale uurprijzen", tekst: "Dagopvang € 11,60, buitenschoolse opvang € 10,31 en gastouderopvang € 8,77 per uur. Tot deze bedragen telt uw tarief mee voor de toeslag.", status: "vast" },
      { wanneer: "1 januari 2027", datum: "2027-01-02", titel: "Meer toeslag voor ouders", tekst: "Tot een gezamenlijk inkomen van ongeveer € 72.000 krijgen ouders 96 procent. Ook hogere inkomens krijgen een hoger percentage.", status: "vast" },
      { wanneer: "Eind 2027", datum: "2027-12-31", titel: "Besluit over medewerkers in opleiding", tekst: "Nu mag tot 1 juli 2028 maximaal 50 procent van de bezetting in opleiding zijn. De minister beslist of dat zo blijft.", status: "plan" },
      { wanneer: "Datum nog niet bekend", datum: "2028-01-01", titel: "Presentielijsten bewaren en incidenten melden", tekst: "Er komen regels voor het bewaren van presentielijsten en overzichten van medewerkers. Ook moet u ernstige incidenten straks melden bij de GGD.", status: "plan" },
      { wanneer: "Vanaf 2029", datum: "2029-01-01", titel: "Nieuwe betaling van kinderopvang", tekst: "Het kabinet wil kinderopvang bijna gratis maken. Daar horen grenzen aan winst en salarissen bij.", status: "plan" },
    ],
    checklist: [
      "Mijn uurtarieven voor 2027 staan op de website",
      "Ouders zien hoeveel zij boven het maximale uurtarief zelf betalen",
      "Er staat een link naar de proefberekening van de Belastingdienst",
      "Ouders kunnen online een rondleiding kiezen",
      "Voor herkenbare foto's van kinderen heb ik toestemming",
      "Ik kan presentielijsten en roosters goed terugvinden",
    ],
    hulp: [
      { titel: "Kosten zonder verrassing", tekst: "Een rekenhulp met uw eigen tarieven en de maximale uurprijzen van 2027." },
      { titel: "Rondleiding in één minuut", tekst: "Ouders kiezen een ochtend. U ziet meteen voor welke groep het is." },
      { titel: "Een dagboek voor ouders", tekst: "De groep schrijft, ouders lezen mee. Ziek melden en ruilen kan op dezelfde plek." },
      { titel: "Zorgvuldig met kinderen", tekst: "Geen herkenbare foto's zonder toestemming en alleen gegevens die u echt nodig heeft." },
    ],
    faq: [
      { question: "Mag ik meer vragen dan de maximale uurprijs?", answer: "Ja, u bepaalt uw eigen tarief. Ouders krijgen alleen toeslag tot het maximum. Het bedrag daarboven betalen zij helemaal zelf." },
      { question: "Hoeveel uren tellen mee voor de toeslag?", answer: "Maximaal 230 uur per kind per maand. Het inkomen en het aantal gewerkte maanden tellen ook mee. Ouders maken een proefberekening bij de Belastingdienst." },
      { question: "Wordt kinderopvang in 2027 gratis?", answer: "Nee. De toeslag gaat omhoog, maar ouders betalen nog een deel zelf. Het nieuwe stelsel staat gepland voor 2029." },
    ],
    bronnen: [
      { naam: "Rijksoverheid: bedragen kinderopvangtoeslag 2027", url: "https://www.rijksoverheid.nl/onderwerpen/kinderopvangtoeslag/bedragen-kinderopvangtoeslag-2027" },
      { naam: "Ondernemersplein: medewerkers in opleiding", url: "https://ondernemersplein.overheid.nl/wetswijzigingen/helft-personeel-kinderopvang-mag-in-opleiding-zijn/" },
      { naam: "Ondernemersplein: wetswijzigingen in de kinderopvang", url: "https://ondernemersplein.overheid.nl/wetswijzigingen/kinderopvang" },
      { naam: "Ondernemersplein: grenzen aan winst en salarissen", url: "https://ondernemersplein.overheid.nl/wetswijzigingen/nieuwe-regels-beperken-winst-en-salarissen-kinderopvang/" },
    ],
    meer: { href: "/kinderopvang", label: "Alles over websites voor kinderopvang" },
  },
];

/** In de volgorde van lib/regel-paden.ts. */
export const REGEL_BRANCHES = VOLGORDE.map((s) => LIJST.find((b) => b.slug === s)!);
/** Foto per branche op de overzichtspagina's. */
export const REGEL_FOTO: Record<RegelBranche["slug"], string> = { zonnepanelen: "dak", uitzendbureau: "magazijn", schoonmaak: "uitzicht", transport: "wit", kinderopvang: "tekenen", rijschool: "les" };

export const vindRegels = (slug: string) => REGEL_BRANCHES.find((b) => b.slug === slug);

/** Geldt voor iedere ondernemer, dus ook voor alle andere branches. */
export const ALGEMENE_REGELS = [
  { titel: "Minimumloon € 15,29 per uur", tekst: "Dit geldt vanaf 1 januari 2027 voor iedereen van 21 jaar en ouder. Ook jongeren krijgen meer: 18 jaar € 9,56, 19 jaar € 11,47 en 20 jaar € 13,38.", bron: { naam: "Rijksoverheid", url: "https://www.rijksoverheid.nl/onderwerpen/minimumloon/bedragen-minimumloon/bedragen-minimumloon-2027" } },
  { titel: "Minder aftrek voor zelfstandigen", tekst: "De zelfstandigenaftrek gaat van € 1.200 naar € 900. De startersaftrek zakt van € 2.123 naar € 10.", bron: { naam: "ZZP Nederland", url: "https://www.zzp-nederland.nl/nieuws/dit-verandert-er-1-januari-2027-voor-zelfstandige-ondernemers" } },
  { titel: "Personeel inhuren via een bureau", tekst: "Vanaf 1 januari 2028 krijgt ook u een boete als het uitleenbureau geen toelating heeft. Vanaf 1 juli 2027 kunt u dat opzoeken in een openbaar register.", bron: { naam: "NAU", url: "https://toelatinguitleenmarkt.nl/" } },
];

/** Staat de waarschuwing van deze branche nog aan? */
export const letOpNu = (b: RegelBranche) => !!b.let_op && (!b.let_op_tot || new Date().toISOString().slice(0, 10) <= b.let_op_tot);
