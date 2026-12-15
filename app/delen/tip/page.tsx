import DeelFlow from "@/components/delen/DeelFlow";
import { PAGINA } from "@/components/delen/stijl";
import { delenMeta } from "@/lib/delen/meta";
import { DAGVRAGEN, themaVan } from "@/lib/delen/themas";

export const metadata = delenMeta({
  pad: "/delen/tip",
  titel: "Deel een tip in één minuut",
  omschrijving: "Deel een tip van hooguit 280 tekens. Zonder account, zonder naam en zonder e-mailadres. Jij kiest wat er met je tekst mag gebeuren.",
});

type Props = { searchParams: Promise<{ vraag?: string; thema?: string }> };

/** ?vraag=3 opent een vraag van de dag, ?thema=geld slaat het kiezen over. */
export default async function TipPagina({ searchParams }: Props) {
  const sp = await searchParams;
  const dag = /^\d{1,2}$/.test(sp.vraag ?? "") ? DAGVRAGEN[Number(sp.vraag)] : undefined;
  const thema = dag?.thema ?? (typeof sp.thema === "string" ? themaVan(sp.thema)?.slug : undefined);
  return (
    <div className={PAGINA}>
      <DeelFlow soort="tip" key={`${sp.vraag}${thema}`} thema={thema} kop="Waar weet jij iets van?" intro="Kies een onderwerp. Daarna stellen we je één vraag." schrijfKop={dag?.vraag} />
    </div>
  );
}
