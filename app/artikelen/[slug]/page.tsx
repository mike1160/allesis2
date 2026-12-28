import type { Metadata } from "next";
import { notFound } from "next/navigation";
import KennisArtikel from "@/components/kennis/KennisArtikel";
import { MKB_ARTIKELEN, vindMkbArtikel } from "@/lib/kennis/mkb-artikelen";
import { pageAlternates, SITE_URL } from "@/lib/seo-config";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return MKB_ARTIKELEN.map((a) => ({ slug: a.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = vindMkbArtikel((await params).slug);
  if (!a) return {};
  const pad = `/artikelen/${a.slug}`;
  return {
    title: a.metaTitel,
    description: a.omschrijving,
    alternates: pageAlternates(pad),
    openGraph: { images: ["/opengraph-image"], title: a.metaTitel, description: a.omschrijving, url: `${SITE_URL}${pad}`, type: "article", locale: "nl_NL" },
  };
}

export default async function MkbArtikelPage({ params }: Props) {
  const a = vindMkbArtikel((await params).slug);
  if (!a) notFound();
  const secties = a.bronnen.length
    ? [...a.secties, { id: "bronnen", titel: "Bronnen", blokken: [{ soort: "lijst" as const, items: a.bronnen.map((b) => `${b.naam}: ${b.url}`) }, { soort: "tekst" as const, tekst: "Stand van zaken: 28 december 2026." }] }]
    : a.secties;
  return <KennisArtikel pad={`/artikelen/${a.slug}`} {...a} secties={secties} />;
}
