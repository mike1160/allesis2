import Kliko from "@/components/stukvuil/paginas/Kliko";
import { meta, PADEN } from "@/lib/stukvuil/paden";

export const metadata = meta("nl", PADEN.kliko, "Wat zit er in je kliko en waar gaat het heen? | Stuk Vuil", "Wat er echt in het restafval zit, hoe de verbrandingsoven werkt en wat er met de as gebeurt. Plus een spel: welke bak?");

export default function Page() {
  return <Kliko taal="nl" />;
}
