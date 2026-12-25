import RegelPaginaVertaald, { regelMetadata } from "@/components/toneel/RegelPaginaVertaald";
import { regelParams } from "@/lib/regel-paden";

type Props = { params: Promise<{ branche: string }> };
export const dynamicParams = false;
export const revalidate = 21600;
export const generateStaticParams = () => regelParams("en");
export const generateMetadata = async ({ params }: Props) => regelMetadata("en", (await params).branche);

export default async function Page({ params }: Props) {
  return <RegelPaginaVertaald taal="en" deel={(await params).branche} />;
}
