import type { Metadata } from "next";
import Link from "next/link";
import ScheepsDashboard from "@/components/voorbeeld/ScheepsDashboard";
import { DEMO_METADATA } from "@/components/particulier/DemoBalk";

export const metadata: Metadata = {
  title: "Voorbeeld: klantdashboard voor een scheepsverzekeraar",
  description: "Voorbeeld van een klantomgeving voor scheepsverzekeringen: schepen, dekking, keuringen en schade op één scherm.",
  ...DEMO_METADATA,
};

export default function Page() {
  return (
    <div className="pt-[4.25rem]">
      <div className="border-b border-amber-200 bg-amber-50 px-4 py-2.5">
        <div className="font-lato mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 text-sm text-amber-900">
          <p><strong>Voorbeeld van Allesis.</strong> De verzekeraar, schepen en bedragen zijn verzonnen. Er wordt niets verstuurd.</p>
          <Link href="/gratis-website-bij-hosting/aanvragen?branche=binnenvaart" className="inline-flex min-h-[44px] items-center rounded-lg bg-actie px-4 font-bold text-[#0b1220] hover:bg-actie-donker">Ook zo&apos;n dashboard?</Link>
        </div>
      </div>
      <ScheepsDashboard />
    </div>
  );
}
