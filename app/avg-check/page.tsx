import type { Metadata } from "next";
import { Suspense } from "react";
import FormulierTekst from "@/components/seo/FormulierTekst";
import AvgCheckClient from "@/components/AvgCheckClient";
import { pageAlternates, SITE_URL } from "@/lib/seo-config";

export const metadata: Metadata = {
  title: "Gratis AVG-check voor uw website",
  description:
    "Direct inzicht in SSL, privacybeleid, cookies en meer. Gratis rapport — geen registratie. Allesis helpt bij het oplossen van bevindingen.",
  alternates: pageAlternates("/avg-check"),
  openGraph: {
    images: ["/opengraph-image"],
    title: "Gratis AVG-check | Allesis",
    description: "Controleer uw site op privacy en techniek.",
    url: `${SITE_URL}/avg-check`,
    locale: "nl_NL",
    type: "website",
  },
};

export default function AvgCheckPage() {
  return (
    <Suspense fallback={<FormulierTekst titel="Gratis AVG-check voor uw website" tekst="Vul uw domein in en krijg direct een rapport over de privacy en techniek van uw website. U hoeft zich niet te registreren." punten={["SSL-certificaat en HTTPS-doorverwijzing", "Privacybeleid en cookiebanner", "Toestemming voor Google Analytics", "Sitemap"]} />}>
      <AvgCheckClient />
    </Suspense>
  );
}
