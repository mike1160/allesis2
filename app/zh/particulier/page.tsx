import type { Metadata } from "next";
import { TaalOverzicht } from "@/components/particulier/TaalPagina";
import { UI } from "@/lib/particulier-talen";
import { SITE_URL } from "@/lib/seo-config";

export const metadata: Metadata = {
  title: "专属网站免费制作，每月 €5.99",
  description: UI.zh.sub,
  alternates: { canonical: `${SITE_URL}/zh/particulier` },
  openGraph: { images: ["/opengraph-image"], locale: "zh_CN", url: `${SITE_URL}/zh/particulier` },
};

export default function Page() {
  return <TaalOverzicht taal="zh" />;
}
