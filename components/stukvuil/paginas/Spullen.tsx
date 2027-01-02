import { kort, PRODUCTEN, type Taal } from "@/lib/stukvuil/model";
import { PADEN } from "@/lib/stukvuil/paden";
import Lijst from "../Lijst";
import Pagina from "../Pagina";

const T = {
  nl: { h: "500 spullen en wat ze achterlaten", z: "Zoek op wat er nu binnen handbereik ligt. Grote kans dat het erbij staat.", uit: "Rook is CO2 van maken, verpakken en gebruiken. Het gaat om schattingen die in de goede richting wijzen, niet om een meting van jouw exemplaar." },
  en: { h: "500 things and what they leave behind", z: "Look up whatever is within reach right now. Chances are it is in here.", uit: "Smoke is CO2 from making, packing and using. These are estimates that point the right way, not a measurement of the one you own." },
};
export default function Spullen({ taal }: { taal: Taal }) {
  const t = T[taal];
  return (
    <Pagina taal={taal} pad="spullen" wissel={PADEN.spullen[taal === "nl" ? "en" : "nl"]}>
      <div className="sv-held"><div><h1>{t.h}</h1><p className="sv-zin">{t.z}</p></div></div>
      <section className="sv-vak sv-kort-boven"><p className="sv-klein sv-ruim">{t.uit}</p><Lijst taal={taal} items={PRODUCTEN.map((p) => kort(p, taal))} /></section>
    </Pagina>
  );
}
