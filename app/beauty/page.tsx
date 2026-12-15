import VakLink from "@/components/branche/VakLink";
import BranchePageLayout from "@/components/branche/BranchePageLayout";
import { BRANCHES } from "@/lib/branche-data";

export const metadata = BRANCHES.beauty.metadata;

export default function BeautyPage() {
  return (
    <>
      <BranchePageLayout config={BRANCHES.beauty.config} />
      <VakLink vak="schoonheidssalon" tekst="een schoonheidssalon" />
    </>
  );
}
