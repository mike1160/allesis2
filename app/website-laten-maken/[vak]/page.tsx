import type { Metadata } from "next";
import { notFound } from "next/navigation";
import VakPaginaLayout from "@/components/branche/VakPaginaLayout";
import JsonLd from "@/components/seo/JsonLd";
import { buildFaqPageSchema, LOCAL_BUSINESS_ID } from "@/lib/json-ld";
import { SITE_URL } from "@/lib/seo-config";
import { algemeneFaq, VAK_SLUGS, vindVak } from "@/lib/vak-paginas";

type Props = { params: Promise<{ vak: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => VAK_SLUGS.map((vak) => ({ vak }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const v = vindVak((await params).vak);
  if (!v) return {};
  const url = `${SITE_URL}/website-laten-maken/${v.slug}`;
  return {
    title: v.title,
    description: v.description,
    alternates: { canonical: url },
    openGraph: { images: ["/opengraph-image"], title: v.title, description: v.description, url, locale: "nl_NL", type: "website" },
  };
}

export default async function Page({ params }: Props) {
  const v = vindVak((await params).vak);
  if (!v) notFound();
  const url = `${SITE_URL}/website-laten-maken/${v.slug}`;
  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: v.title,
    serviceType: "Webdesign",
    description: v.kortAntwoord,
    url,
    provider: { "@id": LOCAL_BUSINESS_ID },
    areaServed: { "@type": "Country", name: "Nederland" },
    audience: { "@type": "BusinessAudience", name: v.label },
    offers: {
      "@type": "Offer",
      url: `${SITE_URL}/hosting?pakket=zorgeloos`,
      description: "Website zonder bouwkosten (tot 80 uur) bij hosting Zorgeloos, minimale looptijd 12 maanden.",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: "20.00",
        priceCurrency: "EUR",
        unitCode: "MON",
        valueAddedTaxIncluded: false,
      },
    },
  };
  return (
    <>
      <JsonLd data={[service, buildFaqPageSchema([...v.faq, ...algemeneFaq(v)])]} />
      <VakPaginaLayout v={v} />
    </>
  );
}
