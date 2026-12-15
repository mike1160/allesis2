import type { Metadata } from "next";
import { SITE_URL } from "@/lib/seo-config";

type M = { pad: string; titel: string; omschrijving: string; index?: boolean; type?: "website" | "article"; afbeelding?: string };

export function delenMeta({ pad, titel, omschrijving, index = true, type = "website", afbeelding }: M): Metadata {
  return {
    title: titel,
    description: omschrijving,
    keywords: null,
    alternates: { canonical: `${SITE_URL}${pad}` },
    robots: index ? undefined : { index: false, follow: true, googleBot: { index: false, follow: true } },
    openGraph: { title: titel, description: omschrijving, url: `${SITE_URL}${pad}`, locale: "nl_NL", type, siteName: "Allesis", ...(afbeelding ? { images: [{ url: afbeelding, width: 1200, height: 630 }] } : {}) },
    twitter: { card: "summary_large_image", title: titel, description: omschrijving, ...(afbeelding ? { images: [afbeelding] } : {}) },
  };
}
