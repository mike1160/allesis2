import Link from "next/link";
import { FEITEN, KG_PER_SECONDE } from "@/lib/stukvuil/feiten";
import { rond } from "@/lib/stukvuil/getal";
import { kort, moet, PRODUCTEN, type Taal } from "@/lib/stukvuil/model";
import { PADEN } from "@/lib/stukvuil/paden";
import { VORMEN } from "@/lib/stukvuil/vormen";
import Berg from "../Berg";
import Bon from "../Bon";
import Bron from "../Bron";
import Dag from "../Dag";
import HogerLager from "../HogerLager";
import Pagina from "../Pagina";
import Teller from "../Teller";
import VoorNa, { type Geval } from "../VoorNa";

const S = FEITEN.stromen, GROF = FEITEN.perPersoon - FEITEN.rest - S.gft - S.papier - S.pmd - S.glas;
const perDag = (kg: number) => (kg * 1000) / 365;

const GEVALLEN: [string, Record<Taal, [string, string, string]>][] = [
  ["smartphone", {
    nl: ["Voor een paar gram goud, koper en kobalt gaan er kilo's steen door de molen. Die blijven daar liggen.", "Je kijkt er een paar uur per dag op. Stroom kost dat bijna niets.", "Hij gaat in een la, bij de vorige. Inleveren levert vaak nog geld op."],
    en: ["A few grams of gold, copper and cobalt mean kilos of rock through the crusher. Those stay behind.", "You stare at it for hours a day. That takes next to no electricity.", "It goes in a drawer, next to the last one. Handing it in often still pays."],
  }],
  ["spijkerbroek", {
    nl: ["Katoen verbouwen, spinnen, verven, wassen, en nog een keer wassen zodat hij oud lijkt.", "Hij wordt steeds lekkerder. Dit is het enige product dat daarop vooruitgaat.", "Kapot bij het kruis? De kleermaker. Echt op? De textielbak, want ook van lappen maken ze nog iets."],
    en: ["Grow the cotton, spin it, dye it, wash it, then wash it again so it looks old.", "It only gets more comfortable. Few products can say that.", "Torn at the crotch? See a tailor. Truly finished? Textile bank, because rags are still worth something."],
  }],
  ["boormachine", {
    nl: ["Motor, magneten, koper, een koffer met vakjes voor dingen die je kwijtraakt.", "Een paar gaten per jaar. De rest van de tijd bewaakt hij de schuur.", "Leen hem uit en hij verdient zichzelf terug in biertjes."],
    en: ["Motor, magnets, copper, a case with slots for things you will lose.", "A few holes a year. The rest of the time it guards the shed.", "Lend it out and it pays for itself in beer."],
  }],
  ["biefstuk-150-gram", {
    nl: ["Een koe eet jaren, boert ertussendoor en laat een hoop achter. Letterlijk.", "Drie minuten per kant. Daarna vijf minuten laten rusten, wat niemand doet.", "Een plastic bakje, en morgen de rest. Daar hebben we een aparte pagina voor."],
    en: ["A cow eats for years, burps in between and leaves quite a pile. Literally.", "Three minutes a side. Then rest it for five, which nobody does.", "A plastic tray, and tomorrow the rest of it. We have a separate page for that."],
  }],
  ["leren-schoenen", {
    nl: ["Huid, looierij, lijm. Alles wat om de schoen heen is weggesneden blijft achter.", "Twee weken blaren, daarna jaren plezier.", "Nieuwe zool eronder en ze kunnen weer. Zo deed je opa dat ook, en die was zuinig."],
    en: ["Hide, tannery, glue. Everything cut away around the shoe stays behind.", "Two weeks of blisters, then years of joy.", "A new sole and off they go again. Your grandad did that, and he was careful with money."],
  }],
];

const T = {
  nl: {
    h1: ["Jij bent", "een stuk", "vuil."],
    onder: "Rustig. Ik ook. Alles wat je koopt, eet en weggooit laat iets achter, en het grootste deel heb je nog nooit gezien.",
    tel1: "Sinds je deze pagina opende gooide Nederland ", tel2: " kilo weg.", telSr: "Nederland gooit thuis elke seconde ongeveer 254 kilo weg.",
    speel: "Pak iets op en gooi ermee. Daar is het voor.", tik: "Tik iets aan. Het springt op.", knop: "Zoek je eigen spullen op",
    bonKop: "Jouw bonnetje van vorig jaar",
    bon1: <>444 kilo per persoon. Dat is wat er in één jaar uit een gemiddeld Nederlands huis naar buiten gaat, baby&apos;s en oma&apos;s meegerekend. Je hebt ervoor betaald in de winkel, en daarna nog een keer om het te laten ophalen.</>,
    bon2: "Gooi je minder weg dan gemiddeld? Dat denkt bijna iedereen. Rekenkundig komt dat niet uit.",
    bon: { kop: "NEDERLAND BV, AFD. VUIL", r: ["Grijze bak", "Groente, fruit, tuin", "Oud papier", "Plastic, blik, pak", "Glas", "Grof spul en puin"], tot: "Totaal per persoon", voet: "Ruilen kan niet. Bedankt en tot morgen." },
    voorKop: "Het meeste afval heb je nooit gezien",
    voorTekst: "Wat in je bak ligt is het staartje. Voor een ding in de winkel ligt, is er al gegraven, gesneden en weggegooid. Zweedse onderzoekers hebben het voor een paar spullen nagewogen. De zakken hieronder kloppen op schaal.",
    dag: "Eén dag uit jouw leven, in een zak",
    momenten: [
      ["06:58", 0, "De eerste van de dag", "Die telt hier niet mee. Hij krijgt een eigen pagina, want hij maakt een langere reis dan jij vandaag."],
      ["07:40", perDag(S.gft), "Koffiedik, schil, korst", "Nog niet wakker en al een half pond groente- en fruitafval. Hier zit de tuin ook bij. Of je nou een tuin hebt of niet."],
      ["10:15", perDag(S.papier), "De bel", "Doos in een doos, met papier eromheen en een briefje dat je bedankt. Het ding zelf past in je hand."],
      ["13:00", perDag(S.pmd), "Lunch in een jasje", "Folie, bakje, dopje, pakje. Het weegt niets en neemt de hele bak in beslag."],
      ["18:30", perDag(FEITEN.rest), "De grijze bak", "De grote klapper. Bijna een pond per dag dat nergens anders in kon. Of waar je geen zin in had."],
      ["21:00", perDag(S.glas), "Eén glaasje", "Eén fles per week is ook zo'n pondje. Wie er meer wegbrengt, gaat graag als het donker is."],
      ["23:30", perDag(GROF), "En je slaapt al bijna", "Ooit ging er een keuken uit, een bank, een schutting. Uitgesmeerd over alle dagen is dit jouw deel van vandaag."],
    ] as [string, number, string, string][],
    dagBron: "Dit zijn gemiddelden per dag, gemaakt van de jaarcijfers van het",
    spelKop: "Denk je dat je het aanvoelt?",
    spelTekst: "We hebben van 500 dingen uitgerekend hoeveel rook erbij vrijkomt. Zo noemen we hier CO2, want daar kun je je iets bij voorstellen.",
    lijstKop: "500 spullen. Die van jou zit erbij.", lijstTekst: "Van kroket tot zeiljacht: wat het kost om te maken, wat er overblijft en in welke bak het hoort. Met bij elk ding iets wat de verkoper er niet bij vertelde.", lijstKnop: "Naar de 500 spullen",
    d1: ["Wat zit er in jouw kliko?", "We halen hem leeg, gooien de rest in de oven en rijden er daarna overheen.", "Open de bak"],
    d2: ["Waar gaat hij heen na het doortrekken?", "Je ziet hem elke dag vertrekken en hebt nooit gevraagd waarheen.", "Reis mee"],
    slotKop: "Wat heb je eraan?", slot: "Honderd euro per jaar, om te beginnen. Zoveel koop je aan eten dat je weggooit. Verder een paar feiten waarmee je elk verjaardagsfeest kapotmaakt.", slotKnop: "Bekijk wat zonde is",
  },
  en: {
    h1: ["You are", "a piece", "of dirt."],
    onder: "Relax. So am I. Everything you buy, eat and throw out leaves something behind, and most of it you have never seen.",
    tel1: "Since you opened this page, the Dutch have thrown out ", tel2: " kilos.", telSr: "Dutch homes throw out about 254 kilos every second.",
    speel: "Pick something up and throw it. That is what it is for.", tik: "Tap something. It jumps.", knop: "Look up your own stuff",
    bonKop: "Your receipt for last year",
    bon1: <>444 kilos per person. That is what leaves the average Dutch home in a year, babies and grandmothers included. You paid for it in the shop, and then again to have it taken away.</>,
    bon2: "Do you throw out less than average? Almost everybody thinks so. The maths does not agree.",
    bon: { kop: "THE NETHERLANDS, DIRT DEPT.", r: ["Grey bin", "Food and garden", "Paper", "Plastic, cans, cartons", "Glass", "Bulky stuff, rubble"], tot: "Total per person", voet: "No refunds. Thank you, see you tomorrow." },
    voorKop: "You never saw most of your rubbish",
    voorTekst: "What is in your bin is only the tail end. Before a thing reaches the shop, people have dug, cut and thrown away. Swedish researchers weighed it for a handful of products. The bags below are to scale.",
    dag: "One day of your life, in a bag",
    momenten: [
      ["06:58", 0, "First of the day", "That one does not count here. It gets its own page, because it travels further than you will today."],
      ["07:40", perDag(S.gft), "Grounds, peel, crust", "Barely awake and already half a pound of food and garden waste. Whether or not you have a garden."],
      ["10:15", perDag(S.papier), "The doorbell", "A box in a box, wrapped in paper, with a note to say thanks. The thing itself fits in your hand."],
      ["13:00", perDag(S.pmd), "Lunch in a jacket", "Film, tray, cap, carton. It weighs nothing and fills the whole bin."],
      ["18:30", perDag(FEITEN.rest), "The grey bin", "The big one. Almost half a kilo a day that had nowhere else to go. Or that you could not be bothered with."],
      ["21:00", perDag(S.glas), "Just the one glass", "One bottle a week adds up to about this. People with more prefer to go after dark."],
      ["23:30", perDag(GROF), "And you are nearly asleep", "Once there was an old kitchen, a sofa, a fence. Spread over all your days, this is today's share."],
    ] as [string, number, string, string][],
    dagBron: "These are daily averages, worked out from the yearly figures of",
    spelKop: "Think you have a feel for this?",
    spelTekst: "For 500 things we worked out how much smoke they make. That is our word for CO2, because you can picture smoke.",
    lijstKop: "500 things. Yours is in there.", lijstTekst: "From croquette to sailing yacht: what it takes to make, what is left and which bin it goes in. Each with something the salesman left out.", lijstKnop: "See the 500 things",
    d1: ["What is in your bin?", "We empty it, throw the rest in the furnace and then drive over it.", "Open the lid"],
    d2: ["Where does it go after you flush?", "You see it off every day and never once asked where to.", "Come along"],
    slotKop: "What is in it for you?", slot: "A hundred euros a year, for a start. That is how much food the average person in the Netherlands buys and throws out. Plus a few facts that will ruin any birthday party.", slotKnop: "See what a waste",
  },
};

export default function Home({ taal }: { taal: Taal }) {
  const t = T[taal], r = (n: number) => `${rond(n, taal, 4)} kg`;
  const labels = VORMEN.map((v) => { const p = moet(v.slug); return { slug: p.slug, naam: p.naam[taal], zin: p.zin[taal] }; });
  const gevallen: Geval[] = GEVALLEN.map(([slug, tekst]) => {
    const p = moet(slug), [voor, tijdens, na] = tekst[taal];
    return { slug, naam: p.naam[taal], ding: p.afval - p.verpakking + p.op, puin: p.puin!, maken: p.maken + p.inpakken, gebruiken: p.gebruiken, voor, tijdens, na };
  });
  const kaarten = [moet("wit-t-shirt"), moet("biefstuk-150-gram"), ...PRODUCTEN.filter((p, i) => i % 3 === 0 && p.rook > 0.005)].map((p) => { const k = kort(p, taal); return { s: k.s, n: k.n, z: k.z, r: k.r }; });
  return (
    <Pagina taal={taal} wissel={PADEN.home[taal === "nl" ? "en" : "nl"]}>
      <Berg taal={taal} labels={labels}>
        <h1>{t.h1.map((x) => <span key={x} data-blok>{x} </span>)}</h1>
        <p data-blok>{t.onder}</p>
        <p data-blok><span className="sv-sr">{t.telSr}</span><span aria-hidden="true">{t.tel1}</span><Teller perSeconde={KG_PER_SECONDE} taal={taal} /><span aria-hidden="true">{t.tel2}</span></p>
        <Link href={PADEN.spullen[taal]} className="sv-knop" data-blok>{t.knop}</Link>
        <p className="sv-speel" data-blok><span className="sv-muis">{t.speel}</span><span className="sv-vinger">{t.tik}</span></p>
      </Berg>

      <section className="sv-vak sv-bon-sectie">
        <div>
          <h2>{t.bonKop}</h2>
          <p className="sv-intro">{t.bon1}</p>
          <p className="sv-intro">{t.bon2}</p>
          <p className="sv-klein sv-ruim"><Bron b="cbs" /></p>
        </div>
        <Bon kop={t.bon.kop} regels={[FEITEN.rest, S.gft, S.papier, S.pmd, S.glas, GROF].map((n, i) => [t.bon.r[i], r(n)])} totaal={[t.bon.tot, `${FEITEN.perPersoon} kg`]} voet={t.bon.voet} />
      </section>

      <section className="sv-vak sv-kort-boven">
        <h2>{t.voorKop}</h2>
        <p className="sv-intro">{t.voorTekst}</p>
        <VoorNa taal={taal} gevallen={gevallen} />
        <p className="sv-klein sv-ruim"><Bron b="ivl" /></p>
      </section>

      <Dag taal={taal} titel={t.dag} momenten={t.momenten.map(([uur, gram, kop, tekst]) => ({ uur, gram, kop, tekst }))} />

      <section className="sv-spelvak">
        <div className="sv-vak">
          <p className="sv-klein sv-dagbron">{t.dagBron} CBS. <Bron b="cbs" /></p>
          <h2>{t.spelKop}</h2>
          <p className="sv-intro">{t.spelTekst}</p>
          <HogerLager taal={taal} kaarten={kaarten} />
        </div>
      </section>

      <section className="sv-vak">
        <h2>{t.lijstKop}</h2>
        <p className="sv-intro">{t.lijstTekst}</p>
        <p className="sv-ruim"><Link className="sv-knop" href={PADEN.spullen[taal]}>{t.lijstKnop}</Link></p>
      </section>

      <div className="sv-deuren">
        {([["kliko", t.d1], ["wc", t.d2]] as const).map(([k, d]) => (
          <Link key={k} href={PADEN[k][taal]} className="sv-deur"><h2>{d[0]}</h2><p>{d[1]}</p><span className="sv-knop">{d[2]}</span></Link>
        ))}
      </div>

      <section className="sv-vak">
        <h2>{t.slotKop}</h2>
        <p className="sv-intro">{t.slot}</p>
        <p className="sv-ruim"><Link className="sv-knop" href={PADEN.zonde[taal]}>{t.slotKnop}</Link></p>
        <p className="sv-klein sv-ruim"><Bron b="voeding" /></p>
      </section>
    </Pagina>
  );
}
