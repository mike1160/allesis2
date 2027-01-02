import Zonde from "@/components/stukvuil/paginas/Zonde";
import { meta, PADEN } from "@/lib/stukvuil/paden";

export const metadata = meta("nl", PADEN.zonde, "Zonde: wat scheelt er nou echt? | Stuk Vuil", "Waar je geld en goede spullen weggooit, wat er al beter gaat en wat het meeste oplevert. Gok eerst zelf.");

export default function Page() {
  return <Zonde taal="nl" />;
}
