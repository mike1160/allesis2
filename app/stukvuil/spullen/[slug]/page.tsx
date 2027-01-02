import { notFound } from "next/navigation";
import Ding from "@/components/stukvuil/paginas/Ding";
import { product, PRODUCTEN } from "@/lib/stukvuil/model";
import { meta, PRODUCTEN_IN_GOOGLE, productPad } from "@/lib/stukvuil/paden";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => PRODUCTEN.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props) {
  const p = product((await params).slug);
  if (!p) return {};
  return meta("nl", { nl: productPad(p.slug, "nl"), en: productPad(p.slug, "en") }, `${p.naam.nl}: wat blijft ervan over? | Stuk Vuil`, p.zin.nl, PRODUCTEN_IN_GOOGLE);
}

export default async function Page({ params }: Props) {
  const p = product((await params).slug);
  if (!p) notFound();
  return <Ding taal="nl" p={p} />;
}
