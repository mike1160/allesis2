"use client";

import { useEffect } from "react";

type Planner = HTMLFormElement & { datum: HTMLInputElement; dier: RadioNodeList };
type Stap = [datum: Date, voor: string, kop: string, tekst: string, uiterst?: Date];

/** Rekent vanaf de vertrekdatum terug. Werkdagen = ma t/m vr, zonder feestdagen. */
function start() {
  const form = document.getElementById("planner") as Planner | null;
  if (!form) return;
  const lijst = document.getElementById("plan")!;
  const melding = document.getElementById("melding")!;
  const dag = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  const weekend = (d: Date) => d.getDay() === 0 || d.getDay() === 6;
  const werkdagenTerug = (d: Date, n: number) => {
    let x = d;
    while (n > 0) { x = dag(x, -1); if (!weekend(x)) n--; }
    return x;
  };
  const fmt = (d: Date) => d.toLocaleDateString("nl-NL", { day: "numeric", month: "long", year: "numeric" });
  const nu = new Date();
  const vandaag = new Date(nu.getFullYear(), nu.getMonth(), nu.getDate());
  const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  form.datum.min = iso(vandaag);

  const teken = () => {
    if (!form.datum.value) return;
    const [j, m, t] = form.datum.value.split("-").map(Number);
    const v = new Date(j, m - 1, t);
    if (j < 2000) return;
    const hond = form.dier.value === "hond";
    if (v < vandaag) { melding.textContent = "Deze datum is al geweest. Kies een datum in de toekomst."; return; }

    const inenten = dag(v, -21);
    const vergunning = werkdagenTerug(v, 7);
    let afspraak = dag(v, -6);
    while (weekend(afspraak)) afspraak = dag(afspraak, 1);
    const mail = werkdagenTerug(afspraak, 14);

    const stappen: Stap[] = [
      [dag(v, -120), "Rond ", "Paspoort, chip en inentingen nakijken",
        "Laat je dierenarts controleren of alles geldig is. Wil je ooit terug kunnen naar Nederland? Regel dan nu ook de bloedtest op rabiës."],
      [mail, "Uiterlijk rond ", "NVWA mailen voor een afspraak",
        `Mail dpp@nvwa.nl minstens 14 werkdagen voor je afspraak. Hier is gerekend met een afspraak rond ${fmt(afspraak)}.`],
      [inenten, "Uiterlijk ", "Laatste inentingen gezet",
        hond ? "Rabiës, hondenziekte, hepatitis, parvo en leptospirose. Minstens 21 dagen voor vertrek."
             : "Rabiës en kattenziekte. Minstens 21 dagen voor vertrek."],
      [dag(v, -21), `Tussen ${fmt(dag(v, -60))} en `, "Thaise invoervergunning aanvragen",
        `Je hebt de vergunning nodig voordat je naar de NVWA gaat. De uiterste termijn is ${fmt(vergunning)}, maar dan wordt het erg krap.`, vergunning],
      [afspraak, "Rond ", "Gezondheidsverklaring laten legaliseren",
        "Volgens de Thaise ambassade is de verklaring voor honden en katten 10 dagen geldig."],
      [v, "", "Vertrek",
        "Neem alle originelen mee, een print van de vergunning en 500 baht contant per dier."],
    ];
    stappen.sort((a, b) => a[0].getTime() - b[0].getTime());

    lijst.replaceChildren(...stappen.map(([d, voor, kop, tekst, uiterst]) => {
      const li = document.createElement("li");
      const laat = (uiterst || d) < vandaag;
      if (laat) li.className = "laat";
      const w = document.createElement("span"); w.className = "w";
      w.textContent = voor + fmt(d) + (laat ? " (al voorbij)" : "");
      const r = document.createElement("div");
      const b = document.createElement("b"); b.textContent = kop;
      const p = document.createElement("p"); p.textContent = tekst;
      r.append(b, p); li.append(w, r);
      return li;
    }));
    melding.textContent = vergunning < vandaag
      ? "De termijn voor de Thaise vergunning is voorbij. Vertrek later of vraag het quarantainestation wat nog kan."
      : mail < vandaag || inenten < vandaag
        ? "Dit wordt krap. Het kan alleen als de inentingen al gezet zijn en de NVWA nog plek heeft."
        : "";
  };
  form.addEventListener("input", teken);
  form.addEventListener("submit", (e) => e.preventDefault());
  teken();
}

export default function Planner() {
  useEffect(() => start(), []);
  return null;
}
