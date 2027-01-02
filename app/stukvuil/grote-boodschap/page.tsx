import Wc from "@/components/stukvuil/paginas/Wc";
import { meta, PADEN } from "@/lib/stukvuil/paden";

export const metadata = meta("nl", PADEN.wc, "Waar gaat je poep heen na het doortrekken? | Stuk Vuil", "De reis van je grote boodschap: riool, zuivering, biogas, kunstmest en oven. En hoeveel je er zelf al hebt gemaakt.");

export default function Page() {
  return <Wc taal="nl" />;
}
