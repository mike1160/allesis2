import { cache } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BijdrageKaart, { TeamLabel } from "@/components/delen/BijdrageKaart";
import BijdrageTekst from "@/components/delen/BijdrageTekst";
import Kruimels from "@/components/delen/Kruimels";
import MeetBezoek from "@/components/delen/MeetBezoek";
import MeldKnop from "@/components/delen/MeldKnop";
import ReactieKnoppen from "@/components/delen/ReactieKnoppen";
import { KNOP, KOP1, KOP2, LINK, PAGINA } from "@/components/delen/stijl";
import JsonLd from "@/components/seo/JsonLd";
import { INDEX_DREMPEL } from "@/lib/delen/kwaliteit";
import { delenMeta } from "@/lib/delen/meta";
import { bijdrageOpId, bijdrageOpSlug, verwant } from "@/lib/delen/opslag";
import { bijdrageSchema, kruimels } from "@/lib/delen/schema-org";
import { padVan, SOORT_INFO, titelUit } from "@/lib/delen/soorten";
import { SITE_URL } from "@/lib/seo-config";
import { themaVan } from "@/lib/delen/themas";

export const revalidate = 300;
export const generateStaticParams = () => [];

type Props = { params: Promise<{ slug: string }> };

const haal = cache(async (slug: string) => {
  const b = await bijdrageOpSlug(slug);
  if (!b || b.soort === "vraag") return null;
  return { b, vraag: b.vraag_id ? await bijdrageOpId(b.vraag_id) : null };
});

const kort = (t: string) => { const s = t.replace(/\s+/g, " "); return s.length > 155 ? `${s.slice(0, 154).replace(/\s+\S*$/, "")}…` : s; };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const r = await haal((await params).slug);
  if (!r) return { title: "Niet gevonden", robots: { index: false } };
  const { b, vraag } = r;
  // Een antwoord hoort bij zijn vraag: die pagina is dan het origineel.
  return delenMeta({ pad: vraag ? padVan(vraag) : padVan(b), titel: b.titel, omschrijving: kort(b.tekst), index: !b.vraag_id && b.kwaliteit >= INDEX_DREMPEL, type: "article", afbeelding: `${SITE_URL}/delen/og/${b.slug}` });
}

export default async function ErvaringPagina({ params }: Props) {
  const r = await haal((await params).slug);
  if (!r) notFound();
  const { b, vraag } = r;
  const t = themaVan(b.thema)!;
  const meer = await verwant(b.thema, b.id);
  const titelIsTekst = b.soort === "tip" || (b.titel === titelUit(b.tekst) && b.tekst.length < 400);
  const pad: [string, string][] = [[t.naam, `/delen/thema/${t.slug}`]];

  return (
    <div className={PAGINA}>
      <MeetBezoek route="lezen" />
      <JsonLd data={[bijdrageSchema(b), kruimels([...pad, [b.titel, padVan(b)]])]} />
      <div className="mx-auto max-w-2xl">
        <Kruimels items={pad} />
        <article>
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <p className="font-lato font-bold text-slate-600">{SOORT_INFO[b.soort].naam} over {t.over}</p>
            {b.herkomst === "team" && <TeamLabel />}
          </div>
          {vraag && <p className="font-lato mb-5 text-lg text-slate-700">Antwoord op <Link href={padVan(vraag)} className={LINK}>{vraag.titel}</Link></p>}
          <h1 className={titelIsTekst ? "sr-only" : `${KOP1} mb-6 break-words`}>{b.titel}</h1>
          {titelIsTekst ? (
            <blockquote className="font-sora whitespace-pre-line break-words text-[clamp(1.4rem,4vw,2.1rem)] font-bold leading-snug tracking-tight text-[#0b1220]">{b.tekst}</blockquote>
          ) : <BijdrageTekst soort={b.soort} tekst={b.tekst} />}
          <p className="font-lato mt-6 text-slate-600">
            {b.herkomst === "team" ? "Geschreven door het Allesis-team" : "Gedeeld zonder naam"}, op <time dateTime={b.gepubliceerd_op}>{new Date(b.gepubliceerd_op).toLocaleDateString("nl-NL", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Amsterdam" })}</time>
          </p>
        </article>
        <div className="mt-8"><ReactieKnoppen id={b.id} aantallen={{ hielp: b.aantal_hielp, herken: b.aantal_herken, dank: b.aantal_dank }} /></div>
        <div className="mt-4"><MeldKnop id={b.id} /></div>
        <p className="font-lato mt-2 text-sm leading-relaxed text-slate-600">Dit is een persoonlijke ervaring, geen professioneel advies.</p>

        <section className="mt-12 rounded-2xl bg-[#EFF5FF] p-6 md:p-8">
          <h2 className={KOP2}>{t.vraag}</h2>
          <p className="font-lato mt-2 text-lg leading-relaxed text-slate-700">Eén tip van een paar zinnen is genoeg. Zonder naam of account.</p>
          <Link href={`/delen/tip?thema=${t.slug}`} className={`${KNOP} mt-5`}>Deel jouw tip</Link>
        </section>
      </div>
      {meer.length > 0 && (
        <section className="mx-auto mt-14 max-w-6xl" aria-labelledby="meer">
          <h2 id="meer" className={KOP2}>Meer om te lezen</h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">{meer.map((x) => <li key={x.id}><BijdrageKaart b={x} metThema /></li>)}</ul>
          <p className="font-lato mt-6"><Link href={`/delen/thema/${t.slug}`} className={LINK}>Alles over {t.over}</Link></p>
        </section>
      )}
    </div>
  );
}
