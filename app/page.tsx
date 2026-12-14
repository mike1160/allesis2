import type { Metadata } from "next";
import HostingHome from "@/components/home/HostingHome";
import JsonLd from "@/components/seo/JsonLd";
import { HOME_FAQ } from "@/lib/faq-data";
import { buildFaqPageSchema, buildHostingServiceSchema } from "@/lib/json-ld";
import { pageAlternates, SITE_URL } from "@/lib/seo-config";

export const metadata: Metadata = {
  title: "Allesis — Hosting met gratis website | Haarlem",
  description:
    "Betrouwbare hosting voor het MKB met een gratis website erbij. €20 p/m ex btw, SSL, dagelijkse back-ups en persoonlijke helpdesk. Veilig betalen met iDEAL via ING. Allesis, Haarlem.",
  alternates: pageAlternates("/"),
  openGraph: {
    title: "Allesis — Hosting met gratis website",
    description:
      "Hosting voor het MKB met een gratis website erbij: snel, veilig en persoonlijk geregeld vanuit Haarlem.",
    url: SITE_URL,
    locale: "nl_NL",
    type: "website",
  },
};

export default function Home() {
  return (
    <>
      <JsonLd data={[buildHostingServiceSchema(), buildFaqPageSchema(HOME_FAQ)]} />
      <HostingHome />
    </>
  );
}
