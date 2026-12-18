import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

/** Zwart blok op de homepage dat naar de uitlegpagina over datalekken leidt. */
export default function DatalekBlok() {
  return (
    <section aria-labelledby="datalek-blok" className="bg-white px-4 py-16 md:px-10 md:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-8 overflow-hidden rounded-3xl bg-black px-6 pt-10 text-white md:grid-cols-[1.2fr_1fr] md:px-12 md:py-12">
        <div>
          <p className="font-lato text-lg font-bold text-[#FF9A3D]">Nieuw: uitleg over datalekken</p>
          <h2 id="datalek-blok" className="font-sora mt-3 text-[clamp(2rem,4.4vw,3.2rem)] font-extrabold leading-[1.08] tracking-tight text-balance">
            Datalek? Dan telt elk uur
          </h2>
          <p className="font-lato mt-5 text-lg leading-relaxed text-white/80">
            Wat is een datalek, wat zijn de gevolgen en wat doet u in de eerste 72 uur? En wie is er eigenlijk
            verantwoordelijk: u of uw webbouwer? Wij leggen het in gewone taal uit, met een stappenplan.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
            <Link href="/datalek" className="font-lato inline-flex min-h-[56px] items-center justify-center gap-2 rounded-xl bg-[#FF9A3D] px-7 text-lg font-bold text-black hover:bg-white">
              Lees wat u moet doen <ArrowRight className="h-5 w-5" aria-hidden />
            </Link>
            <Link href="/datalek#stappen" className="font-lato inline-flex min-h-[44px] items-center justify-center text-lg font-bold underline underline-offset-4">
              Direct naar het stappenplan
            </Link>
          </div>
        </div>
        <Image src="/datalek/deur.webp" width={924} height={1010} sizes="(min-width: 768px) 420px, 80vw" alt="Een geschrokken emoji duwt een deur dicht waar cijfers en een alarmlicht doorheen komen" className="mx-auto h-auto w-[80%] max-w-[420px] md:w-full" />
      </div>
    </section>
  );
}
