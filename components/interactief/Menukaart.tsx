"use client";

import { useState } from "react";

const TALEN = [{ c: "nl", n: "Nederlands" }, { c: "en", n: "English" }, { c: "th", n: "ไทย" }, { c: "zh", n: "中文" }] as const;
type Taal = (typeof TALEN)[number]["c"];
type T = Record<Taal, string>;

const UI: Record<"kaart" | "bestel" | "leeg" | "totaal" | "stuur" | "naam" | "demo" | "pittig", T> = {
  kaart: { nl: "Onze kaart", en: "Our menu", th: "เมนูของเรา", zh: "菜单" },
  bestel: { nl: "Uw bestelling", en: "Your order", th: "รายการของคุณ", zh: "您的订单" },
  leeg: { nl: "Tik op + om te bestellen.", en: "Tap + to order.", th: "กด + เพื่อสั่งอาหาร", zh: "点击 + 点餐" },
  totaal: { nl: "Totaal", en: "Total", th: "รวม", zh: "合计" },
  stuur: { nl: "Stuur via WhatsApp", en: "Send via WhatsApp", th: "ส่งทาง WhatsApp", zh: "通过 WhatsApp 发送" },
  naam: { nl: "Uw naam en afhaaltijd", en: "Your name and pick-up time", th: "ชื่อและเวลามารับ", zh: "姓名和取餐时间" },
  demo: { nl: "Voorbeeld: kies in WhatsApp zelf een contact. Er gaat niets naar een restaurant.", en: "Demo: choose a contact yourself in WhatsApp. Nothing goes to a restaurant.", th: "ตัวอย่าง: เลือกผู้รับเองใน WhatsApp ไม่มีการส่งไปที่ร้าน", zh: "示例：请在 WhatsApp 中自行选择联系人，不会发送给任何餐厅。" },
  pittig: { nl: "pittig", en: "spicy", th: "เผ็ด", zh: "辣" },
};

const GERECHTEN: { id: string; e: string; prijs: number; pittig?: boolean; naam: T }[] = [
  { id: "loempia", e: "🥟", prijs: 6.5, naam: { nl: "Loempia's (4 st.)", en: "Spring rolls (4)", th: "ปอเปี๊ยะทอด (4 ชิ้น)", zh: "春卷（4个）" } },
  { id: "tomyum", e: "🍲", prijs: 8.5, pittig: true, naam: { nl: "Tom yam met garnalen", en: "Tom yum with prawns", th: "ต้มยำกุ้ง", zh: "冬阴功虾汤" } },
  { id: "padthai", e: "🍜", prijs: 14.5, naam: { nl: "Pad thai met kip", en: "Chicken pad thai", th: "ผัดไทยไก่", zh: "鸡肉泰式炒河粉" } },
  { id: "curry", e: "🍛", prijs: 16, pittig: true, naam: { nl: "Groene curry met rijst", en: "Green curry with rice", th: "แกงเขียวหวานกับข้าว", zh: "绿咖喱配米饭" } },
  { id: "krapao", e: "🌶️", prijs: 15, pittig: true, naam: { nl: "Basilicumkip met ei", en: "Basil chicken with egg", th: "กะเพราไก่ไข่ดาว", zh: "罗勒鸡肉配煎蛋" } },
  { id: "mango", e: "🥭", prijs: 7, naam: { nl: "Mango met kleefrijst", en: "Mango sticky rice", th: "ข้าวเหนียวมะม่วง", zh: "芒果糯米饭" } },
];
const prijs = (n: number) => "€ " + n.toFixed(2).replace(".", ",");

export default function Menukaart() {
  const [taal, setTaal] = useState<Taal>("nl");
  const [mand, setMand] = useState<Record<string, number>>({});
  const [wie, setWie] = useState("");
  const gekozen = GERECHTEN.filter((g) => mand[g.id]);
  const totaal = gekozen.reduce((s, g) => s + g.prijs * mand[g.id], 0);
  const wijzig = (id: string, d: number) => setMand((m) => ({ ...m, [id]: Math.max(0, Math.min(20, (m[id] ?? 0) + d)) }));
  /* de keuken leest Nederlands, ongeacht de taal van de gast */
  const bericht = `Bestelling\n${gekozen.map((g) => `${mand[g.id]}x ${g.naam.nl}`).join("\n")}\nTotaal ${prijs(totaal)}\n${wie}`;
  const knop = "font-sora h-10 w-10 rounded-full text-xl font-bold";

  return (
    <div lang={taal} className="mx-auto max-w-5xl px-4 py-10 md:px-8">
      <div className="flex flex-wrap justify-center gap-2" role="group" aria-label="Taal">
        {TALEN.map((t) => <button key={t.c} type="button" lang={t.c} aria-pressed={taal === t.c} onClick={() => setTaal(t.c)} className={`font-lato rounded-full px-5 py-2 font-bold ${taal === t.c ? "bg-[#f4b740] text-[#14100c]" : "bg-white/10 text-white"}`}>{t.n}</button>)}
      </div>
      <div className="mt-8 grid gap-8 md:grid-cols-[1fr_320px]">
        <section>
          <h2 className="font-sora text-3xl font-bold">{UI.kaart[taal]}</h2>
          <ul className="mt-5 space-y-3">
            {GERECHTEN.map((g) => (
              <li key={g.id} className="flex items-center gap-4 rounded-2xl bg-white/5 p-4">
                <span aria-hidden className="text-4xl">{g.e}</span>
                <span className="font-lato min-w-0 flex-1">
                  <span className="block font-bold">{g.naam[taal]}</span>
                  <span className="text-sm text-white/60">{prijs(g.prijs)}{g.pittig && ` · 🌶 ${UI.pittig[taal]}`}</span>
                </span>
                {mand[g.id] ? <><button type="button" className={`${knop} bg-white/10`} onClick={() => wijzig(g.id, -1)} aria-label={`− ${g.naam[taal]}`}>−</button><span className="font-sora w-5 text-center font-bold">{mand[g.id]}</span></> : null}
                <button type="button" className={`${knop} bg-[#f4b740] text-[#14100c]`} onClick={() => wijzig(g.id, 1)} aria-label={`+ ${g.naam[taal]}`}>+</button>
              </li>
            ))}
          </ul>
        </section>
        <aside className="self-start rounded-2xl bg-white p-5 text-slate-900 md:sticky md:top-[calc(var(--kop)+4rem)]">
          <h2 className="font-sora text-xl font-bold">{UI.bestel[taal]}</h2>
          {gekozen.length === 0 ? <p className="font-lato mt-3 text-slate-500">{UI.leeg[taal]}</p> : (
            <>
              <ul className="font-lato mt-3 space-y-1 text-sm">{gekozen.map((g) => <li key={g.id} className="flex justify-between gap-3"><span>{mand[g.id]}× {g.naam[taal]}</span><span className="shrink-0">{prijs(g.prijs * mand[g.id])}</span></li>)}</ul>
              <p className="font-sora mt-3 flex justify-between border-t pt-3 text-lg font-bold"><span>{UI.totaal[taal]}</span><span>{prijs(totaal)}</span></p>
              <input value={wie} maxLength={60} onChange={(e) => setWie(e.target.value)} placeholder={UI.naam[taal]} aria-label={UI.naam[taal]} className="font-lato mt-3 w-full rounded-lg border border-slate-300 px-3 py-2" />
              <a href={`https://wa.me/?text=${encodeURIComponent(bericht)}`} target="_blank" rel="noopener" className="font-lato mt-3 block rounded-xl bg-[#1fae54] py-3 text-center font-bold text-white">{UI.stuur[taal]}</a>
              <p className="font-lato mt-2 text-xs text-slate-500">{UI.demo[taal]}</p>
            </>
          )}
        </aside>
      </div>
    </div>
  );
}
