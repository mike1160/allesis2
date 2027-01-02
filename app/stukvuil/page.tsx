import Home from "@/components/stukvuil/paginas/Home";
import { meta, PADEN } from "@/lib/stukvuil/paden";

export const metadata = meta("nl", PADEN.home, "Stuk Vuil: waar blijft alles wat je weggooit?", "Wat 500 gewone spullen achterlaten, wat er in je kliko zit en waar je grote boodschap heen gaat. Met echte cijfers en zonder preek.");

export default function Page() {
  return <Home taal="nl" />;
}
