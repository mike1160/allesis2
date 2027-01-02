import Zonde from "@/components/stukvuil/paginas/Zonde";
import { meta, PADEN } from "@/lib/stukvuil/paden";

export const metadata = meta("en", PADEN.zonde, "What a waste: what really makes a difference? | Stuk Vuil", "Where money and good stuff get thrown out, what already works and what gains the most. Guess first.");

export default function Page() {
  return <Zonde taal="en" />;
}
