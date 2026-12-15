import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ThemaPagina from "@/components/particulier/ThemaPagina";
import { THEMAS, vindThema } from "@/lib/particulier";
import { pageAlternates, SITE_URL } from "@/lib/seo-config";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return THEMAS.map((t) => ({ slug: t.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = vindThema((await params).slug);
  if (!t) return {};
  const pad = `/particulier/${t.slug}`;
  return {
    title: t.metaTitel,
    description: t.omschrijving,
    alternates: pageAlternates(pad),
    openGraph: { images: ["/opengraph-image"], title: t.metaTitel, description: t.omschrijving, url: `${SITE_URL}${pad}`, locale: "nl_NL" },
  };
}

export default async function Page({ params }: Props) {
  const t = vindThema((await params).slug);
  if (!t) notFound();
  return <ThemaPagina thema={t} pad={`/particulier/${t.slug}`} />;
}
