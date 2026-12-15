import BestelPagina, { bestelMetadata, type BestelProps } from "@/components/thailand/BestelPagina";

export const metadata = bestelMetadata("en");

export default function Page({ searchParams }: BestelProps) {
  return <BestelPagina taal="en" searchParams={searchParams} />;
}
