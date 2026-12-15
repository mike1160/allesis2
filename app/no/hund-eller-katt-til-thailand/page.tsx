import BestelPagina, { bestelMetadata, type BestelProps } from "@/components/thailand/BestelPagina";

export const metadata = bestelMetadata("no");

export default function Page({ searchParams }: BestelProps) {
  return <BestelPagina taal="no" searchParams={searchParams} />;
}
