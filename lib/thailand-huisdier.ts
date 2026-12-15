// Verhuizen naar Thailand met hond of kat: teksten, regels en prijzen.
// De regels zijn op DATUM nagekeken bij de bronnen in BRON. Pas DATUM aan als je ze opnieuw nakijkt.
export const PAD = "/verhuizen-naar-thailand";
export const WA = "31643057872";

type Vraag = [vraag: string, antwoord: string];
export type ThailandPagina = {
  slug: string; titel: string; desc: string; body: string; h1?: string;
  artikel?: boolean; dier?: string; img?: [string, string]; kort?: string;
  vragen?: Vraag[]; bron?: string[]; planner?: boolean; dienst?: boolean;
};

export const DATUM = "15 december 2026";
export const DATUM_ISO = "2026-12-15";
const wa = (t: string) => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;

const BRON: Record<string, [string, string]> = {
  amb: ["Thaise ambassade Den Haag: Bringing Pets to Thailand", "https://hague.thaiembassy.org/th/publicservice/bringing-pets-to-thailand"],
  dld: ["Thaise veterinaire dienst: eisen voor honden, katten en konijnen via Suvarnabhumi (pdf)", "https://image.mfa.go.th/mfa/0/SRBviAC5gs/Requirements_for_importation_of_Animals.pdf"],
  dld2: ["Thaise veterinaire dienst: eisen aan de gezondheidsverklaring (pdf)", "https://image.mfa.go.th/mfa/0/SRBviAC5gs/Requirement-Dog-Cat_(1).pdf"],
  nvwa: ["NVWA: met je dier naar een land buiten de EU", "https://www.nvwa.nl/onderwerpen/dier/op-reis-met-mijn-huisdier/dier-mee-naar-land-buiten-eu"],
  nvwaTerug: ["NVWA: hond of kat mee uit een land buiten de EU", "https://www.nvwa.nl/onderwerpen/dier/op-reis-met-mijn-huisdier/dier-mee-uit-land-buiten-eu/hond-of-kat"],
  eu: ["Europese Commissie: lijst van landen zonder verplichte bloedtest", "https://food.ec.europa.eu/animals/movement-pets/eu-legislation/listing-territories-and-non-eu-countries_en"],
  nww: ["Nederland Wereldwijd: huisdier meenemen naar Nederland", "https://www.nederlandwereldwijd.nl/reizen-naar-nederland/huisdier-meenemen-nederland"],
  klm: ["KLM: reizen met huisdieren", "https://www.klm.nl/information/pets/reservation"],
};
export const bronnenHtml = (k: string[]) => `<h2 id="bronnen">Bronnen</h2><ul>${k.map((x) => `<li><a href="${BRON[x][1]}" rel="noopener">${BRON[x][0]}</a></li>`).join("")}</ul><p class="datum">Nagekeken op ${DATUM}. Regels veranderen. Controleer ze voor vertrek altijd bij de instantie zelf.</p>`;

export const vragenHtml = (v: Vraag[]) => `<h2 id="vragen">Veelgestelde vragen</h2>${v.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("")}`;
const kaal = (s: string) => s.replace(/<[^>]+>/g, "");
export const faqLd = (v: Vraag[]) => ({ "@type": "FAQPage", mainEntity: v.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: kaal(a) } })) });

export const MENU: [string, string][] = [
  ["hond-meenemen-naar-thailand", "Hond"],
  ["kat-meenemen-naar-thailand", "Kat"],
  ["kosten", "Kosten"],
  ["terug-naar-nederland", "Terug naar Nederland"],
  ["begeleiding", "Hulp"],
  ["compleet-pakket", "Compleet pakket € 39"],
];

export const hulpblok = (dier: string) => `<section class="sec vlak"><div class="in"><h2>Liever niet alles zelf uitzoeken?</h2><p>Stuur ons je vertrekdatum en vertel iets over je ${dier}. We laten je weten wat er nodig is en wat wij voor je kunnen doen.</p><div class="acties"><a class="knop" href="${wa(`Hallo, ik wil met mijn ${dier} naar Thailand. Mijn vertrekdatum is ongeveer: `)}">Stuur een WhatsApp</a><a href="${PAD}/compleet-pakket">Compleet pakket voor € 39</a><a href="${PAD}/begeleiding">Bekijk hulp en prijzen</a><a href="mailto:info@allesis.nl">Of mail ons</a></div></div></section>`;

const papieren = (hond: boolean) => `
<h2 id="inentingen">Welke inentingen heeft je ${hond ? "hond" : "kat"} nodig?</h2>
<p>Alle inentingen moeten minstens 21 dagen voor vertrek gezet zijn.</p>
${hond
    ? `<ul><li>Rabiës (hondsdolheid)</li><li>Hondenziekte</li><li>Hepatitis (HCC)</li><li>Parvo</li><li>Leptospirose (ziekte van Weil)</li></ul><p>Is je hond niet op tijd tegen leptospirose ingeënt? Dan mag je ook een negatieve test laten zien die in de 30 dagen voor vertrek is gedaan.</p>`
    : `<ul><li>Rabiës (hondsdolheid)</li><li>Kattenziekte (panleukopenie)</li></ul><p>Veel binnenkatten zijn nooit tegen rabiës ingeënt. Kijk dat dus als eerste na.</p>`}
<p>Je ${hond ? "hond" : "kat"} moet minstens 12 weken oud zijn bij de rabiësprik en minstens 4 maanden oud bij aankomst in Thailand. De chip moet er al in zitten als de rabiësprik wordt gezet.</p>

<h2 id="vergunning">Zo vraag je de Thaise invoervergunning aan</h2>
<p>Je mailt de aanvraag naar het quarantainestation van luchthaven Suvarnabhumi in Bangkok: <a href="mailto:qsap_bkk_import@dld.go.th">qsap_bkk_import@dld.go.th</a>. Dat kan vanaf 60 dagen voor vertrek. De ambassade vraagt om dit minstens 7 werkdagen van tevoren te doen. Stuur mee:</p>
<ul><li>formulier R1/1</li><li>een kopie van je eigen paspoort</li><li>een foto van je ${hond ? "hond" : "kat"}</li><li>je vluchtschema</li><li>het inentingsoverzicht, in het Engels</li><li>het bewijs van de chip</li></ul>
<p>Reken op minstens 3 werkdagen. Je krijgt de vergunning per e-mail. Print hem uit, want je hebt hem nodig voor de gezondheidsverklaring en bij aankomst. Vraag hem dus aan voordat je naar de NVWA gaat. Land je in Phuket of Chiang Mai? Vraag de vergunning dan bij het station van die luchthaven aan.</p>

<h2 id="verklaring">De gezondheidsverklaring</h2>
<p>Je dierenarts vult een gezondheidsverklaring in het Engels in. Daarna moet een officiële dierenarts van de overheid die bekrachtigen. In Nederland loopt dat via de NVWA in Utrecht.</p>
<ol><li>Kijk in de Exportassistent van de NVWA of er een vast certificaat voor Thailand is. Staat er niets? Mail dan <a href="mailto:dpp@nvwa.nl">dpp@nvwa.nl</a>.</li><li>Mail minstens 14 werkdagen van tevoren voor een afspraak.</li><li>Neem alle papieren compleet mee. Je dier laat je thuis.</li></ol>
<p>Let op de timing: volgens de ambassade is de verklaring voor honden en katten 10 dagen geldig. Plan de afspraak dus kort voor je vlucht.</p>

<h2 id="onduidelijk">Twee punten waarop de regels elkaar tegenspreken</h2>
<h3>Quarantaine</h3>
<p>De ambassade schrijft dat een gezond dier niet in quarantaine hoeft, en dat de dienstdoende ambtenaar het wel mag vasthouden. In een algemeen document van de Thaise veterinaire dienst staat nog een quarantaine van minstens 30 dagen. Vraag bij je vergunning daarom om bevestiging per e-mail.</p>
<h3>Extra stempels op het dierenpaspoort</h3>
<p>De ambassade noemt legalisatie van het dierenpaspoort door Buitenlandse Zaken en daarna door de ambassade zelf. In de eisen van de veterinaire dienst staat dat niet. Vraag de ambassade of het voor jou geldt voordat je ervoor op pad gaat.</p>`;

const aankomst = `
<h2 id="aankomst">Aankomst op Suvarnabhumi</h2>
<p>Reist je dier met jou mee? Dan meld je je bij het quarantainestation naast bagageband 8. Dat is dag en nacht open. De dierenarts controleert de chip en de papieren. Je betaalt 500 baht per dier, contant, en krijgt de invoerlicentie mee.</p>
<p>Komt je dier als vracht? Dan haal je het op bij de vrachtterminal. Dat loket is open van maandag tot en met vrijdag, van 8.30 tot 16.30 uur. Plan dus geen aankomst in het weekend.</p>
<p>Neem mee: je eigen paspoort, het dierenpaspoort, de originele gezondheidsverklaring en de geprinte vergunning. Klopt het chipnummer niet met de papieren, dan kan je dier worden teruggestuurd of vastgehouden. De kosten zijn dan voor jou.</p>`;

const vHond: Vraag[] = [
  ["Moet mijn hond in quarantaine in Thailand?", "Volgens de Thaise ambassade niet, zolang je hond geen ziekteverschijnselen heeft. De ambtenaar op de luchthaven mag wel anders beslissen. Een algemeen document van de veterinaire dienst noemt nog 30 dagen. Vraag daarom om bevestiging als je de vergunning aanvraagt."],
  ["Is een bloedtest op rabiës verplicht voor Thailand?", "De ambassade noemt die test optioneel. Wil je later met je hond terug naar Nederland, dan heb je hem wel nodig. Laat hem daarom het liefst voor vertrek doen."],
  ["Hoe lang van tevoren moet ik beginnen?", "Begin ongeveer vier maanden van tevoren. De NVWA schrijft dat de voorbereiding weken tot ruim een half jaar kan duren."],
  ["Mag mijn hond mee in de cabine?", "Dat hangt af van de maatschappij. Bij KLM mag één kleine hond mee in Economy als hij samen met de tas hooguit 8 kilo weegt. Grotere honden reizen in het ruim of als vracht."],
];
const vKat: Vraag[] = [
  ["Mag mijn kat in de cabine mee naar Thailand?", "Bij KLM wel in Economy Class, als je kat samen met de tas hooguit 8 kilo weegt. In Premium Comfort en Intercontinentale Business Class mag het niet. Vraag bij andere maatschappijen altijd eerst na wat hun regels zijn."],
  ["Heeft een binnenkat ook een rabiësprik nodig?", "Ja. Rabiës en kattenziekte zijn allebei verplicht, minstens 21 dagen voor vertrek."],
  ["Moet mijn kat in quarantaine?", "Volgens de Thaise ambassade niet, zolang je kat geen ziekteverschijnselen heeft. De ambtenaar op de luchthaven mag wel anders beslissen."],
  ["Kan ik twee katten meenemen?", "De Thaise regels die wij lazen noemen geen maximum. Bij KLM mag één dier per passagier in de cabine. Vraag bij meer dieren vooraf na wat kan."],
];
const vTerug: Vraag[] = [
  ["Kan ik de bloedtest ook in Thailand laten doen?", "Ja, als het bloed naar een laboratorium gaat dat de EU erkent. Je moet dan na een goede uitslag 90 dagen wachten voordat je dier de EU in mag."],
  ["Hoe lang is de bloedtest geldig?", "Levenslang, zolang je de rabiësprik steeds op tijd laat herhalen."],
  ["Mag een Thaise dierenarts de prik in het EU-paspoort zetten?", "Nee, zo'n prik is in het EU-paspoort niet geldig. Je dier reist dan terug met een EU-gezondheidscertificaat, getekend door een officiële Thaise dierenarts."],
];

export const THAILAND_PAGINAS: ThailandPagina[] = [
  {
    slug: "", titel: "Met je hond of kat verhuizen naar Thailand", desc: "Verhuizen naar Thailand met je hond of kat? Bereken wanneer je wat moet regelen, lees de actuele regels en krijg hulp als je dat wilt.",
    body: `
<section class="in hero"><div><h1>Met je hond of kat naar Thailand</h1><p class="lead">Inentingen, een Thaise vergunning, een stempel van de NVWA en een vlucht die je dier meeneemt. Hier lees je wat je wanneer regelt.</p><div class="acties"><a class="knop" href="#planning">Maak mijn planning</a><a href="${PAD}/begeleiding">Laat je helpen</a></div></div>
<img src="/thailand-huisdier/hond-strand-800.webp" srcset="/thailand-huisdier/hond-strand-800.webp 800w, /thailand-huisdier/hond-strand-1600.webp 1600w" sizes="(min-width:800px) 45vw, 92vw" width="800" height="534" alt="Vrolijke hond met één oor omhoog op het strand" fetchpriority="high"></section>

<section class="in" id="planning" style="scroll-margin-top:5.5rem"><div class="planner"><h2>Wanneer vertrek je?</h2><p>Vul je vertrekdatum in. Je ziet meteen wat je wanneer moet regelen.</p>
<form id="planner"><div class="velden"><fieldset><legend>Wie gaat er mee?</legend><label class="keus"><input type="radio" name="dier" value="hond" checked><span>Hond</span></label><label class="keus"><input type="radio" name="dier" value="kat"><span>Kat</span></label></fieldset><div><label class="l" for="datum">Vertrekdatum</label><input type="date" id="datum" name="datum"></div></div></form>
<p class="melding" id="melding" role="status"></p>
<ol class="plan" id="plan">
<li><span class="w">4 maanden voor vertrek</span><div><b>Paspoort, chip en inentingen nakijken</b><p>En de bloedtest op rabiës, als je ooit terug wilt kunnen.</p></div></li>
<li><span class="w">Ongeveer 4 weken voor vertrek</span><div><b>NVWA mailen voor een afspraak</b><p>Minstens 14 werkdagen voor de afspraak zelf.</p></div></li>
<li><span class="w">Uiterlijk 21 dagen</span><div><b>Laatste inentingen gezet</b><p>Een hond heeft er meer nodig dan een kat.</p></div></li>
<li><span class="w">60 tot 21 dagen voor vertrek</span><div><b>Thaise invoervergunning aanvragen</b><p>Uiterlijk 7 werkdagen, maar je hebt hem nodig voor je naar de NVWA gaat.</p></div></li>
<li><span class="w">In de laatste 10 dagen</span><div><b>Gezondheidsverklaring laten legaliseren</b><p>Kort voor je vlucht, want hij is 10 dagen geldig.</p></div></li>
<li><span class="w">Vertrekdag</span><div><b>Originelen, print en 500 baht mee</b><p>Contant, per dier.</p></div></li></ol>
<p style="margin-top:1.2rem">Werkdagen zijn zonder feestdagen gerekend. Neem dus ruimte en bevestig de data bij de instanties.</p></div></section>

<section class="sec"><div class="in twee"><div><h2>Een hond heeft meer prikken nodig dan een kat</h2><p>Voor allebei is rabiës verplicht. Een hond moet ook beschermd zijn tegen hondenziekte, hepatitis, parvo en leptospirose. Een kat alleen nog tegen kattenziekte.</p><ul><li><a href="${PAD}/hond-meenemen-naar-thailand">Je hond meenemen: alle stappen</a></li><li><a href="${PAD}/kat-meenemen-naar-thailand">Je kat meenemen: alle stappen</a></li></ul></div><img src="/thailand-huisdier/kat-800.webp" width="800" height="550" loading="lazy" alt="Zwart-witte kat leunt over een bamboe rand"></div></section>

<section class="sec vlak"><div class="in twee"><img src="/thailand-huisdier/twee-honden-800.webp" width="800" height="534" loading="lazy" alt="Twee kleine honden rennen over een zandpad"><div><h2>Denk nu al aan de weg terug</h2><p>Thailand staat niet op de EU-lijst van landen zonder verplichte bloedtest. Laat je de rabiëstest nog voor vertrek in Nederland doen, dan hoef je later geen 90 dagen te wachten.</p><p>Dat scheelt veel als je onverwacht terug moet, bijvoorbeeld door familie of ziekte.</p><p><a href="${PAD}/terug-naar-nederland">Lees hoe terugkomen werkt</a></p></div></div></section>

<section class="sec"><div class="in"><h2>Hulp waar jij die nodig hebt</h2><p>De uitleg op deze site is gratis. Wil je dat iemand meekijkt of het papierwerk met je doorloopt, dan kan dat ook.</p><div class="acties"><a class="knop" href="${PAD}/begeleiding">Bekijk hulp en prijzen</a></div></div></section>`,
    planner: true,
  },
  {
    slug: "hond-meenemen-naar-thailand", titel: "Hond meenemen naar Thailand: regels en stappen", desc: "Wat heb je nodig om je hond mee te nemen naar Thailand? Inentingen, invoervergunning, NVWA, vlucht en aankomst in Bangkok, stap voor stap.",
    artikel: true, dier: "hond", img: ["kortsnuit", "Franse bulldog in een gele trui kijkt om"],
    h1: "Je hond meenemen naar Thailand",
    kort: "Je hond heeft een chip nodig, vijf inentingen die minstens 21 dagen oud zijn, een Thaise invoervergunning en een gezondheidsverklaring met een officieel stempel. Bij aankomst betaal je 500 baht. Begin ongeveer vier maanden voor vertrek.",
    body: papieren(true) + `
<h2 id="vlucht">De vlucht</h2>
<p>Regel eerst of je hond mee kan en koop daarna pas je ticket. Dit zijn de regels van KLM:</p>
<div class="tab"><table><thead><tr><th scope="col">Waar</th><th scope="col">Gewicht met tas of kennel</th><th scope="col">Afmeting</th></tr></thead><tbody><tr><td>Cabine (Economy)</td><td>tot 8 kilo</td><td>46 x 28 x 24 cm</td></tr><tr><td>Ruim</td><td>tot 75 kilo</td><td>122 x 81 x 89 cm</td></tr></tbody></table></div>
<ul><li>Je hond moet bij KLM minstens 15 weken oud zijn.</li><li>In de Boeing 787-9, 787-10 en Airbus A321neo neemt KLM geen dieren mee in het ruim. Kijk dus welk toestel er vliegt.</li><li>Meld je hond zo snel mogelijk aan, en uiterlijk 48 uur voor vertrek.</li></ul>
<h3>Heeft je hond een korte snuit?</h3>
<p>Een mopshond, bulldog, boxer, shihtzu of andere hond met een korte snuit mag bij KLM niet in het ruim. Hij kan in warmte en stress moeilijk ademen. Een kleine hond mag misschien mee in de cabine. Anders blijft vervoer als vracht over.</p>` + aankomst, vragen: vHond, bron: ["dld", "dld2", "amb", "nvwa", "klm"],
  },
  {
    slug: "kat-meenemen-naar-thailand", titel: "Kat meenemen naar Thailand: regels en stappen", desc: "Wat heb je nodig om je kat mee te nemen naar Thailand? Rabiës en kattenziekte, invoervergunning, NVWA, cabine of ruim en aankomst in Bangkok.",
    artikel: true, dier: "kat", img: ["kat", "Zwart-witte kat leunt over een bamboe rand"],
    h1: "Je kat meenemen naar Thailand",
    kort: "Je kat heeft een chip nodig, inentingen tegen rabiës en kattenziekte van minstens 21 dagen oud, een Thaise invoervergunning en een gezondheidsverklaring met een officieel stempel. Bij aankomst betaal je 500 baht. Begin ongeveer vier maanden voor vertrek.",
    body: papieren(false) + `
<h2 id="vlucht">De vlucht</h2>
<p>De meeste katten zijn licht genoeg voor de cabine. Bij KLM mag je kat mee in Economy Class als hij samen met de tas hooguit 8 kilo weegt. De tas mag 46 x 28 x 24 cm zijn en blijft de hele vlucht dicht onder de stoel voor je.</p>
<ul><li>Eén kat per passagier in de cabine.</li><li>In Premium Comfort en Intercontinentale Business Class mag je kat niet in de cabine.</li><li>Perzische, Burmese, Himalaya- en exotische korthaarkatten mogen bij KLM niet in het ruim.</li><li>Meld je kat uiterlijk 48 uur voor vertrek aan. Eerder is beter.</li></ul>
<h3>Laat je kat wennen aan de tas</h3>
<p>Zet de tas een paar weken van tevoren open in huis, met een dekentje en iets lekkers erin. KLM raadt kalmeringsmiddelen af, behalve als je dierenarts ze voorschrijft.</p>` + aankomst, vragen: vKat, bron: ["dld", "dld2", "amb", "nvwa", "klm"],
  },
  {
    slug: "kosten", titel: "Wat kost een hond of kat meenemen naar Thailand?", desc: "Welke kosten krijg je als je met je hond of kat naar Thailand gaat? De vaste bedragen die we kennen en de posten waarvoor je zelf een prijs opvraagt.",
    artikel: true, dier: "huisdier", img: ["twee-honden", "Twee kleine honden rennen over een zandpad"],
    h1: "Wat kost het om je huisdier mee te nemen?",
    kort: "Twee bedragen staan vast: 500 baht per dier bij aankomst in Thailand, en bij KLM 70 tot 500 euro voor een enkele reis. De rest hangt af van je dierenarts, het gewicht van je dier en de manier van vliegen.",
    body: `
<h2>De posten op een rij</h2>
<div class="tab"><table><thead><tr><th scope="col">Waarvoor</th><th scope="col">Bedrag</th><th scope="col">Waar je het navraagt</th></tr></thead><tbody>
<tr><td>Invoer in Thailand</td><td>500 baht per dier, contant</td><td>Quarantainestation luchthaven</td></tr>
<tr><td>Mee op je eigen vlucht (KLM)</td><td>€ 70 tot € 500, enkele reis</td><td>KLM, per route</td></tr>
<tr><td>Inentingen, chip en dierenpaspoort</td><td>Verschilt per praktijk</td><td>Je dierenarts</td></tr>
<tr><td>Gezondheidsverklaring invullen</td><td>Verschilt per praktijk</td><td>Je dierenarts</td></tr>
<tr><td>Legalisatie door de NVWA</td><td>Vraag het tarief op</td><td>dpp@nvwa.nl</td></tr>
<tr><td>Bloedtest op rabiës (voor terugkeer)</td><td>Verschilt per praktijk en laboratorium</td><td>Je dierenarts</td></tr>
<tr><td>Reiskennel voor het ruim</td><td>Hangt af van de maat</td><td>Dierenwinkel</td></tr>
<tr><td>Vervoer als vracht</td><td>Alleen op offerte</td><td>Dierenvervoerder</td></tr></tbody></table></div>
<p>We vullen alleen bedragen in die we kunnen onderbouwen. Daarom staat er soms geen prijs.</p>
<h2>Waar het duur wordt</h2>
<p>Vervoer als vracht is meestal de grootste post. Je hebt het nodig als je dier met kennel meer dan 75 kilo weegt, als het door een korte snuit niet in het ruim mag, of als het los van jou reist. Vraag dan minstens twee offertes en laat erin zetten wie de papieren en de ophaling in Bangkok regelt.</p>
<h2>Zo voorkom je dubbele kosten</h2>
<ul><li>Laat eerst de chip controleren en dan pas inenten. Een rabiësprik van voor de chip telt niet.</li><li>Boek je ticket pas als de maatschappij je dier heeft bevestigd.</li><li>Plan de gezondheidsverklaring niet te vroeg. Na 10 dagen is hij verlopen.</li><li>Doe de bloedtest voor vertrek als je misschien ooit terugkomt.</li></ul>`,
    bron: ["dld", "amb", "klm", "nvwa"],
  },
  {
    slug: "terug-naar-nederland", titel: "Met je hond of kat terug uit Thailand naar Nederland", desc: "Terug naar Nederland met je hond of kat uit Thailand? Een bloedtest op rabiës is verplicht. Doe je die voor vertrek, dan scheelt dat 90 dagen wachten.",
    artikel: true, dier: "huisdier", img: ["hond-strand", "Vrolijke hond met één oor omhoog op het strand"],
    h1: "Met je huisdier terug naar Nederland",
    kort: "Voor terugkeer uit Thailand is een bloedtest op rabiës verplicht. Laat je die voor vertrek in Nederland doen en houd je de rabiësprik geldig, dan hoef je later geen 90 dagen te wachten.",
    body: `
<h2>Waarom die bloedtest?</h2>
<p>De EU heeft een lijst van landen waarvoor de test niet nodig is. Thailand staat daar niet op. Nederland behandelt je dier dan als een dier uit een land met een hoog risico op rabiës.</p>
<h2>Regel dit voordat je vertrekt</h2>
<ol><li>Laat je dier chippen en inenten tegen rabiës.</li><li>Wacht minstens 30 dagen en laat dan bloed afnemen. Was de vorige prik nog geldig, dan hoef je niet te wachten.</li><li>De uitslag moet 0,5 IE per milliliter of hoger zijn, van een laboratorium dat de EU erkent.</li><li>Laat je dierenarts de uitslag in het EU-dierenpaspoort zetten.</li><li>Bewaar een kopie van de uitslag. Die moet mee op de terugreis.</li></ol>
<h2>Als je het pas in Thailand regelt</h2>
<p>Dan moet je na een goede uitslag 90 dagen wachten voordat je dier naar Nederland mag. Ook heb je een EU-gezondheidscertificaat nodig, met op elke pagina een stempel en handtekening van een officiële Thaise dierenarts. Je dier moet bij aankomst minstens 7 maanden oud zijn.</p>
<h2>Houd de rabiësprik geldig</h2>
<p>Een herhaalprik van een Thaise dierenarts telt niet in het EU-paspoort. Blijf je langer weg dan de prik geldig is, dan reis je terug met het EU-gezondheidscertificaat. Laat je de prik verlopen, dan vervalt ook de waarde van je bloedtest.</p>
<h2>Aankomst in Nederland</h2>
<p>Je mag alleen binnenkomen via een aangewezen luchthaven of haven. Ga met je dier naar de douane, bij ‘aangifte goederen’. Een hond die langer dan 3 maanden blijft, meld je binnen 2 weken na aankomst aan bij RVO.</p>
<p>Voldoet je dier niet aan de regels, dan kan het op jouw kosten worden teruggestuurd of in quarantaine gaan.</p>`,
    vragen: vTerug, bron: ["nvwaTerug", "eu", "nww"],
  },
  {
    slug: "begeleiding", titel: "Hulp bij verhuizen naar Thailand met je huisdier", desc: "Compleet digitaal pakket, adviesgesprek of begeleiding bij het papierwerk als je met je hond of kat naar Thailand verhuist. Bekijk wat je krijgt en wat het kost.",
    h1: "Hulp bij je verhuizing met huisdier",
    body: `<div class="in sec"><h1>Hulp bij je verhuizing met huisdier</h1><p class="lead">Kies zelf hoeveel je uit handen geeft. Je krijgt altijd vooraf te horen wat het kost.</p>
${[
        ["Compleet digitaal pakket", "€ 39", "Een planning op datum, vier kant-en-klare mails, het Thaise formulier uitgelegd en een gegevensblad voor je dierenarts. Direct na betaling op je scherm, en je kunt ons vragen stellen. Je regelt het daarna zelf.", ""],
        ["Adviesgesprek van een uur", "€ 125", "Een videogesprek waarin we je papieren, vlucht en planning doorlopen. Je krijgt achteraf een lijst met wat je nog moet doen.", "een adviesgesprek"],
        ["Begeleiding met je huisdier", "vanaf € 495", "We lopen het hele traject met je mee: papieren controleren, de aanvraag voor Thailand klaarzetten, data bewaken en vragen beantwoorden tot je dier geland is.", "begeleiding met mijn huisdier"],
        ["Verhuizing en huisdier samen", "vanaf € 1.500", "Naast je dier ook hulp bij de rest van je verhuizing, zoals een verhuizer vinden en de eerste weken in Thailand. We spreken vooraf af wat erbij hoort.", "hulp bij de hele verhuizing"],
      ].map(([n, p, t, w]) => `<div class="pakket"><div><h3>${n}</h3><p>${t}</p><p class="prijs">${p}</p></div>${w ? `<a class="knop" href="${wa(`Hallo, ik heb interesse in ${w}. Ik vertrek ongeveer op: `)}">Vraag aan via WhatsApp</a>` : `<a class="knop" href="${PAD}/compleet-pakket">Bekijk en bestel</a>`}</div>`).join("")}
<h2 style="margin-top:2em">Wat er niet bij zit</h2><ul><li>De kosten van dierenarts, NVWA, vlucht en vervoerder. Die betaal je zelf aan hen.</li><li>Medisch advies over je dier. Dat geeft je dierenarts.</li><li>Juridisch advies en visumaanvragen. Daarvoor heb je een erkende partij nodig.</li><li>Een garantie dat je dier wordt toegelaten. Daarover beslist de Thaise overheid.</li></ul>
<p>Verdienen wij iets aan een partij die we aanraden, dan zeggen we dat erbij.</p>
</div>`,
    dienst: true,
  },
];
