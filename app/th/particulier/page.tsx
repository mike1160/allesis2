import type { Metadata } from "next";
import { TaalOverzicht } from "@/components/particulier/TaalPagina";
import { UI } from "@/lib/particulier-talen";
import { SITE_URL } from "@/lib/seo-config";

export const metadata: Metadata = {
  title: "เว็บไซต์ของคุณเอง ทำให้ฟรี €5,99/เดือน",
  description: UI.th.sub,
  alternates: { canonical: `${SITE_URL}/th/particulier` },
  openGraph: { images: ["/opengraph-image"], locale: "th_TH", url: `${SITE_URL}/th/particulier` },
};

export default function Page() {
  return <TaalOverzicht taal="th" />;
}
