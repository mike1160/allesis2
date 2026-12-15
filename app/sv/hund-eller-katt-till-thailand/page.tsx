import BestelPagina, { bestelMetadata, type BestelProps } from "@/components/thailand/BestelPagina";

export const metadata = bestelMetadata("sv");

export default function Page({ searchParams }: BestelProps) {
  return <BestelPagina taal="sv" searchParams={searchParams} />;
}
