import type { Metadata } from "next";
import HostingHome from "@/components/home/HostingHome";
import JsonLd from "@/components/seo/JsonLd";
import { HOME_FAQ } from "@/lib/faq-data";
import { buildFaqPageSchema, buildHostingServiceSchema, buildParticulierServiceSchema } from "@/lib/json-ld";
import { SITE_URL } from "@/lib/seo-config";
import { homeAlternates } from "@/lib/talen";

export const metadata: Metadata = {
  title: { absolute: "Hosting met gratis website voor bedrijven en particulieren | Allesis Haarlem" },
  description:
    "Hosting met een gratis website erbij. Bedrijven: elke website gratis bij hosting vanaf €20 p/m ex btw. Particulieren: gratis thema-site (geboorte, in memoriam, huis te koop) voor €5,99 p/m incl. btw. iDEAL via ING, Haarlem.",
  keywords: [
    "hosting met gratis website",
    "gratis website laten maken",
    "website hosting MKB",
    "gratis website particulier",
    "geboortesite",
    "in memoriam website",
    "huis te koop website",
    "webhosting Haarlem",
  ],
  alternates: homeAlternates(""),
  openGraph: {
    images: ["/opengraph-image"],
    title: "Hosting met gratis website, voor bedrijven en particulieren",
    description:
      "Wij bouwen uw website gratis, zakelijk bij hosting vanaf €20 p/m ex btw, particulier €5,99 p/m incl. btw met hosting, €71,88 per jaar vooruit. Vanuit Haarlem.",
    url: SITE_URL,
    locale: "nl_NL",
    type: "website",
  },
};

/** Elk uur opnieuw, voor de vraag van de dag. */
export const revalidate = 3600;

export default function Home() {
  return (
    <>
      <JsonLd data={[buildHostingServiceSchema(), buildParticulierServiceSchema(), buildFaqPageSchema(HOME_FAQ)]} />
      <HostingHome />
    </>
  );
}
