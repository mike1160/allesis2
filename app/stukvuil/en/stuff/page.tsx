import Spullen from "@/components/stukvuil/paginas/Spullen";
import { meta, PADEN } from "@/lib/stukvuil/paden";

export const metadata = meta("en", PADEN.spullen, "500 things and what they leave behind | Stuk Vuil", "From croquette to sailing yacht: how much CO2 it takes, how much waste is left and which bin it goes in.");

export default function Page() {
  return <Spullen taal="en" />;
}
