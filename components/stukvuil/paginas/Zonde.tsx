import { FEITEN } from "@/lib/stukvuil/feiten";
import { moet, type Taal } from "@/lib/stukvuil/model";
import { PADEN } from "@/lib/stukvuil/paden";
import type { BronNaam } from "@/lib/stukvuil/bronnen";
import Bron from "../Bron";
import Pagina from "../Pagina";
import Winst, { type Zet } from "../Winst";

const r = (s: string) => moet(s).rook;
/** kg rook per jaar, uit hetzelfde rekenmodel als de 500 spullen. */
const WINST = {
  koe: (r("biefstuk-150-gram") - r("kipfilet-150-gram")) * 52,
  vlucht: r("vliegticket-naar-barcelona-retour"),
  eten: FEITEN.eten.rook,
  kleren: r("spijkerbroek") + 4 * r("wit-t-shirt"),
  droger: r("droogbeurt-in-de-droger") * 80,
  tasjes: r("plastic-tasje") * 30,
};
const ZET: Record<Taal, Record<keyof typeof WINST, [string, string]>> = {
  nl: {
    koe: ["Eén keer per week kip in plaats van biefstuk", "Gerekend met vlees van runderen die alleen voor vlees leven. Vlees van een oude melkkoe zit op ongeveer een derde daarvan, en staat dan nog steeds hoog."],
    vlucht: ["Eén keer niet naar Barcelona vliegen", "Heen en terug, één persoon. Je mag natuurlijk gewoon gaan. Weet alleen dat je daarna niet meer over tasjes hoeft te beginnen."],
    eten: ["Alles opeten wat je koopt", "Gemiddeld 25,5 kilo per persoon per jaar, plus wat het kostte om te maken. Dit is de enige op de lijst waar je direct geld aan overhoudt."],
    kleren: ["Eén spijkerbroek en vier T-shirts minder kopen", "Je hebt ze al. Ze liggen onderop."],
    droger: ["Tachtig keer de waslijn in plaats van de droger", "Je kleren gaan er ook langer van mee. Het pluis in het filter was ooit je trui."],
    tasjes: ["Een jaar lang geen plastic tasje", "Goed voor de gracht, want daar horen ze niet. In rook stelt het niets voor. Juist hierover hebben we het jaren gehad."],
  },
  en: {
    koe: ["Chicken instead of steak once a week", "Worked out with meat from cattle kept for beef only. Meat from an old dairy cow comes in at about a third of that, and still ranks high."],
    vlucht: ["Skipping one flight to Barcelona", "Return, one person, from Amsterdam. Of course you may just go. But after that you no longer get to lecture anyone about bags."],
    eten: ["Eating everything you buy", "On average 25.5 kilos per person per year in the Netherlands, plus what it took to make. The only one on this list that puts money straight back in your pocket."],
    kleren: ["Buying one pair of jeans and four T-shirts fewer", "You already own them. They are at the bottom of the pile."],
    droger: ["Eighty times the washing line instead of the dryer", "Your clothes last longer too. The fluff in the filter used to be your jumper."],
    tasjes: ["A whole year without plastic bags", "Good for the canal, because they do not belong there. In smoke it is next to nothing. And this is the one we spent years talking about."],
  },
};
type Rij = [string, string, BronNaam | null];
const T = {
  nl: {
    h: "Zonde", z: "Je hoeft niet van bomen te houden om een hekel te hebben aan geld weggooien.",
    g: "Dit ligt er nu voor het oprapen",
    gl: [
      ["€ 100", "Zoveel eten gooide je vorig jaar weg, gemiddeld per persoon. Brood staat bovenaan. Vraag het je huisgenoten en niemand heeft het gedaan: 81 procent denkt minder weg te gooien dan gemiddeld.", "voeding"],
      ["€ 129 mln", "Aan statiegeld bleef in 2025 liggen. Dat is de grootste fooi van Nederland.", "statiegeld"],
      ["1 op 6", "Zoveel van je kleren heb je nooit gedragen. Bij een gemiddelde kast zijn dat er ongeveer 21. Daar zit vast iets bij voor Marktplaats.", "kast"],
      ["1 la", "Met daarin je vorige telefoon, en die daarvoor. Ze worden elk jaar minder waard en jij wordt er niet jonger van.", null],
    ] as Rij[],
    w: "Wat scheelt nou echt?", wi: "Je hoort over alles dat het moet. Maar niemand zegt erbij dat het ene vierhonderd keer zoveel doet als het andere.", wn: "Per persoon per jaar, in kilo's rook. De aantallen zijn voorbeelden.",
    a: "Wat er al lukt", ai: "Het gaat niet alleen maar slecht. Dat verkoopt alleen minder kranten.",
    al: [
      ["176 kilo", "Restafval per persoon in 2025. Zo weinig was het sinds 1993 niet meer.", "cbs"],
      ["Min 29%", "We gooien bijna een derde minder eten weg dan in 2015. Zonder dat iemand je er een lintje voor gaf.", "voeding"],
      ["89%", "Van het verpakkingsglas wordt weer glas of iets anders nuttigs. Glas is hier gewoon heel goed in.", "verpact"],
      ["86%", "Van de blikjes met statiegeld komt terug. Vijftien cent doet meer dan honderd posters.", "statiegeld"],
      ["63 gram", "Per kilometer voor een elektrische auto, alles meegerekend. Een benzineauto zit op 235. Maken kost meer, maar na ongeveer 17.000 kilometer sta je quitte.", "icct"],
    ] as Rij[],
    n: "Waar het nog te halen valt", ni: "Hier laten we met zijn allen het meeste liggen. Bij de helft hiervan kun jij weinig doen, en dat mag ook weleens gezegd worden.",
    nl: [
      ["Eten", "Bijna een derde van de grijze bak. Het is zwaar, nat, en je had het nog kunnen opeten. Apart gehouden wordt het gas en compost.", "rws"],
      ["Plastic", "Ongeveer de helft van de verpakkingen wordt gerecycled. De rest is vaak een laagje van dit op een laagje van dat. Dat kan een fabrikant oplossen. Jij niet.", "verpact"],
      ["Kleding", "Europeanen danken 16 kilo per persoon per jaar af, en nog geen 5 kilo wordt apart ingezameld. Van een oude trui een nieuwe maken lukt pas op kleine schaal.", "textiel"],
      ["Telefoons", "Bij een telefoon zit ruim 70 procent van de rook in alles behalve gebruiken. Een jaar langer ermee doen is dus de hele truc. Vaak is alleen de accu moe. Dat heeft iedereen weleens.", "eeb"],
      ["Reparatie", "Sinds 31 juli 2026 heb je in Europa recht op reparatie van onder meer wasmachines en telefoons. Nederland was te laat met de wet. Die lag ook nog bij de reparateur.", "reparatie"],
      ["Boten", "Polyester vergaat niet, en voor oude boten is nog geen goede verwerking. Ze liggen dus in jachthavens te wachten tot iemand anders het oplost.", null],
    ] as Rij[],
    s: "Drie dingen. Meer vragen we niet.", sl: ["Eet op wat je hebt gekocht.", "Doe er een jaar langer mee.", "Gooi het in de goede bak."], se: "Klaar. Je hoeft geen sandalen te kopen.",
  },
  en: {
    h: "What a waste", z: "You do not have to love trees to hate throwing money away.",
    g: "Lying around for the taking",
    gl: [
      ["€ 100", "That is how much food the average person in the Netherlands threw out last year. Bread comes first. Ask around the house and nobody did it: 81 percent think they waste less than average.", "voeding"],
      ["€ 129 m", "In bottle deposits went unclaimed in the Netherlands in 2025. The biggest tip in the country.", "statiegeld"],
      ["1 in 6", "That share of your clothes has never been worn. In an average Dutch wardrobe that makes about 21 items. Surely one of them will sell.", "kast"],
      ["1 drawer", "Holding your last phone, and the one before. They lose value every year and you are not getting younger either.", null],
    ] as Rij[],
    w: "What really makes a difference?", wi: "You get told to do everything. Nobody mentions that one thing does about four hundred times as much as another.", wn: "Per person per year, in kilos of smoke. The numbers are examples.",
    a: "What already works", ai: "It is not all bad news. Good news just sells fewer papers.",
    al: [
      ["176 kilos", "Of general waste per person in the Netherlands in 2025. It had not been that low since 1993.", "cbs"],
      ["Down 29%", "The Dutch throw out almost a third less food than in 2015. And nobody got a medal.", "voeding"],
      ["89%", "Of glass packaging gets recycled. Glass is simply very good at this.", "verpact"],
      ["86%", "Of deposit cans come back. Fifteen cents does more than a hundred posters.", "statiegeld"],
      ["63 grams", "Per kilometre for an electric car, everything included. A petrol car makes 235. Building one takes more, but after about 17,000 kilometres you are even.", "icct"],
    ] as Rij[],
    n: "Where there is more to win", ni: "This is where all of us together leave the most behind. About half of it is out of your hands, and that deserves saying too.",
    nl: [
      ["Food", "Almost a third of the grey bin. It is heavy, wet, and you could have eaten it. Kept apart it becomes gas and compost.", "rws"],
      ["Plastic", "About half of the packaging gets recycled. The rest is often a layer of this on a layer of that. A manufacturer can fix it. You cannot.", "verpact"],
      ["Clothes", "Europeans discard 16 kilos per person per year, and less than 5 is collected separately. Turning an old jumper into a new one still only works on a small scale.", "textiel"],
      ["Phones", "Over 70 percent of a phone's smoke comes from everything except using it. So keeping it a year longer is the whole trick. Often only the battery is tired. Happens to everyone.", "eeb"],
      ["Repair", "Since 31 July 2026 Europeans have a right to repair for washing machines, phones and more. The Netherlands was late with its law. It was still at the repair shop.", "reparatie"],
      ["Boats", "Polyester does not rot, and there is no good way yet to process old boats. So they sit in marinas waiting for someone else to sort it out.", null],
    ] as Rij[],
    s: "Three things. That is all we ask.", sl: ["Eat what you bought.", "Keep it a year longer.", "Use the right bin."], se: "Done. No need to buy sandals.",
  },
};
const Stand = ({ rijen }: { rijen: Rij[] }) => <ul className="sv-stand">{rijen.map(([a, b, c]) => <li key={a}><b>{a}</b><div><p>{b}</p>{c && <p><Bron b={c} /></p>}</div></li>)}</ul>;

export default function Zonde({ taal }: { taal: Taal }) {
  const t = T[taal];
  const zetten: Zet[] = (Object.keys(WINST) as (keyof typeof WINST)[]).map((id) => ({ id, naam: ZET[taal][id][0], uitleg: ZET[taal][id][1], rook: WINST[id], euro: id === "eten" ? FEITEN.eten.euro : undefined }));
  // vaste, onlogische volgorde zodat de lijst niets verraadt
  const volgorde = ["tasjes", "eten", "droger", "koe", "kleren", "vlucht"];
  zetten.sort((a, b) => volgorde.indexOf(a.id) - volgorde.indexOf(b.id));
  return (
    <Pagina taal={taal} pad="zonde" wissel={PADEN.zonde[taal === "nl" ? "en" : "nl"]}>
      <div className="sv-held"><div><h1>{t.h}</h1><p className="sv-zin">{t.z}</p></div></div>
      <section className="sv-vak"><h2>{t.g}</h2><Stand rijen={t.gl} /></section>
      <section className="sv-spelvak"><div className="sv-vak"><h2>{t.w}</h2><p className="sv-intro">{t.wi}</p><Winst taal={taal} zetten={zetten} /><p className="sv-klein">{t.wn} <Bron b="owid" />. <Bron b="defra" />. <Bron b="voeding" />.</p></div></section>
      <section className="sv-vak"><h2>{t.a}</h2><p className="sv-intro">{t.ai}</p><Stand rijen={t.al} /></section>
      <section className="sv-zwart"><div className="sv-vak"><h2>{t.n}</h2><p className="sv-intro">{t.ni}</p><div className="sv-breed"><Stand rijen={t.nl} /></div></div></section>
      <section className="sv-vak"><h2>{t.s}</h2><ol className="sv-slot">{t.sl.map((x) => <li key={x}>{x}</li>)}</ol><p className="sv-intro">{t.se}</p></section>
    </Pagina>
  );
}
