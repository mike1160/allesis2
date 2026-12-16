import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { VOORBEELDWINKEL_URL } from "@/lib/voorbeeldwinkel";

/** De eigen voorbeeldwinkel van Allesis. Geen klantproject: dat staat er daarom duidelijk bij. */
export default function Voorbeeldwinkel() {
  return (
    <section aria-labelledby="voorbeeldwinkel" className="bg-white px-4 py-16 md:px-10 md:py-24">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl bg-[#ffc845] text-[#0b1220]">
        <div className="grid gap-8 px-6 pt-10 md:px-12 md:pt-14 lg:grid-cols-[1.25fr_1fr] lg:items-end lg:gap-12">
          <div>
            <p className="font-lato text-lg font-bold">Voorbeeldwebwinkel van Allesis</p>
            <h2 id="voorbeeldwinkel" className="font-sora mt-3 text-[clamp(2rem,4.4vw,3.4rem)] font-extrabold leading-[1.08] tracking-tight text-balance">
              Zie uw webwinkel al voor u
            </h2>
          </div>
          <div>
            <p className="font-lato text-lg leading-relaxed">
              Typ uw bedrijfsnaam en kies een kleur. De winkel verandert terwijl u kijkt, ook als u koffie of fietsen verkoopt.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">
              <a href={VOORBEELDWINKEL_URL} target="_blank" rel="noopener" className="font-lato inline-flex min-h-[56px] items-center justify-center gap-2 rounded-xl bg-[#0b1220] px-7 text-lg font-bold text-white hover:bg-[#1a2333]">
                Probeer de winkel <ArrowRight className="h-5 w-5" aria-hidden />
              </a>
              <Link href="/contact" className="font-lato inline-flex min-h-[44px] items-center justify-center text-lg font-bold underline underline-offset-4">
                Zoiets wil ik ook
              </Link>
            </div>
          </div>
        </div>

        <div className="relative mt-10 h-[300px] sm:h-[400px] md:mt-14 lg:h-[500px]">
          <div className="absolute left-6 top-0 hidden overflow-hidden rounded-t-xl bg-white shadow-[0_24px_60px_-16px_rgba(11,18,32,0.45)] ring-1 ring-[#0b1220]/10 sm:block sm:w-[88%] md:left-12 md:w-[76%]">
            <div className="flex h-8 items-center gap-1.5 bg-[#0b1220] px-4" aria-hidden>
              <span className="h-2.5 w-2.5 rounded-full bg-white/35" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/35" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/35" />
            </div>
            <Image src="/voorbeeldwinkel/dier.webp" width={1600} height={1075} sizes="(min-width: 1152px) 880px, 88vw" alt="De voorbeeldwinkel als dierenwinkel, met een getekende labradoodle en producten op maat" className="h-auto w-full" />
          </div>
          <Image src="/voorbeeldwinkel/dier-mobiel.webp" width={585} height={1200} sizes="44vw" alt="De voorbeeldwinkel op een telefoon, als dierenwinkel" className="absolute left-5 top-0 h-auto w-[44%] rounded-[1.4rem] border-[5px] border-[#0b1220] shadow-2xl sm:hidden" />
          <Image src="/voorbeeldwinkel/koffie-mobiel.webp" width={585} height={1200} sizes="(min-width: 1024px) 230px, (min-width: 640px) 180px, 44vw" alt="Dezelfde winkel op een telefoon, nu als koffiewinkel" className="absolute right-5 top-14 h-auto w-[44%] rounded-[1.4rem] border-[5px] border-[#0b1220] shadow-2xl sm:right-[170px] sm:top-20 sm:w-[180px] md:right-[190px] lg:right-[250px] lg:top-24 lg:w-[230px] lg:rounded-[2rem] lg:border-[7px]" />
          <Image src="/voorbeeldwinkel/fietsen-mobiel.webp" width={585} height={1200} sizes="(min-width: 1024px) 230px, 180px" alt="Dezelfde winkel op een telefoon, nu als fietsenwinkel" className="absolute right-4 top-8 hidden h-auto w-[180px] rounded-[1.4rem] border-[5px] border-[#0b1220] shadow-2xl sm:block md:right-8 lg:top-12 lg:w-[230px] lg:rounded-[2rem] lg:border-[7px]" />
        </div>
      </div>
      <p className="font-lato mx-auto mt-4 max-w-6xl px-2 text-base text-slate-600">Dit is een voorbeeld dat wij zelf maakten. U kunt er niets bestellen.</p>
    </section>
  );
}
