import type { Metadata } from "next";
import { notFound } from "next/navigation";
import KennisArtikel from "@/components/kennis/KennisArtikel";
import { VRAGEN, vindVraag } from "@/lib/kennis/vragen";
import { pageAlternates, SITE_URL } from "@/lib/seo-config";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return VRAGEN.map((a) => ({ slug: a.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = vindVraag((await params).slug);
  if (!a) return {};
  const pad = `/vragen/${a.slug}`;
  return {
    title: a.metaTitel,
    description: a.omschrijving,
    alternates: pageAlternates(pad),
    openGraph: { images: ["/opengraph-image"], title: a.metaTitel, description: a.omschrijving, url: `${SITE_URL}${pad}`, type: "article", locale: "nl_NL" },
  };
}

export default async function VraagPage({ params }: Props) {
  const a = vindVraag((await params).slug);
  if (!a) notFound();
  return <KennisArtikel pad={`/vragen/${a.slug}`} {...a} />;
}
