import DeelFlow from "@/components/delen/DeelFlow";
import { PAGINA } from "@/components/delen/stijl";
import Wijsheid from "@/components/delen/Wijsheid";
import { delenMeta } from "@/lib/delen/meta";

export const metadata = delenMeta({ pad: "/delen/wijsheid", titel: "Wat ik wou dat ik wist", omschrijving: "Deel in vier kleine stappen wat er misging en wat je ervan leerde: de situatie, de fout, de les en je tip. Zonder account of naam." });

export default function WijsheidPagina() {
  return <div className={PAGINA}><DeelFlow soort="wijsheid" kop="Wat wou je dat je eerder wist?" intro="Kies een onderwerp. Daarna gaan we er in vier kleine stappen doorheen." schrijfKop="Wat ik wou dat ik wist" eigenKnoppen><Wijsheid /></DeelFlow></div>;
}
