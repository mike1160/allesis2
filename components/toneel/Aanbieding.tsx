import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EXPRESS_ACTIEF, EXPRESS_PAKKET } from "@/lib/hosting-pakketten";

/** Aanbiedingsblok voor bedrijven. Is de express-aanbieding op, dan staat hier vanzelf de gewone prijs. */
export default function Aanbieding({ voor }: { voor: string }) {
  return (
    <section className="bg-actie px-6 py-16 text-[#0b1220] md:px-10 md:py-20">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <div>
          <h2 className="font-sora text-[clamp(2rem,4.6vw,3.4rem)] font-extrabold leading-[1.06] tracking-tight text-balance">
            {EXPRESS_ACTIEF ? `Gratis website, eerste jaar hosting € ${EXPRESS_PAKKET.eersteJaar}` : `Gratis website, hosting € ${EXPRESS_PAKKET.prijsTekst} per maand`}
          </h2>
          <p className="font-lato mt-4 max-w-xl text-lg leading-relaxed">
            Wij bouwen de website voor {voor}, tot 80 uur werk. {EXPRESS_ACTIEF ? `Na het eerste jaar kost de hosting € ${EXPRESS_PAKKET.prijsTekst} per maand. ` : ""}Bedragen zijn ex btw, minimaal 12 maanden. Stopt de hosting, dan stopt de website.
          </p>
        </div>
        <div className="flex flex-col gap-3">
          <Link href={`/hosting?pakket=${EXPRESS_ACTIEF ? "express" : "zorgeloos"}&branche=${encodeURIComponent(voor)}#hosting-bestellen`} className="font-lato inline-flex min-h-[58px] items-center justify-center gap-2 rounded-xl bg-diep px-7 text-lg font-bold text-white transition hover:bg-primary">
            Bestel {EXPRESS_ACTIEF ? "voor € 99" : "nu"} <ArrowRight className="h-5 w-5" aria-hidden />
          </Link>
          <Link href="/gratis-website-bij-hosting/aanvragen" className="font-lato inline-flex min-h-[54px] items-center justify-center rounded-xl border-2 border-[#0b1220] px-7 text-lg font-bold transition hover:bg-[#0b1220]/10">
            Eerst mijn wensen doorgeven
          </Link>
          <p className="font-lato text-sm">
            {EXPRESS_ACTIEF && "Voor de eerste 50 aanmeldingen. "}
            <Link href={EXPRESS_ACTIEF ? "/voorwaarden#express" : "/voorwaarden#gratis-website-bij-hosting"} className="font-bold underline underline-offset-4">Voorwaarden</Link>
          </p>
        </div>
      </div>
    </section>
  );
}
