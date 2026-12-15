import type { Metadata } from "next";
import { Suspense } from "react";
import FormulierTekst from "@/components/seo/FormulierTekst";
import MigratieAanvragenClient from "@/components/MigratieAanvragenClient";
import { pageAlternates, SITE_URL } from "@/lib/seo-config";

export const metadata: Metadata = {
  title: "Website migreren | Van WordPress, Wix of Shopify naar Next.js",
  description:
    "Migreer uw WordPress, Wix of Shopify site naar een snelle Next.js website. Behoud van SEO, content en domeinnaam. Vanaf €299. Allesis Haarlem.",
  alternates: pageAlternates("/migratie-aanvragen"),
  openGraph: {
    images: ["/opengraph-image"],
    title: "Website migreren naar Next.js | Allesis",
    description:
      "Migreer uw WordPress, Wix of Shopify site naar Next.js. Behoud van SEO, content en domeinnaam. Vanaf €299.",
    url: `${SITE_URL}/migratie-aanvragen`,
    locale: "nl_NL",
    type: "website",
  },
};

export default function MigratieAanvragenPage() {
  return (
    <Suspense fallback={<FormulierTekst titel="Website migreren naar Next.js" tekst="WordPress, Wix, Shopify of iets anders: Allesis zet uw website over naar Next.js, met behoud van content, vindbaarheid en domeinnaam." punten={["Migratie vanaf €299 eenmalig", "Vrijblijvende offerte binnen één werkdag"]} />}>
      <MigratieAanvragenClient />
    </Suspense>
  );
}
