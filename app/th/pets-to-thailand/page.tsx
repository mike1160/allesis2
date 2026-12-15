import BestelPagina, { bestelMetadata, type BestelProps } from "@/components/thailand/BestelPagina";

export const metadata = bestelMetadata("th");

export default function Page({ searchParams }: BestelProps) {
  return <BestelPagina taal="th" searchParams={searchParams} />;
}
