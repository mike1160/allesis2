import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TaalThema } from "@/components/particulier/TaalPagina";
import { THEMAS, vindThema } from "@/lib/particulier";
import { THEMA_TEKSTEN } from "@/lib/particulier-talen";
import { SITE_URL } from "@/lib/seo-config";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return THEMAS.map((t) => ({ slug: t.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const x = THEMA_TEKSTEN.th[slug];
  if (!x) return {};
  return { title: x.naam, description: x.intro, alternates: { canonical: `${SITE_URL}/th/particulier/${slug}` }, openGraph: { images: ["/opengraph-image"], locale: "th_TH" } };
}

export default async function Page({ params }: Props) {
  const t = vindThema((await params).slug);
  if (!t) notFound();
  return <TaalThema taal="th" thema={t} />;
}
