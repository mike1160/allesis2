import type { Metadata } from "next";
import { Suspense } from "react";
import FormulierTekst from "@/components/seo/FormulierTekst";
import AiVindbaarheidCheckClient from "@/components/AiVindbaarheidCheckClient";
import { pageAlternates, SITE_URL } from "@/lib/seo-config";

export const metadata: Metadata = {
  title: "Gratis AI-vindbaarheidscheck — ChatGPT, Claude & Perplexity",
  description:
    "Controleer gratis of AI-crawlers uw site mogen lezen: robots.txt, llms.txt en schema markup. Direct rapport — geen registratie.",
  alternates: pageAlternates("/ai-vindbaarheid-check"),
  openGraph: {
    images: ["/opengraph-image"],
    title: "Gratis AI-vindbaarheidscheck | Allesis",
    description: "Zichtbaar in ChatGPT, Perplexity en Google AI? Test uw domein direct.",
    url: `${SITE_URL}/ai-vindbaarheid-check`,
    locale: "nl_NL",
    type: "website",
  },
};

export default function AiVindbaarheidCheckPage() {
  return (
    <Suspense fallback={<FormulierTekst titel="Gratis AI-vindbaarheidscheck" tekst="Controleer of ChatGPT, Claude, Perplexity en Google AI uw website mogen en kunnen lezen. U krijgt direct een rapport, zonder registratie." punten={["robots.txt: mogen AI-crawlers uw site lezen?", "llms.txt", "Schema markup (gestructureerde data)"]} />}>
      <AiVindbaarheidCheckClient />
    </Suspense>
  );
}
