import BestelPagina, { bestelMetadata, type BestelProps } from "@/components/thailand/BestelPagina";

export const metadata = bestelMetadata("nl");

export default function Page({ searchParams }: BestelProps) {
  return <BestelPagina taal="nl" searchParams={searchParams} />;
}
