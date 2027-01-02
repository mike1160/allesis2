import Spullen from "@/components/stukvuil/paginas/Spullen";
import { meta, PADEN } from "@/lib/stukvuil/paden";

export const metadata = meta("nl", PADEN.spullen, "500 spullen en wat ze achterlaten | Stuk Vuil", "Van kroket tot zeiljacht: hoeveel CO2 het kost, hoeveel afval er overblijft en in welke bak het hoort. Zoek je eigen spullen op.");

export default function Page() {
  return <Spullen taal="nl" />;
}
