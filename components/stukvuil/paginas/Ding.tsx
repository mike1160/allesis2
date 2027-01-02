import Link from "next/link";
import { BAKKEN, CATNAAM, SOORTEN } from "@/lib/stukvuil/bakken";
import { FEITEN } from "@/lib/stukvuil/feiten";
import { gewicht, heel, kilo, rond } from "@/lib/stukvuil/getal";
import { moet, PRODUCTEN, type Product, type Taal } from "@/lib/stukvuil/model";
import { PADEN, productPad } from "@/lib/stukvuil/paden";
import Pagina from "../Pagina";
import Stapel from "../Stapel";
import Verhouding from "../Verhouding";

const LICHT = new Set(["l", "s", "d", "w", "p", "b"]);
const T = {
  nl: {
    over: "Wat er overblijft", niets: "Hier blijft geen ding van over. Het ging op, of het ging de lucht in.", jij: (g: string) => `Er ging ${g} naar binnen. Dat deel ben jij nu. Tijdelijk.`,
    rekening: "De rekening in rook", maken: "Maken", inpakken: "Inpakken", gebruiken: "Gebruiken, zolang het meegaat", totaal: "Samen",
    gelijk: (km: string, t: string) => `Evenveel als ${km} kilometer in een benzineauto, of ${t} plastic tasjes maken.`, gelijkKm: (km: string) => `Evenveel als ${km} kilometer in een benzineauto.`, gelijkT: (t: string) => `Evenveel als ${t} plastic tasjes maken.`, niks: "Nog niet genoeg voor één plastic tasje.",
    onderkant: "Dit is een ondergrens. De fabrikant houdt de rest voor zich.",
    bak: "Waar moet het heen?", gemeente: "Per gemeente kan het anders zijn. Die heeft het laatste woord, en de sleutel van de milieustraat.",
    leven: "En dan heel je leven", perJaar: (n: string) => `Reken op ${n} per jaar, houd dat 80 jaar vol, en je komt op`, om: (n: string) => `Eén keer per ${n} jaar een nieuwe, 80 jaar lang. Dan kom je op`, rook: "rook", afval: "afval",
    puin: "Het deel dat je nooit zag", geen: "Hoeveel afval er vrijkwam om dit te maken? Dat heeft voor zover wij weten nog niemand nagewogen. Op een verpakking staat het in elk geval niet.",
    schat: "De gewichten en aantallen zijn onze schatting.", hoe: "Zo rekenen we", ook: "Hier ligt het naast", vorige: "Terug naar de 500",
  },
  en: {
    over: "What is left", niets: "Nothing is left of this one. It got used up, or it went up in the air.", jij: (g: string) => `${g} went in. That part is you now. For the time being.`,
    rekening: "The bill, in smoke", maken: "Making", inpakken: "Packing", gebruiken: "Using, as long as it lasts", totaal: "Together",
    gelijk: (km: string, t: string) => `The same as ${km} kilometres in a petrol car, or making ${t} plastic bags.`, gelijkKm: (km: string) => `The same as ${km} kilometres in a petrol car.`, gelijkT: (t: string) => `The same as making ${t} plastic bags.`, niks: "Not even enough for one plastic bag.",
    onderkant: "This is a minimum. The maker keeps the rest to itself.",
    bak: "Where should it go?", gemeente: "These are the Dutch rules. Where you live it may differ, and your council has the last word.",
    leven: "And then your whole life", perJaar: (n: string) => `Count on ${n} a year, keep that up for 80 years, and you get`, om: (n: string) => `A new one every ${n} years, for 80 years. That makes`, rook: "of smoke", afval: "of waste",
    puin: "The part you never saw", geen: "How much waste did it take to make this? As far as we know, nobody has ever weighed it. It certainly is not on the packaging.",
    schat: "Weights and numbers are our own estimate.", hoe: "How we work it out", ook: "It sits next to", vorige: "Back to the 500",
  },
};

export default function Ding({ taal, p }: { taal: Taal; p: Product }) {
  const t = T[taal], bak = BAKKEN[p.bak], ander = taal === "nl" ? "en" : "nl";
  const km = p.rook / FEITEN.autoPerKm, tas = p.rook / moet("plastic-tasje").rook;
  const gelijk = tas < 1 ? t.niks : km < 1 ? t.gelijkT(rond(tas, taal)) : tas > 5000 ? t.gelijkKm(rond(km, taal)) : t.gelijk(rond(km, taal), rond(tas, taal));
  const i = PRODUCTEN.indexOf(p), buren = [1, 2, 3, 4].map((k) => PRODUCTEN[(i + k) % PRODUCTEN.length]);
  const ding = p.afval - p.verpakking + p.op, leven = p.perJaar * 80;
  const delen = p.resten.filter(([, g]) => g > 0).map(([s, g]) => ({ kleur: SOORTEN[s].kleur, deel: g / p.afval }));
  return (
    <Pagina taal={taal} wissel={productPad(p.slug, ander)}>
      <article>
        <div className="sv-held"><div>
          <p className="sv-kruim"><Link href={PADEN.spullen[taal]}>{t.vorige}</Link></p>
          <h1>{p.naam[taal]}</h1>
          <p className="sv-zin">{p.zin[taal]}</p>
        </div></div>
        <div className="sv-vak sv-product">
          <section>
            <h2 className="sv-h2k">{t.over}</h2>
            {p.afval > 0 ? <>
              <Stapel delen={delen} label={p.resten.map(([s, g]) => `${SOORTEN[s].naam[taal]}: ${gewicht(g, taal)}`).join(", ")} />
              <ul className="sv-legenda">{p.resten.map(([s, g]) => <li key={s}><i style={{ background: SOORTEN[s].kleur }} />{SOORTEN[s].naam[taal]} <b>{gewicht(g, taal)}</b></li>)}</ul>
            </> : <p className="sv-intro">{t.niets}</p>}
            {p.eten && p.op > 0 && p.cat !== "dier" && <p className="sv-ruim">{t.jij(gewicht(p.op, taal))}</p>}
          </section>
          <section>
            <h2 className="sv-h2k">{t.rekening}</h2>
            <table className="sv-rekening"><tbody>
              {p.maken > 0 && <tr><th scope="row">{t.maken}</th><td>{kilo(p.maken, taal)}</td></tr>}
              {p.inpakken > 0 && <tr><th scope="row">{t.inpakken}</th><td>{kilo(p.inpakken, taal)}</td></tr>}
              {p.gebruiken > 0 && <tr><th scope="row">{t.gebruiken}</th><td>{kilo(p.gebruiken, taal)}</td></tr>}
              <tr><th scope="row">{t.totaal}</th><td>{kilo(p.rook, taal)}</td></tr>
            </tbody></table>
            <p className="sv-ruim">{gelijk}</p>
            {p.onderkant && <p className="sv-klein">{t.onderkant}</p>}
          </section>
        </div>
        <div className="sv-vak sv-product sv-kort-boven">
          <section className="sv-bakvak" data-licht={LICHT.has(p.bak) || undefined} style={{ background: bak.kleur }}>
            <p>{t.bak}</p><h3>{bak.naam[taal]}</h3><p>{bak.uitleg[taal]}</p><p className="sv-ruim">{t.gemeente}</p>
          </section>
          <section>
            <h2 className="sv-h2k">{t.leven}</h2>
            <p>{p.perJaar >= 1 ? t.perJaar(heel(p.perJaar, taal)) : t.om(rond(1 / p.perJaar, taal))}</p>
            <p className="sv-groot">{kilo(p.rook * leven, taal)} {t.rook}</p>
            {p.afval > 0 && <p className="sv-groot">{gewicht(p.afval * leven, taal)} {t.afval}</p>}
            <p className="sv-klein">{t.schat} <Link href={PADEN.bronnen[taal]}>{t.hoe}</Link>.</p>
          </section>
        </div>
        <section className="sv-vak sv-kort-boven">
          <h2>{t.puin}</h2>
          {p.puin !== null && ding > 0 ? <Verhouding taal={taal} naam={p.naam[taal]} ding={ding} puin={p.puin * 1000} /> : <p className="sv-intro">{t.geen}</p>}
        </section>
        <nav className="sv-vak sv-kort-boven" aria-label={t.ook}>
          <h2 className="sv-h2k">{t.ook}</h2>
          <ul className="sv-buren">{buren.map((b) => <li key={b.slug}><Link href={productPad(b.slug, taal)} prefetch={false}>{b.naam[taal]}</Link></li>)}</ul>
          <p className="sv-klein">{CATNAAM[p.cat][taal]}</p>
        </nav>
      </article>
    </Pagina>
  );
}
