import type { Metadata } from "next";
import { notFound } from "next/navigation";
import KennisArtikel from "@/components/kennis/KennisArtikel";
import { ARTIKELEN, vindArtikel } from "@/lib/kennis/artikelen";
import { pageAlternates, SITE_URL } from "@/lib/seo-config";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return ARTIKELEN.map((a) => ({ slug: a.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = vindArtikel((await params).slug);
  if (!a) return {};
  const pad = `/cybersecurity/${a.slug}`;
  return {
    title: a.metaTitel,
    description: a.omschrijving,
    alternates: pageAlternates(pad),
    openGraph: { images: ["/opengraph-image"], title: a.metaTitel, description: a.omschrijving, url: `${SITE_URL}${pad}`, type: "article", locale: "nl_NL" },
  };
}

export default async function ArtikelPage({ params }: Props) {
  const a = vindArtikel((await params).slug);
  if (!a) notFound();
  return <KennisArtikel pad={`/cybersecurity/${a.slug}`} {...a} />;
}
