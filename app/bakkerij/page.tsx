import VakLink from "@/components/branche/VakLink";
import SectorLayout from "@/components/branche/SectorLayout";
import { getSector, sectorMetadata } from "@/lib/sector-branches";

const sector = getSector("bakkerij");

export const metadata = sectorMetadata(sector);

export default function Page() {
  return (
    <>
      <SectorLayout sector={sector} />
      <VakLink vak="bakkerij" tekst="een bakkerij" />
    </>
  );
}
