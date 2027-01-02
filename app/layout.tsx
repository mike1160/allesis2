import type { Metadata } from "next";
import { Lato, Sora } from "next/font/google";
import "./globals.css";
import BezoekMeting from "@/components/BezoekMeting";
import CookieConsent from "@/components/CookieConsent";
import GoogleMeting from "@/components/GoogleMeting";
import MainNav from "@/components/MainNav";
import SeizoensPopup from "@/components/SeizoensPopup";
import ActiePopup from "@/components/particulier/ActiePopup";
import Footer from "@/components/Footer";
import AllesisSchil from "@/components/stukvuil/AllesisSchil";
import BreadcrumbAuto from "@/components/seo/BreadcrumbAuto";
import PaginaInfo from "@/components/seo/PaginaInfo";
import { buildSiteGraphSchema } from "@/lib/json-ld";
import { SITE_URL } from "@/lib/seo-config";

const sora = Sora({ subsets: ["latin"], weight: ["400", "600", "700", "800"], variable: "--ff-sora", display: "swap" });
const lato = Lato({ subsets: ["latin"], weight: ["300", "400", "700"], variable: "--ff-lato", display: "swap" });

const defaultTitle = "Allesis — Webdesign Haarlem | Hosting, SEO & AVG";
const defaultDescription =
  "Allesis bouwt snelle websites voor het MKB — hosting, SEO en AVG inbegrepen. Elke website gratis gemaakt bij hosting. Persoonlijk bureau uit Haarlem.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: defaultTitle,
    template: "%s | Allesis",
  },
  description: defaultDescription,
  keywords: [
    "webdesign Haarlem",
    "website laten maken",
    "AVG compliant",
    "SEO bureau Haarlem",
    "gratis website",
    "Next.js webbureau",
    "wordpress migratie next.js",
    "wix alternatief",
    "shopify alternatief goedkoper",
    "website migreren haarlem",
    "trage wordpress site sneller",
    "wordpress naar next.js",
    "wix naar eigen website",
    "stop met shopify betalen",
  ],
  authors: [{ name: "Allesis", url: SITE_URL }],
  creator: "Allesis",
  publisher: "Allesis",
  category: "technology",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  // TODO: zodra de Search Console-code bekend is: verification: { google: "<code>" }
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    locale: "nl_NL",
    url: SITE_URL,
    siteName: "Allesis",
    title: "Allesis — Webdesign Haarlem",
    description: "Snelle websites voor het MKB — hosting, SEO en AVG inbegrepen.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Allesis — Webdesign Haarlem",
    description: "Snelle websites voor het MKB — hosting, SEO en AVG inbegrepen.",
  },
  manifest: "/manifest.json",
  icons: {
    icon: "/logo.svg",
    apple: "/logo.svg",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = buildSiteGraphSchema([
    {
      "@type": "Service",
      "@id": `${SITE_URL}/#service-webdesign`,
      name: "Webdesign & nieuwe website",
      description: "Professioneel webdesign voor MKB, inclusief SEO en AVG-compliance.",
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: { "@id": `${SITE_URL}/#localbusiness` },
      url: `${SITE_URL}/webdesign`,
    },
    {
      "@type": "Service",
      "@id": `${SITE_URL}/#service-hosting`,
      name: "Webhosting",
      description: "Websitehosting met SSL-certificaat, met een gratis website bij de pakketten Zorgeloos en Pro.",
      provider: { "@id": `${SITE_URL}/#organization` },
      url: `${SITE_URL}/hosting`,
    },
    {
      "@type": "Service",
      "@id": `${SITE_URL}/#service-seo`,
      name: "SEO & vindbaarheid",
      description: "Lokale en nationale zoekmachineoptimalisatie.",
      provider: { "@id": `${SITE_URL}/#organization` },
      url: `${SITE_URL}/seo`,
    },
    {
      "@type": "Service",
      "@id": `${SITE_URL}/#service-avg`,
      name: "AVG-compliance & privacy",
      description: "AVG-check, privacybeleid, cookiebanner en compliance trajecten.",
      provider: { "@id": `${SITE_URL}/#organization` },
      url: `${SITE_URL}/avg`,
    },
    {
      "@type": "Service",
      "@id": `${SITE_URL}/#service-thai-web`,
      name: "Thaise webdiensten",
      description: "Websites in Thai, Nederlands en Engels voor Thaise ondernemers wereldwijd.",
      provider: { "@id": `${SITE_URL}/#organization` },
      url: `${SITE_URL}/thai`,
    },
    {
      "@type": "Service",
      "@id": `${SITE_URL}/#service-phuket-web`,
      name: "Web design for Phuket businesses",
      alternateName: "รับทำเว็บไซต์ภูเก็ต",
      description:
        "European-quality Next.js websites for Phuket and surrounding areas — Thai, English and more. Garages, restaurants, spas, clinics, schools, real estate.",
      provider: { "@id": `${SITE_URL}/#organization` },
      url: `${SITE_URL}/th`,
      areaServed: [
        { "@type": "City", name: "Phuket" },
        { "@type": "Country", name: "Thailand" },
      ],
      availableChannel: { "@type": "ServiceChannel", availableLanguage: ["Thai", "English", "Dutch", "Russian", "German"] },
    },
    {
      "@type": "Service",
      "@id": `${SITE_URL}/#service-wordpress-migratie`,
      name: "WordPress naar Next.js migratie",
      description:
        "Allesis migreert WordPress websites naar Next.js. Behoud van SEO, content en domeinnaam. Laadtijd van 5 seconden naar onder 3 seconden.",
      provider: { "@id": `${SITE_URL}/#organization` },
      url: `${SITE_URL}/wordpress-naar-nextjs`,
    },
    {
      "@type": "Offer",
      "@id": `${SITE_URL}/#offer-wordpress-migratie`,
      name: "WordPress naar Next.js migratie",
      description: "Migratie van WordPress naar Next.js met behoud van SEO, content en domeinnaam.",
      price: "299",
      priceCurrency: "EUR",
      priceValidUntil: "2027-12-31",
      availability: "https://schema.org/InStock",
      url: `${SITE_URL}/wordpress-naar-nextjs`,
      seller: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "Offer",
      "@id": `${SITE_URL}/#offer-avg-fix`,
      name: "AVG-compliance fix",
      description: "Basis AVG-compliance pakket voor uw website.",
      price: "69.99",
      priceCurrency: "EUR",
      priceValidUntil: "2027-12-31",
      availability: "https://schema.org/InStock",
      url: `${SITE_URL}/avg`,
      seller: { "@id": `${SITE_URL}/#organization` },
    },
  ]);

  return (
    <html lang="nl" className={`${sora.variable} ${lato.variable}`}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className="font-lato text-lg antialiased">
        <BreadcrumbAuto />
        <AllesisSchil>
          <MainNav />
        </AllesisSchil>
        <main>{children}</main>
        <AllesisSchil>
          <PaginaInfo />
          <Footer />
          <SeizoensPopup />
          <ActiePopup />
        </AllesisSchil>
        <BezoekMeting />
        <CookieConsent />
        <GoogleMeting />
      </body>
    </html>
  );
}
