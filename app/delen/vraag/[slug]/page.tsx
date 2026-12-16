import { cache } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TeamLabel } from "@/components/delen/BijdrageKaart";
import Kruimels from "@/components/delen/Kruimels";
import MeetBezoek from "@/components/delen/MeetBezoek";
import MeldKnop from "@/components/delen/MeldKnop";
import ReactieKnoppen from "@/components/delen/ReactieKnoppen";
import { KNOP, KOP1, KOP2, LINK, PAGINA } from "@/components/delen/stijl";
import JsonLd from "@/components/seo/JsonLd";
import { INDEX_DREMPEL } from "@/lib/delen/kwaliteit";
import { delenMeta } from "@/lib/delen/meta";
import { antwoordenOp, bijdrageOpSlug } from "@/lib/delen/opslag";
import { kruimels, vraagSchema } from "@/lib/delen/schema-org";
import { padVan } from "@/lib/delen/soorten";
import { SITE_URL } from "@/lib/seo-config";
import { themaVan } from "@/lib/delen/themas";

export const revalidate = 300;
export const generateStaticParams = () => [];
type Props = { params: Promise<{ slug: string }> };

const haal = cache(async (slug: string) => {
  const v = await bijdrageOpSlug(slug);
  return v?.soort === "vraag" ? { v, antwoorden: await antwoordenOp(v.id) } : null;
});

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const r = await haal((await params).slug);
  if (!r) return { title: "Niet gevonden", robots: { index: false } };
  const { v, antwoorden } = r;
  const begin = (antwoorden[0]?.tekst ?? v.tekst).replace(/\s+/g, " ").slice(0, 150);
  return delenMeta({
    pad: padVan(v), titel: v.titel, type: "article", afbeelding: `${SITE_URL}/delen/og/${v.slug}`,
    omschrijving: begin || `Een vraag over ${themaVan(v.thema)?.over}. Weet jij het antwoord?`,
    // Pas in zoekmachines als er een antwoord staat waar een ander iets aan heeft.
    index: antwoorden.some((a) => a.kwaliteit >= INDEX_DREMPEL),
  });
}

export default async function VraagPagina({ params }: Props) {
  const r = await haal((await params).slug);
  if (!r) notFound();
  const { v, antwoorden } = r;
  const t = themaVan(v.thema)!;
  const schema = vraagSchema(v, antwoorden);
  const naarAntwoord = `${padVan(v)}/antwoord`;
  return (
    <div className={PAGINA}>
      <MeetBezoek route="lezen" />
      <JsonLd data={[...(schema ? [schema] : []), kruimels([["Vragen", "/delen/vragen"], [v.titel, padVan(v)]])]} />
      <div className="mx-auto max-w-2xl">
        <Kruimels items={[["Vragen", "/delen/vragen"], [t.naam, `/delen/thema/${t.slug}`]]} />
        <h1 className={`${KOP1} break-words`}>{v.titel}</h1>
        {v.tekst && <p className="font-lato mt-5 whitespace-pre-line break-words text-lg leading-relaxed text-slate-700">{v.tekst}</p>}
        {v.herkomst === "team" && <div className="mt-4"><TeamLabel /></div>}
        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2">
          <Link href={naarAntwoord} className={KNOP}>Ik weet hier iets van</Link>
          <MeldKnop id={v.id} />
        </div>

        <section className="mt-14" aria-labelledby="antwoorden">
          <h2 id="antwoorden" className={KOP2}>{antwoorden.length === 0 ? "Nog geen antwoord" : antwoorden.length === 1 ? "1 antwoord" : `${antwoorden.length} antwoorden`}</h2>
          {antwoorden.length === 0 && <p className="font-lato mt-3 text-lg leading-relaxed text-slate-700">Heb jij dit meegemaakt? Een paar zinnen helpen al.</p>}
          <ul className="mt-6 space-y-8">
            {antwoorden.map((a) => (
              <li key={a.id} id={a.slug} className="scroll-mt-28 border-l-4 border-primary/40 pl-5 md:pl-7">
                {a.herkomst === "team" && <div className="mb-3"><TeamLabel /></div>}
                <p className="font-lato whitespace-pre-line break-words text-lg leading-relaxed text-[#0b1220]">{a.tekst}</p>
                <div className="mt-4"><ReactieKnoppen id={a.id} aantallen={{ hielp: a.aantal_hielp, herken: a.aantal_herken, dank: a.aantal_dank }} /></div>
                <MeldKnop id={a.id} />
              </li>
            ))}
          </ul>
        </section>
        <p className="font-lato mt-10 text-sm leading-relaxed text-slate-600">Dit zijn persoonlijke ervaringen, geen professioneel advies. Verder lezen: <Link href={`/delen/thema/${t.slug}`} className={LINK}>alles over {t.over}</Link>.</p>
      </div>
    </div>
  );
}
