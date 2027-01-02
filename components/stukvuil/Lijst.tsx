"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { BAKKEN, CATNAAM } from "@/lib/stukvuil/bakken";
import { gewicht, kilo } from "@/lib/stukvuil/getal";
import { productPad } from "@/lib/stukvuil/paden";
import type { CatCode, Kort, Taal } from "@/lib/stukvuil/model";

type Orde = "lijst" | "rook" | "afval" | "puin" | "licht";
const T = {
  nl: { zoek: "Zoek je spullen op", hint: "Bijvoorbeeld luier, sokken of sloep", alles: "Alles", gevonden: (n: number) => (n === 1 ? "1 ding" : `${n} dingen`), orde: "Volgorde", o: { lijst: "Door het huis", rook: "Meeste rook", afval: "Meeste afval na afloop", puin: "Meeste afval vooraf", licht: "Minste rook" }, geen: "Dat staat er niet bij. Of het is geen afval, of jij bent origineler dan wij.", rook: "rook", over: "blijft over", vooraf: "afval vooraf", willekeur: "Verras me" },
  en: { zoek: "Look up your stuff", hint: "Try nappy, socks or boat", alles: "Everything", gevonden: (n: number) => (n === 1 ? "1 thing" : `${n} things`), orde: "Order", o: { lijst: "Around the house", rook: "Most smoke", afval: "Most waste afterwards", puin: "Most waste beforehand", licht: "Least smoke" }, geen: "Not in here. Either it is not rubbish, or you are more original than we are.", rook: "smoke", over: "left over", vooraf: "waste beforehand", willekeur: "Surprise me" },
};
const plat = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

export default function Lijst({ taal, items }: { taal: Taal; items: Kort[] }) {
  const t = T[taal];
  const [q, zetQ] = useState(""), [cat, zetCat] = useState<CatCode | "">(""), [orde, zetOrde] = useState<Orde>("lijst");
  const cats = useMemo(() => [...new Set(items.map((i) => i.c))], [items]);
  const lijst = useMemo(() => {
    const w = plat(q).split(/\s+/).filter(Boolean);
    const l = items.filter((i) => (!cat || i.c === cat) && w.every((x) => plat(`${i.n} ${i.z} ${BAKKEN[i.b].naam[taal]}`).includes(x)));
    if (w.length) l.sort((a, b) => Number(plat(b.n).includes(w[0])) - Number(plat(a.n).includes(w[0])));
    const op: Record<Orde, ((a: Kort, b: Kort) => number) | null> = { lijst: null, rook: (a, b) => b.r - a.r, licht: (a, b) => a.r - b.r, afval: (a, b) => b.a - a.a, puin: (a, b) => (b.p ?? -1) - (a.p ?? -1) };
    return op[orde] ? [...l].sort(op[orde]!) : l;
  }, [items, q, cat, orde, taal]);
  return (
    <div className="sv-lijst">
      <div className="sv-zoek">
        <label htmlFor="sv-q">{t.zoek}</label>
        <input id="sv-q" type="search" value={q} onChange={(e) => zetQ(e.target.value)} placeholder={t.hint} autoComplete="off" />
      </div>
      <div className="sv-knoppen sv-cats" role="group">
        <button type="button" aria-pressed={!cat} onClick={() => zetCat("")}>{t.alles}</button>
        {cats.map((c) => <button key={c} type="button" aria-pressed={cat === c} onClick={() => zetCat(cat === c ? "" : c)}>{CATNAAM[c][taal]}</button>)}
      </div>
      <div className="sv-lijst-balk">
        <p aria-live="polite">{t.gevonden(lijst.length)}</p>
        <label>{t.orde}{" "}
          <select value={orde} onChange={(e) => zetOrde(e.target.value as Orde)}>{(Object.keys(t.o) as Orde[]).map((o) => <option key={o} value={o}>{t.o[o]}</option>)}</select>
        </label>
      </div>
      {lijst.length === 0 && <p className="sv-leeg">{t.geen}</p>}
      <ul>
        {lijst.map((i) => (
          <li key={i.s}>
            <Link href={productPad(i.s, taal)} prefetch={false}>
              <h3>{i.n}</h3>
              <p>{i.z}</p>
              <dl>
                <div><dt>{t.rook}</dt><dd>{kilo(i.r, taal)}</dd></div>
                {i.a > 0 && <div><dt>{t.over}</dt><dd>{gewicht(i.a, taal)}</dd></div>}
                {i.p !== null && <div><dt>{t.vooraf}</dt><dd>{kilo(i.p, taal)}</dd></div>}
              </dl>
              <span className="sv-bakje"><i style={{ background: BAKKEN[i.b].kleur }} />{BAKKEN[i.b].naam[taal]}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
