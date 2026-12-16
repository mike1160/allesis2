import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { delenAan } from "@/lib/delen/aan";
import { FOTOS, fotoPaginaUrl, fotograafUrl, fotoUrl } from "@/lib/fotos";

const FOTO = FOTOS.vertellen;

/** Aankondiging bovenaan de homepage. Staat er alleen als Allesis Delen aan is. */
export default function NieuwDelen() {
  if (!delenAan()) return null;
  return (
    <section aria-labelledby="nieuw-delen" className="bg-white px-6 pb-16 md:px-10 md:pb-20">
      <div className="mx-auto grid max-w-6xl overflow-hidden rounded-3xl bg-[#0b1220] text-white md:grid-cols-2">
        <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[400px]">
          {/* eslint-disable-next-line @next/next/no-img-element -- Unsplash vraagt om direct te linken naar hun CDN */}
          <img
            src={fotoUrl(FOTO, 900)}
            srcSet={`${fotoUrl(FOTO, 600)} 600w, ${fotoUrl(FOTO, 900)} 900w, ${fotoUrl(FOTO, 1400)} 1400w`}
            sizes="(min-width: 1152px) 576px, (min-width: 768px) 50vw, 100vw"
            alt={FOTO.alt}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover object-top"
          />
          <p className="font-lato absolute bottom-0 left-0 rounded-tr-lg bg-[#0b1220]/75 px-3 py-1.5 text-xs text-white">
            Foto:{" "}
            <a href={fotograafUrl(FOTO)} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">{FOTO.fotograaf}</a> /{" "}
            <a href={fotoPaginaUrl(FOTO)} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">Unsplash</a>
          </p>
        </div>
        <div className="flex flex-col justify-center p-7 md:p-12">
          <p className="font-sora text-xl font-bold text-[#b5d98c]">Nieuw: Allesis Delen!</p>
          <h2 id="nieuw-delen" className="font-sora mt-3 text-[clamp(1.8rem,3.2vw,2.6rem)] font-bold leading-tight tracking-tight">
            Wat jij hebt geleerd, helpt een ander verder
          </h2>
          <p className="font-lato mt-4 text-lg leading-relaxed text-white/85">
            Een huis leeggeruimd, een fout gemaakt, iets slims ontdekt? Schrijf het op. Een paar zinnen is genoeg en je naam hoeft er niet bij.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">
            <Link href="/delen" className="font-lato inline-flex min-h-[56px] items-center justify-center gap-2 rounded-xl bg-white px-7 text-lg font-bold text-[#0b1220] hover:bg-slate-100">
              Ontdek Allesis Delen <ArrowRight className="h-5 w-5" aria-hidden />
            </Link>
            <Link href="/delen/tip" className="font-lato inline-flex min-h-[44px] items-center justify-center text-lg font-bold text-white underline underline-offset-4">
              Deel meteen een tip
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
