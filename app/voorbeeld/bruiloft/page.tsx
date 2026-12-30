import type { Metadata } from "next";
import DemoBalk, { DEMO_METADATA } from "@/components/particulier/DemoBalk";
import Bruiloft from "@/components/interactief/Bruiloft";

export const metadata: Metadata = {
  title: "Voorbeeld: bruiloftsite",
  description: "Voorbeeld van een bruiloftsite met aftelklok, aanmelden, verzoeknummers en foto's.",
  ...DEMO_METADATA,
};

export default function Page() {
  return (
    <div className="bg-[#f7ebee] pt-(--kop) text-[#2b1a20]">
      <DemoBalk thema="Bruiloft-website" themaHref="/particulier/bruiloft-website" />
      <header className="px-6 pt-16 text-center">
        <p className="font-lato text-xs font-bold uppercase tracking-[0.25em] text-[#8a4b5e]">Wij gaan trouwen</p>
        <h1 className="mt-3 text-6xl md:text-7xl" style={{ fontFamily: "Georgia, serif" }}>Sanne &amp; Jeroen</h1>
        <p className="font-lato mt-4 text-lg">Zaterdag 12 juni 2027 · 14:00 uur</p>
      </header>
      <Bruiloft />
    </div>
  );
}
