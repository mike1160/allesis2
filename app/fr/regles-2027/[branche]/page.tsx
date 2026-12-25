import RegelPaginaVertaald, { regelMetadata } from "@/components/toneel/RegelPaginaVertaald";
import { regelParams } from "@/lib/regel-paden";

type Props = { params: Promise<{ branche: string }> };
export const dynamicParams = false;
export const revalidate = 21600;
export const generateStaticParams = () => regelParams("fr");
export const generateMetadata = async ({ params }: Props) => regelMetadata("fr", (await params).branche);

export default async function Page({ params }: Props) {
  return <RegelPaginaVertaald taal="fr" deel={(await params).branche} />;
}
