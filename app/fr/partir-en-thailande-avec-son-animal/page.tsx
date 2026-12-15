import BestelPagina, { bestelMetadata, type BestelProps } from "@/components/thailand/BestelPagina";

export const metadata = bestelMetadata("fr");

export default function Page({ searchParams }: BestelProps) {
  return <BestelPagina taal="fr" searchParams={searchParams} />;
}
