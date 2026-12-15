import BestelPagina, { bestelMetadata, type BestelProps } from "@/components/thailand/BestelPagina";

export const metadata = bestelMetadata("da");

export default function Page({ searchParams }: BestelProps) {
  return <BestelPagina taal="da" searchParams={searchParams} />;
}
