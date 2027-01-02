import Bronnen from "@/components/stukvuil/paginas/Bronnen";
import { meta, PADEN } from "@/lib/stukvuil/paden";

export const metadata = meta("nl", PADEN.bronnen, "Bronnen en rekenwijze | Stuk Vuil", "Waar de cijfers van Stuk Vuil vandaan komen, wat we zelf hebben geschat en hoe we rekenen.");

export default function Page() {
  return <Bronnen taal="nl" />;
}
