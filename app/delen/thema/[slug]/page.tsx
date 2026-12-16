import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BijdrageKaart from "@/components/delen/BijdrageKaart";
import Kruimels from "@/components/delen/Kruimels";
import MeetBezoek from "@/components/delen/MeetBezoek";
import Doel from "@/components/delen/Doel";
import { KNOP, KOP1, KOP2, LINK, PAGINA } from "@/components/delen/stijl";
import VoorbeeldKaart from "@/components/delen/VoorbeeldKaart";
import JsonLd from "@/components/seo/JsonLd";
import { delenMeta } from "@/lib/delen/meta";
import { aantalOpenbaar, openbareBijdragen } from "@/lib/delen/opslag";
import { kruimels } from "@/lib/delen/schema-org";
import { THEMAS, THEMA_SLUGS, themaVan } from "@/lib/delen/themas";
import { VOORBEELDEN } from "@/lib/delen/voorbeelden";
import { SITE_URL } from "@/lib/seo-config";

export const revalidate = 300;
export const generateStaticParams = () => [];

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = themaVan((await params).slug);
  if (!t) return { title: "Niet gevonden", robots: { index: false } };
  return delenMeta({ pad: `/delen/thema/${t.slug}`, titel: `${t.naam}: tips en ervaringen`, omschrijving: `${t.kort}. Lees wat anderen leerden over ${t.over}, en deel zelf een tip zonder naam of account.`, afbeelding: `${SITE_URL}/delen/og/thema-${t.slug}` });
}

export default async function ThemaPagina({ params }: Props) {
  const t = themaVan((await params).slug);
  if (!t) notFound();
  const [nieuw, top, aantal] = await Promise.all([
    openbareBijdragen({ thema: t.slug, soorten: ["tip", "verhaal", "brief", "wijsheid", "ingesproken"], max: 60 }),
    openbareBijdragen({ thema: t.slug, soorten: ["tip", "verhaal", "brief", "wijsheid", "ingesproken"], volgorde: "behulpzaam", max: 3 }),
    aantalOpenbaar(t.slug),
  ]);
  const topIds = new Set(top.map((b) => b.id));
  const i = THEMA_SLUGS.indexOf(t.slug);
  const buren = [1, 2, 3].map((n) => THEMAS[(i + n) % THEMAS.length]);

  return (
    <div className={PAGINA}>
      <MeetBezoek route="lezen" />
      <JsonLd data={[
        { "@type": "CollectionPage", "@id": `${SITE_URL}/delen/thema/${t.slug}#pagina`, url: `${SITE_URL}/delen/thema/${t.slug}`, name: t.naam, description: t.inleiding[0], inLanguage: "nl", isPartOf: { "@id": `${SITE_URL}/#website` } },
        kruimels([[t.naam, `/delen/thema/${t.slug}`]]),
      ]} />
      <div className="mx-auto max-w-6xl">
        <Kruimels items={[]} />
        <div className="max-w-2xl">
          <h1 className={KOP1}>{t.naam}</h1>
          {t.inleiding.map((p) => <p key={p} className="font-lato mt-5 text-lg leading-relaxed text-slate-700">{p}</p>)}
          <Link href={`/delen/tip?thema=${t.slug}`} className={`${KNOP} mt-7`}>Deel jouw tip over {t.over}</Link>
          {aantal > 0 && <Doel aantal={aantal} doel={t.doel} over={t.over} />}
        </div>

        {(t.stappen || t.letOp) && (
          <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:gap-16">
            {t.stappen && (
              <section className="rounded-3xl bg-[#EFF5FF] p-6 md:p-9" aria-labelledby="verhaal">
                <h2 id="verhaal" className={KOP2}>Vertel het hele verhaal</h2>
                <p className="font-lato mt-3 text-lg leading-relaxed text-slate-700">We stellen je vier vragen. Een paar zinnen per antwoord is genoeg, en overslaan mag.</p>
                <ol className="font-lato mt-5 list-decimal space-y-2 pl-5 text-lg leading-relaxed text-[#0b1220]">{t.stappen.map((s) => <li key={s.kop} className="pl-1">{s.vraag}</li>)}</ol>
                <Link href={`/delen/verhaal?thema=${t.slug}`} className={`${KNOP} mt-7`}>Begin met vraag 1</Link>
              </section>
            )}
            {t.letOp && (
              <section aria-labelledby="let-op" className="lg:py-9">
                <h2 id="let-op" className={KOP2}>Voordat je begint</h2>
                <ul className="font-lato mt-4 divide-y divide-slate-200 border-y border-slate-200 text-lg leading-relaxed text-slate-700">{t.letOp.map((r) => <li key={r} className="py-4">{r}</li>)}</ul>
              </section>
            )}
          </div>
        )}

        {top.length > 0 && (
          <section className="mt-14" aria-labelledby="top">
            <h2 id="top" className={KOP2}>Meest behulpzaam</h2>
            <ul className="mt-6 grid gap-4 md:grid-cols-3">{top.map((b) => <li key={b.id}><BijdrageKaart b={b} /></li>)}</ul>
          </section>
        )}
        <section className="mt-14" aria-labelledby="nieuw">
          <h2 id="nieuw" className={KOP2}>{nieuw.length ? "Alle tips en ervaringen" : `Drie tips over ${t.over}`}</h2>
          {nieuw.length > 0 && (
            <ul className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{nieuw.filter((b) => !topIds.has(b.id)).map((b) => <li key={b.id}><BijdrageKaart b={b} /></li>)}</ul>
          )}
          <p className="font-lato mt-3 max-w-2xl text-lg leading-relaxed text-slate-700">Deze tips komen van Allesis zelf. Heb jij het meegemaakt? Dan is jouw tip nog meer waard. <Link href={`/delen/tip?thema=${t.slug}`} className={LINK}>Zet hem erbij</Link>.</p>
          <ul className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{(VOORBEELDEN[t.slug] ?? []).map((v) => <li key={v.titel}><VoorbeeldKaart v={v} /></li>)}</ul>
        </section>
        {t.dienst && (
          <section className="mt-14 max-w-2xl" aria-labelledby="dienst">
            <h2 id="dienst" className={KOP2}>{t.dienst.kop}</h2>
            <p className="font-lato mt-3 text-lg leading-relaxed text-slate-700">{t.dienst.tekst}</p>
            <Link href={t.dienst.pad} className={`font-lato mt-2 inline-flex min-h-[44px] items-center text-lg ${LINK}`}>{t.dienst.knop}</Link>
          </section>
        )}
        <nav className="mt-14 border-t border-slate-200 pt-8" aria-label="Andere onderwerpen">
          <h2 className="font-sora text-lg font-bold text-[#0b1220]">Andere onderwerpen</h2>
          <ul className="font-lato mt-3 flex flex-wrap gap-x-6">
            {buren.map((b) => <li key={b.slug}><Link href={`/delen/thema/${b.slug}`} className={`inline-flex min-h-[44px] items-center ${LINK}`}>{b.naam}</Link></li>)}
          </ul>
        </nav>
      </div>
    </div>
  );
}
