import type { Metadata } from "next";
import DemoBalk, { DEMO_METADATA } from "@/components/particulier/DemoBalk";
import { BakZelf, Bananenklok, Recept } from "@/components/particulier/CakeBakken";

export const metadata: Metadata = {
  title: "Voorbeeld: cake bakken",
  description: "Voorbeeld van een eigen website over cake bakken: bak de cake eerst op uw scherm, daarna in uw oven.",
  ...DEMO_METADATA,
};

const FOTOS = [
  { src: "/cake/twee-cakes.webp", alt: "Twee versgebakken cakes met chocoladedruppels", tekst: "Twee tegelijk, want één is zo op" },
  { src: "/cake/cake-chocoladedruppels.webp", alt: "Cake met veel chocoladedruppels in een bakblik", tekst: "Extra chocolade" },
  { src: "/cake/cake-van-binnen.webp", alt: "Luchtige binnenkant van een aangesneden cake", tekst: "Zo hoort het van binnen" },
  { src: "/cake/cakes-op-plank.webp", alt: "Twee cakes op een houten plank", tekst: "Afkoelen op de plank" },
  { src: "/cake/cake-uit-de-oven.webp", alt: "Cake in een bakblik, net uit de oven", tekst: "Net uit de oven" },
];

export default function CakeDemo() {
  return (
    <div className="bg-[#1a0f0a] pt-(--kop) text-[#fff6e9]">
      <DemoBalk thema="Cake bakken" themaHref="/particulier/cake-bakken-website" noot="recept en teksten zijn voorbeelden." />

      <header className="relative overflow-hidden px-6 py-16 md:px-10 md:py-24">
        <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-[#ff9a2e]/25 blur-3xl" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[1fr_320px]">
          <div>
            <p className="font-lato text-xs font-bold uppercase tracking-[0.2em] text-[#ffc46b]">Vers uit de thuisoven</p>
            <h1 className="font-sora mt-4 text-[clamp(3rem,10vw,7rem)] font-bold leading-[0.95] tracking-tight">
              Bak &apos;m eerst<br /><span className="text-[#ffb23e]">op je scherm.</span>
            </h1>
            <p className="font-lato mt-6 max-w-xl text-lg leading-relaxed text-[#fff6e9]/80">
              Gooi de ingrediënten in de kom, roer, zet de cake in de oven en snijd hem aan. Daarna doe je het echt.
            </p>
            <a href="#bak" className="font-lato mt-8 inline-flex rounded-full bg-[#ffb23e] px-8 py-4 text-lg font-bold text-[#1a0f0a] transition hover:scale-105">Begin met bakken</a>
          </div>
          <video className="mx-auto aspect-[9/16] w-full max-w-[320px] rotate-2 rounded-3xl border-4 border-[#fff6e9] object-cover shadow-2xl" src="/cake/cake-bakken.mp4" poster="/cake/cake-bakken-poster.webp" aria-label="Filmpje: de ingrediënten voor de cake staan klaar" autoPlay muted loop playsInline controls />
        </div>
      </header>

      <BakZelf />
      <Bananenklok />
      <Recept />

      <section className="px-6 py-20 md:px-10">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-sora text-4xl font-bold">Uit onze oven</h2>
          <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {FOTOS.map((f, i) => (
              <li key={f.src} className={`rounded-md bg-[#fff6e9] p-3 pb-4 text-[#1a0f0a] shadow-xl transition duration-300 hover:rotate-0 hover:scale-105 ${i % 2 ? "rotate-2" : "-rotate-2"}`}>
                {/* eslint-disable-next-line @next/next/no-img-element -- eigen, al verkleinde webp */}
                <img src={f.src} alt={f.alt} loading="lazy" className="aspect-square w-full object-cover" />
                <p className="font-sora mt-3 text-center font-bold">{f.tekst}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
