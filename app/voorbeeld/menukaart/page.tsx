import type { Metadata } from "next";
import DemoBalk, { DEMO_METADATA } from "@/components/particulier/DemoBalk";
import Menukaart from "@/components/interactief/Menukaart";

export const metadata: Metadata = {
  title: "Voorbeeld: meertalige menukaart",
  description: "Voorbeeld van een restaurantsite met een menukaart in vier talen en bestellen via WhatsApp.",
  ...DEMO_METADATA,
};

export default function Page() {
  return (
    <div className="bg-[#14100c] pt-(--kop) text-white">
      <DemoBalk thema="Menukaart" themaHref="/website-bouwer" bestelHref="/hosting?pakket=zorgeloos&branche=Restaurant#hosting-bestellen" noot="verzonnen restaurant en prijzen." />
      <header className="px-6 pt-14 text-center">
        <p className="font-lato text-xs font-bold uppercase tracking-[0.2em] text-[#f4b740]">Thais eethuis · voorbeeld</p>
        <h1 className="font-sora mt-3 text-5xl font-bold">Baan Voorbeeld</h1>
      </header>
      <Menukaart />
    </div>
  );
}
