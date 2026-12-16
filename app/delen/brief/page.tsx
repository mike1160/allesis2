import DeelFlow from "@/components/delen/DeelFlow";
import Gesprek from "@/components/delen/Gesprek";
import { PAGINA } from "@/components/delen/stijl";
import { gesprekAan } from "@/lib/delen/gesprek";
import { delenMeta } from "@/lib/delen/meta";

export const dynamic = "force-dynamic";
export const metadata = delenMeta({ pad: "/delen/brief", titel: "Schrijf een brief aan je jongere zelf", omschrijving: "Wat zou je jezelf van vijf jaar geleden vertellen? Vier korte vragen helpen je op weg. Zonder account of naam." });

export default function BriefPagina() {
  return <div className={PAGINA}><DeelFlow soort="brief" kop="Wat zou je jezelf van 5 jaar geleden vertellen?" intro="Kies waar je brief over gaat." schrijfKop="Een brief aan je jongere zelf" eigenKnoppen><Gesprek aiAan={gesprekAan()} /></DeelFlow></div>;
}
