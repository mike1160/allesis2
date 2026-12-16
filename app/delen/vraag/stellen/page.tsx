import DeelFlow from "@/components/delen/DeelFlow";
import { PAGINA } from "@/components/delen/stijl";
import VraagVeld from "@/components/delen/VraagVeld";
import { delenMeta } from "@/lib/delen/meta";
import { themaVan } from "@/lib/delen/themas";

export const metadata = delenMeta({ pad: "/delen/vraag/stellen", titel: "Stel een vraag zonder naam", omschrijving: "Vraag het aan mensen die het al hebben meegemaakt. Zonder account, naam of e-mailadres." });

export default async function StelVraagPagina({ searchParams }: { searchParams: Promise<{ thema?: string }> }) {
  const { thema } = await searchParams;
  return <div className={PAGINA}><DeelFlow soort="vraag" thema={typeof thema === "string" ? themaVan(thema)?.slug : undefined} kop="Waar gaat je vraag over?" schrijfKop="Wat wil je weten?"><VraagVeld /></DeelFlow></div>;
}
