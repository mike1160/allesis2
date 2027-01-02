import Wc from "@/components/stukvuil/paginas/Wc";
import { meta, PADEN } from "@/lib/stukvuil/paden";

export const metadata = meta("en", PADEN.wc, "Where does your poo go after you flush? | Stuk Vuil", "The journey of your number two: sewer, treatment, biogas, fertiliser and furnace. And how much you have made so far.");

export default function Page() {
  return <Wc taal="en" />;
}
