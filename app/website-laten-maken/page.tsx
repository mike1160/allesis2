import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SITE_URL } from "@/lib/seo-config";
import { DIENST_PAGINAS } from "@/lib/vak-paginas";
import { WINKEL_PAGINAS } from "@/lib/vak-winkels";

const url = `${SITE_URL}/website-laten-maken`;
const GROEPEN = [
  { id: "vakmensen", titel: "Vakmensen, salons en praktijken", paginas: DIENST_PAGINAS },
  { id: "winkels", titel: "Winkels en detailhandel", paginas: WINKEL_PAGINAS },
];

const title = "Website laten maken per vak";
const description =
  "Een website die past bij uw vak: van loodgieter, kapper en massagepraktijk tot modewinkel, kaaswinkel en telefoonwinkel. €0 bouwkosten bij hosting vanaf €20 per maand.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { images: ["/opengraph-image"], title, description, url, locale: "nl_NL", type: "website" },
};

export default function Page() {
  return (
    <>
      <header className="bg-[#0b1220] px-6 pt-32 pb-16 text-white md:px-10 md:pt-40 md:pb-20">
        <div className="mx-auto max-w-6xl">
          <h1 className="font-sora max-w-4xl text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">Een website laten maken die past bij uw vak</h1>
          <p className="font-lato mt-6 max-w-2xl text-lg leading-relaxed text-white/80">
            Een loodgieter heeft een spoedknop nodig, een uitvaartondernemer juist rust. Kies uw vak en lees wat er op uw website hoort, hoe klanten zoeken en wat het kost.
          </p>
        </div>
      </header>
      <section className="bg-slate-50 px-6 py-16 md:px-10 md:py-20">
        {GROEPEN.map((g) => (
          <div key={g.id} id={g.id} className="mx-auto mb-16 max-w-6xl scroll-mt-28">
            <h2 className="font-sora text-3xl font-bold tracking-tight text-[#0b1220]">{g.titel}</h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {g.paginas.map((v) => (
                <Link key={v.slug} href={`/website-laten-maken/${v.slug}`} className="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:shadow-lg">
                  <h3 className="font-sora text-xl font-bold text-[#0b1220]">{v.label}</h3>
                  <p className="font-lato mt-2 leading-relaxed text-slate-600">{v.kortAntwoord}</p>
                  <span className="font-lato mt-4 inline-flex items-center gap-2 font-bold text-primary group-hover:underline">Bekijk de pagina <ArrowRight className="h-4 w-4" aria-hidden /></span>
                </Link>
              ))}
            </div>
          </div>
        ))}
        <p className="font-lato mx-auto mt-10 max-w-6xl text-slate-600">
          Staat uw vak er niet bij? Bekijk <Link href="/branches" className="font-bold text-primary underline">alle branches</Link> of <Link href="/contact" className="font-bold text-primary underline">vertel ons wat u doet</Link>.
        </p>
      </section>
    </>
  );
}
