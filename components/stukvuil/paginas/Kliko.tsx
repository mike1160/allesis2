import { FEITEN } from "@/lib/stukvuil/feiten";
import { SOORTEN } from "@/lib/stukvuil/bakken";
import type { Taal } from "@/lib/stukvuil/model";
import { PADEN } from "@/lib/stukvuil/paden";
import Bakspel, { type Raadsel } from "../Bakspel";
import Bron from "../Bron";
import Oven, { type Stap } from "../Oven";
import Pagina from "../Pagina";
import Rontgen, { type Deel } from "../Rontgen";

const K = FEITEN.kliko;
const kleur = { gft: SOORTEN.eetbaar.kleur, papier: SOORTEN.papier.kleur, plastic: SOORTEN.plastic.kleur, luiers: "#FF8FB3", textiel: SOORTEN.textiel.kleur, glas: SOORTEN.glas.kleur, metaal: SOORTEN.metaal.kleur, overig: SOORTEN.overig.kleur };
const STUKS: Record<keyof typeof K, number> = { gft: 31, papier: 20, plastic: 14, luiers: 6, textiel: 5, glas: 4, metaal: 3, overig: 17 };
const DEEL: Record<Taal, Record<keyof typeof K, [string, string | null]>> = {
  nl: {
    gft: ["Eten, schillen en ondefinieerbare drab", "Bijna een derde is eten, schil of iets waar de sorteerders geen naam meer voor hadden. Het is vooral water. Je laat dus water verbranden, en dat gaat precies zo goed als het klinkt."],
    papier: ["Papier en karton", "Een vijfde is papier. Een deel daarvan is zakdoek en keukenrol en mag blijven. De rest was een doos."],
    plastic: ["Plastic", "Veel lucht, weinig gewicht. In sommige gemeenten vissen machines dit er achteraf uit. Die klagen niet over de geur."],
    luiers: ["Luiers en incontinentiemateriaal", null],
    textiel: ["Kleding en lappen", "Dit weegt bij elkaar ruim acht kilo per persoon per jaar. Ergens in die berg zit de trui die je nog zocht."],
    glas: ["Glas", "Glas brandt niet. Het gaat de oven in als pot en komt eruit als hete pot."],
    metaal: ["Blik en ander metaal", "Dit halen ze na de oven alsnog uit de as, met een magneet. Het blik wint altijd."],
    overig: ["Al het andere", null],
  },
  en: {
    gft: ["Food, peel and unidentifiable sludge", "Almost a third is food, peel or something the sorters no longer had a name for. It is mostly water. So you are paying to burn water, which goes about as well as it sounds."],
    papier: ["Paper and card", "One fifth is paper. Some of it is tissues and kitchen roll and may stay. The rest used to be a box."],
    plastic: ["Plastic", "Lots of air, little weight. Some councils let machines fish this out afterwards. They do not complain about the smell."],
    luiers: ["Nappies and incontinence pads", null],
    textiel: ["Clothes and rags", "Over eight kilos per person per year. Somewhere in that heap is the jumper you were looking for."],
    glas: ["Glass", "Glass does not burn. It goes into the furnace as a jar and comes out as a hot jar."],
    metaal: ["Cans and other metal", "This gets pulled out of the ash after the fire, with a magnet. The can always wins."],
    overig: ["Everything else", null],
  },
};

const STAPPEN: Record<Taal, Stap[]> = {
  nl: [
    { kop: "Hij valt in een put", tekst: "Een vrachtwagen kiept hem leeg in een bunker zo groot als een kerk. Een grijper husselt alles door elkaar, zodat het gelijkmatig brandt. Jouw banaan ligt nu naast het tapijt van iemand uit Almelo." },
    { kop: "Hij gaat aan", tekst: <>Dertien ovens verbrandden in 2024 samen 6,4 miljard kilo, ook van bedrijven en uit het buitenland. Dat gaf 3,6 miljard kilowattuur stroom, plus warmte voor huizen en fabrieken. Jouw oude matras zet dus ergens koffie. <Bron b="avi" /></> },
    { kop: "Hij is nog niet weg", tekst: <>Verbrand vier kilo en je houdt bijna een kilo as over. Daar halen magneten en machines 147 miljoen kilo metaal uit: lepeltjes, sleutels, blikjes. Dat gaat terug naar de smelterij. <Bron b="avi" /></> },
    { kop: "Je rijdt eroverheen", tekst: <>De rest van de as gaat bijna helemaal onder wegen en in andere grote bouwwerken. Ergens op de snelweg rijd jij over je eigen verleden. <Bron b="avi" /></> },
    { kop: "En wat er uit de pijp komt", tekst: "De rook gaat langs een hele rij filters. De CO2 gaat er wel uit. Ongeveer een derde komt van plastic en ander spul uit aardolie, de rest van papier, hout en eten." },
  ],
  en: [
    { kop: "It drops into a pit", tekst: "A lorry tips it into a bunker the size of a church. A crane stirs the lot so that it burns evenly. Your banana is now lying next to somebody's carpet." },
    { kop: "They light it", tekst: <>Thirteen Dutch furnaces burned 6.4 billion kilos in 2024, including waste from businesses and from abroad. That made 3.6 billion kilowatt hours of power, plus heat for homes and factories. Your old mattress is making somebody coffee. <Bron b="avi" /></> },
    { kop: "It is not gone yet", tekst: <>Burn four kilos and you keep almost one kilo of ash. Magnets and machines pull 147 million kilos of metal out of it: teaspoons, keys, cans. That goes back to the smelter. <Bron b="avi" /></> },
    { kop: "You drive over it", tekst: <>Nearly all of the remaining ash goes under roads and into other big building works. Somewhere on the motorway you are driving over your own past. <Bron b="avi" /></> },
    { kop: "And what comes out of the chimney", tekst: "The smoke passes a whole row of filters. The CO2 does get out. About a third comes from plastic and other things made of oil, the rest from paper, wood and food." },
  ],
};

const RAADSELS: Record<Taal, Raadsel[]> = {
  nl: [
    { n: "Pizzadoos met vetvlekken", goed: "r", waarom: "Vet en papiervezels gaan niet samen. Is de deksel schoon? Scheur hem eraf, die mag wel." },
    { n: "Doos van een diepvriespizza", goed: "o", waarom: "Dit is gewoon karton. Daar zat de pizza nog netjes in folie." },
    { n: "Gebroken drinkglas", goed: "r", waarom: "Drinkglas smelt bij een andere temperatuur dan een jampot. Dat geeft zwakke plekken in nieuwe potten. Doe er wel een krant omheen." },
    { n: "Lege jampot met een restje", goed: "l", waarom: "Uitlepelen is genoeg. De oven van de glasfabriek is heet genoeg voor jouw laatste beetje jam." },
    { n: "Leeg melkpak", goed: "p", waarom: "Het voelt als karton, maar er zit een laagje plastic in en vaak ook aluminium." },
    { n: "Gebruikt keukenpapier", goed: "r", waarom: "De vezels zijn te kort om nog iets van te maken. Dit was de laatste ronde." },
    { n: "Lege batterij", goed: "k", waarom: "In een vuilniswagen kan hij brand veroorzaken. De supermarkt heeft er een ton voor staan, bij de ingang." },
    { n: "Eierschaal", goed: "g", waarom: "Mag gewoon. Weggooien met het doosje mag niet, al scheelt dat een handeling." },
    { n: "Koffiebeker van het station", goed: "r", waarom: "Papier met een regenjas aan. Die krijg je er niet meer uit." },
    { n: "Half blik verf", goed: "k", waarom: "Naar de milieustraat. Je bewaart hem al negen jaar voor het bijwerken, en de kleur klopt niet meer." },
  ],
  en: [
    { n: "Greasy pizza box", goed: "r", waarom: "Grease and paper fibres do not mix. Is the lid clean? Tear it off, that one is fine." },
    { n: "Box from a frozen pizza", goed: "o", waarom: "This is plain card. The pizza was still in its film." },
    { n: "Broken drinking glass", goed: "r", waarom: "Drinking glass melts at a different temperature from a jam jar. It leaves weak spots in new jars. Do wrap it in newspaper." },
    { n: "Empty jam jar with a bit left", goed: "l", waarom: "Scraping it out is enough. The glass furnace can handle your last spoon of jam." },
    { n: "Empty milk carton", goed: "p", waarom: "It feels like card, but there is a layer of plastic inside and often aluminium too." },
    { n: "Used kitchen roll", goed: "r", waarom: "The fibres are too short to become anything else. This was their final round." },
    { n: "Dead battery", goed: "k", waarom: "In a bin lorry it can start a fire. Supermarkets have a tub for them by the door." },
    { n: "Eggshell", goed: "g", waarom: "Perfectly fine. Throwing it in with the box is not, even if it saves a trip." },
    { n: "Coffee cup from the station", goed: "r", waarom: "Paper wearing a raincoat. You will not get it off." },
    { n: "Half a tin of paint", goed: "k", waarom: "Recycling centre. You have kept it nine years for touch-ups, and the colour no longer matches." },
  ],
};

const T = {
  nl: {
    h: "We maken jouw kliko open", z: "Houd je adem in. Er zit meer van jou in dan in je dagboek.",
    r: "Honderd stukjes uit een gewone grijze bak", ri: "De overheid laat restafval met de hand uitzoeken. Mensen staan dan echt aan een lopende band in jouw vuilnis. Dit vonden ze. Haal er eens uit wat er niet in hoefde.",
    rn: "Helemaal leeg krijg je hem niet, want bij dat eten zit ook spul dat niet meer te herkennen was. Maar in Reusel-De Mierden kwamen ze in 2025 op 18,8 kilo per persoon. In Den Haag op 326.",
    o: "En de rest gaat de fik in", b: "Welke bak?", bi: "Tien dingen waar huwelijken op stuklopen. Dit zijn de gewone regels. Je gemeente mag ervan afwijken en doet dat graag.",
    g: "Is dat nou erg?", gi: "Het antwoord is saaier dan je hoopt: het is vooral zonde.",
    l: [
      ["1 keer", "Wat verbrandt, is op. Een krat papier kan een aantal rondes mee, of één keer branden. Daarna is het as, en as kun je niet lezen.", null],
      ["1,8 mld kg", "Zoveel werd er in 2024 in Nederland nog gestort, zoals asbest en vervuilde grond. Huisvuil zit daar niet bij.", "avi"],
      ["9 procent", "Zoveel plastic afval werd in 2019 wereldwijd gerecycled. De helft ging naar een stortplaats, ruim een vijfde belandde nergens goed.", "oeso"],
      ["121 kilo", "Restafval per persoon in gemeenten waar je per zak of per keer betaalt. In de andere gemeenten was het 217. Mensen worden heel precies zodra het geld kost.", "diftar"],
    ] as [string, string, "avi" | "oeso" | "diftar" | null][],
  },
  en: {
    h: "We are opening your bin", z: "Hold your breath. It knows more about you than your diary does.",
    r: "A hundred pieces from an ordinary grey bin", ri: "The Dutch government has general waste sorted by hand. Real people stand at a real conveyor belt in your rubbish. This is what they found. Take out whatever did not need to be there.",
    rn: "You will not get it completely empty, because the food part includes things nobody could identify. But in the village of Reusel-De Mierden they got down to 18.8 kilos per person in 2025. The Hague needed 326.",
    o: "And the rest goes up in flames", b: "Which bin?", bi: "Ten things that end marriages. These are the standard Dutch rules. Your council may differ, and loves to.",
    g: "So is that bad?", gi: "The answer is duller than you hoped: mostly it is a waste.",
    l: [
      ["Once", "What burns is finished. A crate of paper can go around several times, or burn once. After that it is ash, and you cannot read ash.", null],
      ["1.8 bn kg", "That much still went to Dutch landfill in 2024, such as asbestos and polluted soil. No household rubbish in there.", "avi"],
      ["9 percent", "That is how much plastic waste was recycled worldwide in 2019. Half went to landfill, over a fifth ended up nowhere good.", "oeso"],
      ["121 kilos", "General waste per person in Dutch councils that charge per bag. Elsewhere it was 217. People get very precise once it costs money.", "diftar"],
    ] as [string, string, "avi" | "oeso" | "diftar" | null][],
  },
};

export default function Kliko({ taal }: { taal: Taal }) {
  const t = T[taal];
  const delen: Deel[] = (Object.keys(K) as (keyof typeof K)[]).map((id) => ({ id, naam: DEEL[taal][id][0], uit: DEEL[taal][id][1], stuks: STUKS[id], procent: K[id], kleur: kleur[id] }));
  return (
    <Pagina taal={taal} pad="kliko" wissel={PADEN.kliko[taal === "nl" ? "en" : "nl"]}>
      <div className="sv-held"><div><h1>{t.h}</h1><p className="sv-zin">{t.z}</p></div></div>
      <section className="sv-vak">
        <h2>{t.r}</h2><p className="sv-intro">{t.ri}</p>
        <Rontgen taal={taal} delen={delen} kilo={FEITEN.rest} />
        <p className="sv-intro sv-ruim">{t.rn}</p>
        <p className="sv-klein sv-ruim"><Bron b="rws" />. <Bron b="cbs" />.</p>
      </section>
      <Oven titel={t.o} stappen={STAPPEN[taal]} />
      <section className="sv-vak"><h2>{t.b}</h2><p className="sv-intro">{t.bi}</p><Bakspel taal={taal} raadsels={RAADSELS[taal]} /></section>
      <section className="sv-zwart"><div className="sv-vak">
        <h2>{t.g}</h2><p className="sv-intro">{t.gi}</p>
        <ul className="sv-stand">{t.l.map(([a, b, c]) => <li key={a}><b>{a}</b><div><p>{b}</p>{c && <p><Bron b={c} /></p>}</div></li>)}</ul>
      </div></section>
    </Pagina>
  );
}
