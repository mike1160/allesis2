import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PARTICULIER_BESTEL } from "@/lib/particulier";

/** Balk boven elke voorbeeldsite: duidelijk dat het een voorbeeld is, met de weg terug en naar bestellen. */
export default function DemoBalk({ thema, themaHref, noot = "alle namen en gegevens zijn verzonnen.", bestelHref }: { thema: string; themaHref: string; noot?: string; bestelHref?: string }) {
  return (
    <div className="sticky top-(--kop) z-40 border-b border-amber-200 bg-amber-50 px-4 py-2.5">
      <div className="font-lato mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 text-sm text-amber-900">
        <p>
          <strong>Voorbeeldsite</strong> · {thema} · {noot}
        </p>
        <div className="flex items-center gap-4">
          <Link href={themaHref} className="underline underline-offset-4">Uitleg</Link>
          <Link href={bestelHref ?? PARTICULIER_BESTEL(thema)} className="inline-flex items-center gap-1 rounded-lg bg-[#0b1220] px-3 py-1.5 font-bold text-white">
            Ook zo&apos;n site, gratis gemaakt <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </Link>
        </div>
      </div>
    </div>
  );
}

export const DEMO_METADATA = { robots: { index: false, follow: true } } as const;
