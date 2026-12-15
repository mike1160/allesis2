import type { Metadata } from "next";
import { Suspense } from "react";
import FormulierTekst from "@/components/seo/FormulierTekst";
import PageSpeedCheckClient from "@/components/PageSpeedCheckClient";
import { pageAlternates, SITE_URL } from "@/lib/seo-config";

export const metadata: Metadata = {
  title: "Gratis PageSpeed-check — snelheid & Core Web Vitals",
  description:
    "Test gratis de snelheid van uw website op mobiel en desktop. Scores, LCP, CLS, INP en concrete verbeterpunten — geen registratie.",
  alternates: pageAlternates("/pagespeed-check"),
  openGraph: {
    images: ["/opengraph-image"],
    title: "Gratis PageSpeed-check | Allesis",
    description: "Direct inzicht in laadtijd en Core Web Vitals voor uw domein.",
    url: `${SITE_URL}/pagespeed-check`,
    locale: "nl_NL",
    type: "website",
  },
};

export default function PageSpeedCheckPage() {
  return (
    <Suspense fallback={<FormulierTekst titel="Gratis PageSpeed-check voor uw website" tekst="Vul uw domeinnaam in en ontvang direct een rapport met snelheidsscores, Core Web Vitals en verbeterpunten. U hoeft zich niet te registreren." punten={["Score op mobiel en desktop", "LCP, CLS en INP", "Concrete verbeterpunten"]} />}>
      <PageSpeedCheckClient />
    </Suspense>
  );
}
