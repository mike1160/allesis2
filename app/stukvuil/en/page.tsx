import Home from "@/components/stukvuil/paginas/Home";
import { meta, PADEN } from "@/lib/stukvuil/paden";

export const metadata = meta("en", PADEN.home, "Piece of Dirt: where does everything you throw out go?", "What 500 ordinary things leave behind, what is in your bin and where your number two goes. Real figures, no sermon.");

export default function Page() {
  return <Home taal="en" />;
}
