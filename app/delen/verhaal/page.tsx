import DeelFlow from "@/components/delen/DeelFlow";
import Gesprek from "@/components/delen/Gesprek";
import { PAGINA } from "@/components/delen/stijl";
import { gesprekAan } from "@/lib/delen/gesprek";
import { delenMeta } from "@/lib/delen/meta";
import { themaVan } from "@/lib/delen/themas";

export const dynamic = "force-dynamic"; // de AI-sleutel kan na het bouwen worden ingesteld
export const metadata = delenMeta({ pad: "/delen/verhaal", titel: "Vertel je ervaring in een kort gesprek", omschrijving: "Beantwoord hooguit vier korte vragen. Daarna staat er een tekst die je zelf aanpast voordat je iets instuurt. Zonder account of naam." });

/** ?thema=huis-leegruimen slaat het kiezen over. */
export default async function VerhaalPagina({ searchParams }: { searchParams: Promise<{ thema?: string }> }) {
  const { thema: gevraagd } = await searchParams;
  const thema = typeof gevraagd === "string" ? themaVan(gevraagd)?.slug : undefined;
  return <div className={PAGINA}><DeelFlow soort="verhaal" key={thema} thema={thema} kop="Waar gaat je verhaal over?" intro="Kies een onderwerp, dan stellen wij de vragen." schrijfKop="Vertel het aan Allesis" eigenKnoppen><Gesprek aiAan={gesprekAan()} /></DeelFlow></div>;
}
