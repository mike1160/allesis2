import VakLink from "@/components/branche/VakLink";
import SectorLayout from "@/components/branche/SectorLayout";
import { getSector, sectorMetadata } from "@/lib/sector-branches";

const sector = getSector("uitvaart");

export const metadata = sectorMetadata(sector);

export default function Page() {
  return (
    <>
      <SectorLayout sector={sector} />
      <VakLink vak="uitvaartondernemer" tekst="een uitvaartonderneming" />
    </>
  );
}
