import { FEITEN } from "@/lib/stukvuil/feiten";
import type { Taal } from "@/lib/stukvuil/model";
import { PADEN } from "@/lib/stukvuil/paden";
import type { BronNaam } from "@/lib/stukvuil/bronnen";
import Bron from "../Bron";
import Leeftijd from "../Leeftijd";
import Pagina from "../Pagina";
import Reis, { type Halte } from "../Reis";

const HALTES: Record<Taal, Halte[]> = {
  nl: [
    { kop: "Hij vertrekt", tekst: <>Gemiddeld 128 gram per dag. Je trekt door, en voor jou is het klaar. Voor hem begint het net. <Bron b="rose" /></> },
    { kop: "Ruzie in de buis", tekst: <>Vochtige doekjes vallen niet uit elkaar, ook niet als het pak dat belooft. Samen met frituurvet worden ze een prop. Dat kost ons 22 tot 26 miljoen euro per jaar. <Bron b="rioned" /></> },
    { kop: "Hij wordt opgegeten", tekst: "In de zuivering zeven ze eerst alles eruit wat er niet hoort: doekjes, wattenstaafjes, een gebit. Daarna krijgen bacteriën lucht en gaan ze aan tafel. Het zijn de enige gasten die nooit klagen over de kaart." },
    { kop: "Hij geeft gas", tekst: <>Wat overblijft heet slib en gaat in een warme tank. Daar laten andere bacteriën winden, en die winden vangen we op. In 2023 was dat bijna 131 miljoen kuub biogas. <Bron b="biogas" /></> },
    { kop: "Hij wordt kunstmest", tekst: <>In jouw boodschap zit fosfaat, en zonder fosfaat groeit er niets. Een paar zuiveringen halen het eruit als witte korrels. Zo kun je in theorie je eigen aardappel voeden. <Bron b="struviet" /></> },
    { kop: "Het einde", tekst: <>Het meeste slib gaat de oven in. Op het land mag het in Nederland bijna nergens, want er zitten ook zware metalen en medicijnresten in. In 2024 was het 1,35 miljard kilo, nat gewogen. <Bron b="slib" /></> },
  ],
  en: [
    { kop: "Off it goes", tekst: <>128 grams a day on average. You flush, and for you it is over. For this one it has just begun. <Bron b="rose" /></> },
    { kop: "Trouble in the pipe", tekst: <>Wet wipes do not fall apart, even if the pack says so. Together with frying fat they form a plug. That costs the Dutch 22 to 26 million euros a year. <Bron b="rioned" /></> },
    { kop: "It gets eaten", tekst: "At the sewage works they first sieve out what does not belong: wipes, cotton buds, somebody's teeth. Then bacteria get air and sit down to dinner. The only guests who never complain about the menu." },
    { kop: "It passes gas", tekst: <>What is left is called sludge and goes into a warm tank. Other bacteria break wind in there, and we catch it. In 2023 that gave almost 131 million cubic metres of biogas. <Bron b="biogas" /></> },
    { kop: "It becomes fertiliser", tekst: <>Your contribution contains phosphate, and nothing grows without phosphate. A few works take it out as white grains. In theory you can feed your own potato. <Bron b="struviet" /></> },
    { kop: "The end", tekst: <>Most Dutch sludge goes into a furnace. You can hardly spread it on fields, because it also holds heavy metals and traces of medicine. In 2024 it came to 1.35 billion kilos, weighed wet. <Bron b="slib" /></> },
  ],
};
const T = {
  nl: {
    h: "De reis van je grote boodschap", z: "De koning doet het. Je baas doet het. En niemand vraagt ooit waar het blijft.",
    reis: "Zes haltes, geen terugreis", l: "Hoeveel heb jij al geproduceerd?", li: "Zet je leeftijd goed. Dit is waarschijnlijk het grootste dat je ooit hebt gemaakt.", ln: "Gerekend met het gemiddelde van volwassenen, vanaf je geboorte. Als baby deed je minder, al vonden je ouders van niet.",
    w: "Wat mag er door de wc?", wi: "Poep, plas, papier. De rest is een verzoek om een loodgieter.",
    lijst: [
      ["Doekjes", "Ook die waar ‘doorspoelbaar’ op staat. In de buis haken ze in elkaar als oude vrienden.", "rioned"],
      ["Frituurvet", "Bij 38 procent van de mensen belandt het nog in gootsteen of wc. Het stolt halverwege. Terug in de fles en naar het inzamelpunt: daar maken ze er brandstof van.", "vet"],
      ["Medicijnen", "De bacteriën in de zuivering kunnen er weinig mee. De apotheek of milieustraat neemt ze aan.", null],
      ["Goudvis", "Veel te groot voor de afvoer en te klein voor een plechtigheid. De grijze bak, zachtjes.", null],
    ] as [string, string, BronNaam | null][],
  },
  en: {
    h: "The journey of your number two", z: "The king does it. Your boss does it. And nobody ever asks where it ends up.",
    reis: "Six stops, no way back", l: "How much have you produced so far?", li: "Set your age. This is probably the biggest thing you have ever made.", ln: "Worked out with the adult average, from birth. As a baby you did less, whatever your parents say.",
    w: "What may go down the toilet?", wi: "Poo, pee, paper. Anything else is a request for a plumber.",
    lijst: [
      ["Wipes", "Including the ones marked ‘flushable’. In the pipe they link arms like old friends.", "rioned"],
      ["Frying fat", "38 percent of the Dutch still let it end up in the sink or toilet. It sets halfway. Back in the bottle and to a collection point: they turn it into fuel.", "vet"],
      ["Medicine", "The bacteria at the sewage works can do little with it. Take it back to the pharmacy or the recycling centre.", null],
      ["Goldfish", "Far too big for the pipe and too small for a ceremony. The grey bin, gently.", null],
    ] as [string, string, BronNaam | null][],
  },
};
export default function Wc({ taal }: { taal: Taal }) {
  const t = T[taal];
  return (
    <Pagina taal={taal} pad="wc" wissel={PADEN.wc[taal === "nl" ? "en" : "nl"]}>
      <div className="sv-held"><div><h1>{t.h}</h1><p className="sv-zin">{t.z}</p></div></div>
      <Reis titel={t.reis} haltes={HALTES[taal]} />
      <section className="sv-vak"><h2>{t.l}</h2><p className="sv-intro">{t.li}</p><Leeftijd taal={taal} poep={FEITEN.poep} plas={FEITEN.plas} /><p className="sv-klein sv-ruim">{t.ln} <Bron b="rose" /></p></section>
      <section className="sv-zwart"><div className="sv-vak"><h2>{t.w}</h2><p className="sv-intro">{t.wi}</p>
        <ul className="sv-stand sv-breed">{t.lijst.map(([a, b, c]) => <li key={a}><b>{a}</b><div><p>{b}</p>{c && <p><Bron b={c} /></p>}</div></li>)}</ul>
      </div></section>
    </Pagina>
  );
}
