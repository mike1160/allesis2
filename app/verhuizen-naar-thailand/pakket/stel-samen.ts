import { landInfo, landNaam, leesDatum, leesReferentie, handtekeningKlopt, HAVENS, isTaal, maakPlan, TEKSTEN, toon, vandaag, vul, type Bestelling, type Taal } from "@/lib/thailand-pakket/pakket";

type SP = Record<string, string | string[] | undefined>;
export const een = (sp: SP, k: string) => (typeof sp[k] === "string" ? (sp[k] as string) : "");

/** Leest een ondertekende pakketlink. Datum en taal mag de koper zelf wijzigen. */
export function leesLink(sp: SP): { b: Bestelling; ref: string; sig: string; taal: Taal } | null {
  const ref = een(sp, "r");
  const sig = een(sp, "s");
  if (!ref || !handtekeningKlopt(ref, sig)) return null;
  const b = leesReferentie(ref);
  if (!b) return null;
  const taal = een(sp, "taal");
  const d = leesDatum(een(sp, "d"));
  const max = vandaag().getTime() + 3 * 365 * 864e5;
  return { b: { ...b, datum: d && d >= vandaag() && d.getTime() <= max ? een(sp, "d") : b.datum }, ref, sig, taal: isTaal(taal) ? taal : b.taal };
}

/** Stappen met ingevulde teksten. Zachte stappen (start, vlucht) die al voorbij zijn schuiven naar vandaag. */
export function planRijen(b: Bestelling, taal: Taal) {
  const t = TEKSTEN[taal];
  const nu = vandaag();
  const p = maakPlan(b.datum, b.land);
  const w = {
    instantie: b.land === "XX" ? t.anderLand : landInfo(b.land).instantie,
    afspraak: toon(p.afspraak, t.locale),
    uiterst: toon(p.uiterst, t.locale),
  };
  const rijen = p.stappen.map((s) => {
    const zacht = s.id === "start" || s.id === "vlucht";
    let dag = zacht && s.dag < nu ? nu : s.dag;
    let van = s.van && s.van < nu ? nu : s.van;
    if (s.id === "vergunning" && dag < nu) dag = p.uiterst;
    if (van && van >= dag) van = undefined;
    const d = toon(dag, t.locale);
    const wanneer = s.soort === "dag" ? d : van ? vul(t.tussen, { a: toon(van, t.locale), b: d }) : vul(s.soort === "rond" ? t.rond : t.uiterlijk, { d });
    const [kop, tekst] = t.stap[s.id];
    return { id: s.id, dag, wanneer, laat: dag < nu, kop: vul(kop, w), tekst: vul(tekst, w) };
  });
  rijen.sort((x, y) => x.dag.getTime() - y.dag.getTime());
  return { rijen, plan: p, instantie: w.instantie, land: landNaam(b.land, t), haven: HAVENS[b.haven].naam };
}
