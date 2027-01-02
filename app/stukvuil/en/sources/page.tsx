import Bronnen from "@/components/stukvuil/paginas/Bronnen";
import { meta, PADEN } from "@/lib/stukvuil/paden";

export const metadata = meta("en", PADEN.bronnen, "Sources and method | Stuk Vuil", "Where the figures on Stuk Vuil come from, what we estimated ourselves and how we calculate.");

export default function Page() {
  return <Bronnen taal="en" />;
}
