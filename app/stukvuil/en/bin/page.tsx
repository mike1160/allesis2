import Kliko from "@/components/stukvuil/paginas/Kliko";
import { meta, PADEN } from "@/lib/stukvuil/paden";

export const metadata = meta("en", PADEN.kliko, "What is in your bin and where does it go? | Stuk Vuil", "What is really in general waste, how the incinerator works and what happens to the ash. Plus a game: which bin?");

export default function Page() {
  return <Kliko taal="en" />;
}
