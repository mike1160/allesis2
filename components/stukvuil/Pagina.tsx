import Link from "next/link";
import { PADEN, type PadNaam } from "@/lib/stukvuil/paden";
import type { Taal } from "@/lib/stukvuil/model";

const T = {
  nl: {
    menu: { spullen: "500 spullen", kliko: "De kliko", wc: "De wc", zonde: "Zonde" },
    bron: "Waar komt dit vandaan?", ander: "English", door: "Gemaakt door", reclame: "Zij maken websites. Deze bijvoorbeeld.",
    groen: "Op deze site komt geen groen voor. Zoek maar.", privacy: "Privacy", sla: "Naar de inhoud", hoofd: "Hoofdmenu",
  },
  en: {
    menu: { spullen: "500 things", kliko: "The bin", wc: "The toilet", zonde: "Waste" },
    bron: "Where does this come from?", ander: "Nederlands", door: "Made by", reclame: "They build websites. This one, for instance.",
    groen: "There is no green on this site. Go on, look.", privacy: "Privacy (Dutch)", sla: "Skip to content", hoofd: "Main menu",
  },
};

export default function Pagina({ taal, pad, wissel, children }: { taal: Taal; pad?: PadNaam; wissel: string; children: React.ReactNode }) {
  const t = T[taal], ander = taal === "nl" ? "en" : "nl";
  return (
    <div className="sv" lang={taal}>
      <a href="#sv-inhoud" className="sv-sla">{t.sla}</a>
      <header className="sv-kop">
        <Link href={PADEN.home[taal]} className="sv-merk" aria-label="Stuk Vuil">
          {"stuk vuil".split("").map((l, i) => <span key={i} aria-hidden="true">{l === " " ? "\u00a0" : l}</span>)}
        </Link>
        <nav aria-label={t.hoofd}>
          {(Object.keys(t.menu) as (keyof typeof t.menu)[]).map((k) => (
            <Link key={k} href={PADEN[k][taal]} aria-current={pad === k ? "page" : undefined}>{t.menu[k]}</Link>
          ))}
        </nav>
        <Link href={wissel} hrefLang={ander} lang={ander} className="sv-taal">{t.ander}</Link>
      </header>
      <div id="sv-inhoud">{children}</div>
      <footer className="sv-voet">
        <p className="sv-voet-groot">{t.groen}</p>
        <div>
          <Link href={PADEN.bronnen[taal]}>{t.bron}</Link>
          <Link href="/privacy">{t.privacy}</Link>
          <p>{t.door} <Link href={taal === "nl" ? "/" : "/en"}>Allesis</Link>. {t.reclame}</p>
        </div>
      </footer>
    </div>
  );
}
