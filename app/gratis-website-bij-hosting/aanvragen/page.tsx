import type { Metadata } from "next";
import { Suspense } from "react";
import FormulierTekst from "@/components/seo/FormulierTekst";
import GratisWebsiteForm from "@/components/GratisWebsiteForm";
import { AANVRAAG_PAD } from "@/lib/contact-kanalen";
import { SITE_URL } from "@/lib/seo-config";

export const metadata: Metadata = {
  title: "Gratis website aanvragen: geef uw wensen door",
  description:
    "Vraag uw gratis website bij hosting aan. Geef uw wensen, een paar regels tekst en uw foto's door, wij schrijven en bouwen de rest. Contact via WhatsApp of e-mail.",
  alternates: { canonical: `${SITE_URL}${AANVRAAG_PAD}` },
  openGraph: { images: ["/opengraph-image"], title: "Gratis website aanvragen | Allesis", url: `${SITE_URL}${AANVRAAG_PAD}`, locale: "nl_NL", type: "website" },
};

export default function AanvragenPage() {
  return (
    <Suspense fallback={<FormulierTekst titel="Gratis website aanvragen bij hosting" tekst="Geef uw wensen, een paar regels tekst en uw foto's door. Wij schrijven en bouwen de rest en reageren binnen één werkdag via WhatsApp of e-mail." punten={["€0 bouwkosten, tot maximaal 80 uur werk", "Hosting Zorgeloos €20 per maand excl. btw, minimaal 12 maanden", "Aanvragen is vrijblijvend en op basis van acceptatie"]} />}>
      <GratisWebsiteForm aanbod="hosting" />
    </Suspense>
  );
}
