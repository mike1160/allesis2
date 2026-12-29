import type { Metadata } from "next";
import { TaalOverzicht } from "@/components/particulier/TaalPagina";
import { UI } from "@/lib/particulier-talen";
import { SITE_URL } from "@/lib/seo-config";

export const metadata: Metadata = {
  title: "Your own website, made for free, €5.99/month",
  description: UI.en.sub,
  alternates: { canonical: `${SITE_URL}/en/particulier` },
  openGraph: { images: ["/opengraph-image"], locale: "en_GB", url: `${SITE_URL}/en/particulier` },
};

export default function Page() {
  return <TaalOverzicht taal="en" />;
}
