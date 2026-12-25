import { regelPad, VOLGORDE } from "@/lib/regel-paden";
import { TONEEL_BRANCHE, type ToneelTaal } from "@/lib/toneel-teksten";
import BrancheToneel from "./BrancheToneel";
import Intro2027 from "./Intro2027";

/** Homepage-blok in alle talen: de intro met de voorbeeldsites en daaronder het toneel om mee te spelen. */
export default function Branches2027({ taal = "nl" }: { taal?: ToneelTaal }) {
  const branches = VOLGORDE.map((slug) => ({ slug, ...TONEEL_BRANCHE[taal][slug], regels: regelPad(taal, slug) }));
  return (
    <div lang={taal}>
      <Intro2027 taal={taal} />
      <BrancheToneel taal={taal} branches={branches} />
    </div>
  );
}
