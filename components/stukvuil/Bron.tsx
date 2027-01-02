import { BRONNEN, type BronNaam } from "@/lib/stukvuil/bronnen";

/** Klein bronlinkje achter een cijfer. */
export default function Bron({ b }: { b: BronNaam }) {
  return <a className="sv-bron" href={BRONNEN[b].url} target="_blank" rel="noopener noreferrer">{BRONNEN[b].naam}</a>;
}
