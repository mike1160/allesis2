import BestelPagina, { bestelMetadata, type BestelProps } from "@/components/thailand/BestelPagina";

export const metadata = bestelMetadata("de");

export default function Page({ searchParams }: BestelProps) {
  return <BestelPagina taal="de" searchParams={searchParams} />;
}
