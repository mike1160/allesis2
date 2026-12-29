import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ThemaPagina from "@/components/particulier/ThemaPagina";
import { DIEREN, vindThema } from "@/lib/particulier";
import { pageAlternates, SITE_URL } from "@/lib/seo-config";

type Props = { params: Promise<{ slug: string; dier: string }> };
const THEMA = "huisdier-in-memoriam";

export function generateStaticParams() {
  return DIEREN.map((d) => ({ slug: THEMA, dier: d.slug }));
}
export const dynamicParams = false;

function vind(slug: string, dier: string) {
  const thema = slug === THEMA ? vindThema(slug) : undefined;
  const d = DIEREN.find((x) => x.slug === dier);
  return thema && d ? { thema, d } : null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, dier } = await params;
  const r = vind(slug, dier);
  if (!r) return {};
  const pad = `/particulier/${THEMA}/${r.d.slug}`;
  const titel = `In memoriam ${r.d.naam}: een herinneringswebsite voor uw overleden ${r.d.naam}`;
  const omschrijving = `Uw ${r.d.naam} overleden? Maak een eigen herinneringswebsite met foto's, levensverhaal en herinneringskalender. Gratis gemaakt, €5,99 per maand, per jaar vooruit.`;
  return { title: titel, description: omschrijving, alternates: pageAlternates(pad), openGraph: { images: ["/opengraph-image"], title: titel, description: omschrijving, url: `${SITE_URL}${pad}`, locale: "nl_NL" } };
}

export default async function Page({ params }: Props) {
  const { slug, dier } = await params;
  const r = vind(slug, dier);
  if (!r) notFound();
  return (
    <ThemaPagina
      thema={r.thema}
      pad={`/particulier/${THEMA}/${r.d.slug}`}
      titel={`In memoriam voor uw ${r.d.naam}`}
      intro={`${r.d.zin} Afscheid nemen van uw ${r.d.naam} doet pijn. Wij maken een eigen herinneringsplek, met de foto's, de verhalen en de dagen die u niet wilt vergeten.`}
    />
  );
}
