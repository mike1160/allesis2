import type { Metadata } from "next";
import { Suspense } from "react";
import FormulierTekst from "@/components/seo/FormulierTekst";
import GratisWebsiteForm from "@/components/GratisWebsiteForm";
import { pageAlternates, SITE_URL } from "@/lib/seo-config";

export const metadata: Metadata = {
  title: "Gratis website aanvragen — one-pager, u betaalt alleen hosting",
  description:
    "Vraag een gratis one-pager aan bij Allesis. Online binnen 24 uur**. De bouw is gratis, u betaalt alleen hosting: €20 per maand excl. btw. Capaciteitsvoorbehoud van toepassing.*",
  alternates: pageAlternates("/gratis-website"),
  openGraph: {
    images: ["/opengraph-image"],
    title: "Gratis website aanvragen | Allesis",
    description: "Gratis one-pager voor uw bedrijf. U betaalt alleen de hosting: €20 per maand excl. btw.",
    url: `${SITE_URL}/gratis-website`,
    locale: "nl_NL",
    type: "website",
  },
};

export default function GratisWebsitePage() {
  return (
    <Suspense fallback={<FormulierTekst titel="Gratis one-pager aanvragen" tekst="Vraag een gratis one-pager aan bij Allesis. U betaalt alleen de hosting." punten={["De bouw is gratis, hosting kost €20 per maand excl. btw", "Minimaal 1 jaar hosting, daarna jaarlijks opzegbaar", "Op basis van acceptatie en beschikbare capaciteit"]} />}>
      <GratisWebsiteForm />
    </Suspense>
  );
}
