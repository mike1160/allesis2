import DeelFlow from "@/components/delen/DeelFlow";
import Gesprek from "@/components/delen/Gesprek";
import { PAGINA } from "@/components/delen/stijl";
import { gesprekAan } from "@/lib/delen/gesprek";
import { delenMeta } from "@/lib/delen/meta";

export const dynamic = "force-dynamic"; // de AI-sleutel kan na het bouwen worden ingesteld
export const metadata = delenMeta({ pad: "/delen/verhaal", titel: "Vertel je ervaring in een kort gesprek", omschrijving: "Beantwoord hooguit vier korte vragen. Daarna staat er een tekst die je zelf aanpast voordat je iets instuurt. Zonder account of naam." });

export default function VerhaalPagina() {
  return <div className={PAGINA}><DeelFlow soort="verhaal" kop="Waar gaat je verhaal over?" intro="Kies een onderwerp, dan stellen wij de vragen." schrijfKop="Vertel het aan Allesis" eigenKnoppen><Gesprek aiAan={gesprekAan()} /></DeelFlow></div>;
}
