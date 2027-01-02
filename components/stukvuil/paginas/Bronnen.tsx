import { BRONNEN } from "@/lib/stukvuil/bronnen";
import type { Taal } from "@/lib/stukvuil/model";
import { PADEN } from "@/lib/stukvuil/paden";
import Pagina from "../Pagina";

const T = {
  nl: {
    h: "Waar komt dit vandaan?", z: "De grappen zijn van ons. De cijfers niet, behalve waar we dat erbij zeggen.",
    k: [
      ["Wat we zelf hebben geschat", ["Hoeveel elk product weegt, waar het van gemaakt is en hoe het verpakt is.", "Hoeveel je er per jaar van gebruikt, hoe lang het meegaat en hoeveel stroom of brandstof het trekt.", "Dat je 80 jaar wordt. Veel succes."]],
      ["Hoe we rook uitrekenen", ["We vermenigvuldigen het gewicht van elk materiaal met de uitstoot per kilo uit de bronnen hieronder. Voor een paar telefoons en laptops hebben we een cijfer van de maker.", "Het zijn kilo's CO2-equivalent: andere gassen, zoals het methaan uit een koe, zijn omgerekend.", "Van eten gebruiken we wereldgemiddelden. Nederlandse producten komen soms lager uit, vooral rundvlees van melkkoeien en kaas.", "Fabriekswerk, zoals een stof verven of een kast in elkaar zetten, zit er niet altijd helemaal in. Bij elektronica is het getal daarom een ondergrens.", "De laatste kilometers van de winkel naar jouw huis tellen we niet mee."]],
      ["Hoe we het afval vooraf uitrekenen", ["Zweedse onderzoekers wogen wat er vrijkomt om een telefoon, laptop, boormachine, broek, schoenen, kip, melk en rundvlees te maken.", "Die uitkomst rekenen we per kilo door naar spullen die erop lijken. Voor een boormachine gingen we uit van 2 kilo, voor een broek van 0,7 kilo en voor een paar schoenen van 1 kilo.", "Lijkt iets er te weinig op, dan staat er dat niemand het weet."]],
      ["Wat je hier dus wel en niet mee kunt", ["Wel: zien wat groot is en wat klein.", "Niet: twee merken vergelijken, of je buurman aanklagen."]],
    ] as [string, string[]][],
    b: "De bronnen", f: "Fout gevonden? Mooi, graag zelfs.", fk: "Laat het weten",
  },
  en: {
    h: "Where does this come from?", z: "The jokes are ours. The figures are not, except where we say so.",
    k: [
      ["What we estimated ourselves", ["What each product weighs, what it is made of and how it is packed.", "How many you use in a year, how long it lasts and how much power or fuel it takes.", "That you will live to 80. Good luck."]],
      ["How we work out smoke", ["We multiply the weight of each material by the emissions per kilo from the sources below. For a few phones and laptops we have a figure from the maker.", "These are kilos of CO2 equivalent: other gases, such as methane from a cow, are converted.", "For food we use world averages. Local products can come out lower, especially beef from dairy cows and cheese.", "Factory work, such as dyeing cloth or putting a cupboard together, is not always fully included. That makes the figure for electronics a minimum.", "We leave out the last kilometres from the shop to your home."]],
      ["How we work out the waste beforehand", ["Swedish researchers weighed what it takes to make a phone, laptop, drill, trousers, shoes, chicken, milk and beef.", "We apply the result per kilo to similar things. We assumed 2 kilos for a drill, 0.7 kilos for trousers and 1 kilo for a pair of shoes.", "If something is not similar enough, we say that nobody knows."]],
      ["So what is this good for?", ["Seeing what is big and what is small.", "Not for comparing two brands, or suing your neighbour."]],
    ] as [string, string[]][],
    b: "The sources", f: "Found a mistake? Lovely, do tell.", fk: "Let us know",
  },
};
export default function Bronnen({ taal }: { taal: Taal }) {
  const t = T[taal];
  return (
    <Pagina taal={taal} pad="bronnen" wissel={PADEN.bronnen[taal === "nl" ? "en" : "nl"]}>
      <div className="sv-held"><div><h1>{t.h}</h1><p className="sv-zin">{t.z}</p></div></div>
      <div className="sv-vak sv-tekst">
        {t.k.map(([k, r]) => <section key={k}><h2>{k}</h2><ul>{r.map((x) => <li key={x}>{x}</li>)}</ul></section>)}
        <h2>{t.b}</h2>
        <ul className="sv-bronlijst">{Object.values(BRONNEN).map((b) => <li key={b.url}><a href={b.url} target="_blank" rel="noopener noreferrer">{b.naam}</a><br />{b.wat[taal]}</li>)}</ul>
        <p className="sv-ruim">{t.f} <a href="mailto:info@allesis.nl?subject=Stuk%20Vuil">{t.fk}</a>.</p>
      </div>
    </Pagina>
  );
}
