import { notFound } from "next/navigation";
import DeelFlow from "@/components/delen/DeelFlow";
import { PAGINA } from "@/components/delen/stijl";
import { delenMeta } from "@/lib/delen/meta";
import { bijdrageOpSlug } from "@/lib/delen/opslag";

export const dynamic = "force-dynamic";
type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  return delenMeta({ pad: `/delen/vraag/${(await params).slug}`, titel: "Beantwoord een vraag", omschrijving: "Help iemand met wat jij al hebt meegemaakt.", index: false });
}

export default async function AntwoordPagina({ params }: Props) {
  const v = await bijdrageOpSlug((await params).slug);
  if (v?.soort !== "vraag") notFound();
  return <div className={PAGINA}><DeelFlow soort="antwoord" thema={v.thema} vraagId={v.id} kop={v.titel} schrijfKop={v.titel} schrijfHulp={v.tekst || "Vertel wat bij jou werkte, of wat juist niet."} /></div>;
}
