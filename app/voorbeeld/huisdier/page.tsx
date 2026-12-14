import type { Metadata } from "next";
import Link from "next/link";
import { Heart } from "lucide-react";
import FotoAchtergrond from "@/components/FotoAchtergrond";
import DemoBalk, { DEMO_METADATA } from "@/components/particulier/DemoBalk";
import { AgendaKnop } from "@/components/particulier/DemoOnderdelen";
import { FOTOS } from "@/lib/fotos";
import { DIEREN } from "@/lib/particulier";

export const metadata: Metadata = {
  title: "Voorbeeld: in memoriam voor een huisdier",
  description: "Voorbeeld van een herinneringswebsite voor een overleden hond.",
  ...DEMO_METADATA,
};

const STREKEN = [
  ["De sok-dief", "Geen sok was veilig. We vonden ze terug in zijn mand, netjes op een stapel."],
  ["Zaterdag = strand", "Om 8 uur stond hij al bij de deur, riem in de bek. Tien jaar lang."],
  ["Oppas van de kinderen", "Toen Lotte geboren werd, sliep Bram elke nacht naast de wieg."],
];

export default function HuisdierDemo() {
  return (
    <div className="bg-[#fbf8f3] pt-[4.25rem] text-[#3b2f23]">
      <DemoBalk thema="In memoriam voor uw huisdier" themaHref="/particulier/huisdier-in-memoriam" />

      <header className="relative overflow-hidden bg-[#3b2f23] px-6 py-24 text-white md:px-10 md:py-32">
        <FotoAchtergrond foto={FOTOS.hond} prioriteit sterkte="midden" positie="center 40%" />
        <div className="relative mx-auto max-w-5xl">
          <p className="font-lato text-sm uppercase tracking-[0.3em] text-white/65">Voor altijd onze beste vriend</p>
          <h1 className="font-sora mt-4 text-[clamp(3rem,9vw,6rem)] font-bold leading-none">Bram</h1>
          <p className="font-lato mt-4 text-lg text-white/85">Labrador · 2 april 2012 – 9 oktober 2026</p>
          <p className="font-lato mt-6 max-w-xl text-lg italic leading-relaxed text-white/75">
            “Veertien jaar lang de eerste die ons begroette, en de laatste die ging slapen.”
          </p>
        </div>
      </header>

      <section className="px-6 py-16 md:px-10">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-sora text-3xl font-bold">Het verhaal van Bram</h2>
          <p className="font-lato mt-4 max-w-3xl text-lg leading-relaxed text-[#5a4a3a]">
            We haalden Bram op als pup van acht weken bij een boer in de polder. Hij paste in een schoenendoos en at die
            dezelfde avond nog op. Hij groeide op met onze kinderen, ging mee op elke vakantie en kende elke boom in het park.
          </p>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {STREKEN.map(([t, x]) => (
              <div key={t} className="rounded-2xl bg-white p-6 shadow-sm">
                <Heart className="h-5 w-5 text-[#c2703d]" aria-hidden />
                <p className="font-sora mt-3 font-bold">{t}</p>
                <p className="font-lato mt-1.5 text-[15px] leading-relaxed text-[#5a4a3a]">{x}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-16 md:px-10">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-sora text-3xl font-bold">Dagen voor Bram</h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              { titel: "Bram jarig", datum: "2012-04-02", label: "2 april" },
              { titel: "Bram kwam thuis", datum: "2012-05-28", label: "28 mei" },
              { titel: "Afscheid van Bram", datum: "2026-10-09", label: "9 oktober" },
            ].map((k) => (
              <li key={k.titel} className="rounded-2xl bg-[#fbf8f3] p-6">
                <p className="font-sora text-2xl font-bold text-[#c2703d]">{k.label}</p>
                <p className="font-lato mt-1">{k.titel}</p>
                <AgendaKnop titel={k.titel} datum={k.datum} className="mt-3 text-[#3b2f23]" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-6 py-16 md:px-10">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-sora text-3xl font-bold">Lieve woorden</h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {[
              ["Dierenarts Annemiek", "Wat was Bram een lieve, dappere patiënt. Hij had het mooiste leven dat een hond kan hebben."],
              ["Buurman Kees", "Ik mis hem bij het hek. Elke ochtend een koekje, veertien jaar lang."],
            ].map(([van, x]) => (
              <li key={van} className="rounded-2xl bg-white p-6 shadow-sm">
                <p className="font-lato leading-relaxed text-[#5a4a3a]">{x}</p>
                <p className="font-lato mt-2 text-sm font-bold text-[#c2703d]">— {van}</p>
              </li>
            ))}
          </ul>
          <div className="mt-12 rounded-2xl border border-dashed border-[#c2703d]/40 p-6">
            <p className="font-sora font-bold">Dit kan voor elk dier</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {DIEREN.map((d) => (
                <li key={d.slug}>
                  <Link href={`/particulier/huisdier-in-memoriam/${d.slug}`} className="font-lato inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-sm shadow-sm hover:underline">
                    <span aria-hidden>{d.emoji}</span> {d.naam}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
