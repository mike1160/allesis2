import type { Metadata } from "next";
import { Suspense } from "react";
import FormulierTekst from "@/components/seo/FormulierTekst";
import GratisWebsiteForm from "@/components/GratisWebsiteForm";
import { pageAlternates, SITE_URL } from "@/lib/seo-config";

export const metadata: Metadata = {
  title: "Gratis website aanvragen — one-pager voor een goed doel",
  description:
    "Vraag een gratis one-pager aan bij Allesis. Online binnen 24 uur**. Uw site steunt Saved Souls Foundation. Capaciteitsvoorbehoud van toepassing.*",
  alternates: pageAlternates("/gratis-website"),
  openGraph: {
    images: ["/opengraph-image"],
    title: "Gratis website aanvragen | Allesis",
    description: "Gratis one-pager in ruil voor steun aan Saved Souls Foundation. Eerlijk en transparant.",
    url: `${SITE_URL}/gratis-website`,
    locale: "nl_NL",
    type: "website",
  },
};

export default function GratisWebsitePage() {
  return (
    <Suspense fallback={<FormulierTekst titel="Gratis one-pager aanvragen" tekst="Vraag een gratis one-pager aan bij Allesis. Op uw site komt een donatielink naar Saved Souls Foundation." punten={["De bouw is gratis, hosting kost €20 per maand excl. btw", "Minimaal 1 jaar hosting, daarna jaarlijks opzegbaar", "Op basis van acceptatie en beschikbare capaciteit"]} />}>
      <GratisWebsiteForm />
    </Suspense>
  );
}
