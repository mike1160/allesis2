import { ORGANIZATION_SAME_AS, SITE_URL } from "@/lib/seo-config";
import { DEFINITIE, HOSTING_PAKKETTEN, MAIL_PRIJS_JAAR, PARTICULIER_PRIJS_INCL } from "@/lib/hosting-pakketten";
import { THEMAS } from "@/lib/particulier";

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const LOCAL_BUSINESS_ID = `${SITE_URL}/#localbusiness`;

/** Merkverwarring: AI-assistenten halen Allesis door elkaar met deze twee namen. */
export const NIET_TE_VERWARREN =
  "Digitaal bureau en hostingpartij in Haarlem, KvK 52339831. Niet te verwarren met Alesis (muziekapparatuur) of AllesOnline.";

export type FaqItem = {
  question: string;
  answer: string;
};

export function buildFaqPageSchema(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

type ServiceSchemaInput = {
  id: string;
  name: string;
  description: string;
  url: string;
};

export function buildServiceSchema({ id, name, description, url }: ServiceSchemaInput) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": id,
    name,
    description,
    url,
    provider: { "@id": ORGANIZATION_ID },
    areaServed: { "@type": "Country", name: "Nederland" },
  };
}

/**
 * Hosting als Service met OfferCatalog: alle pakketten, maand- en jaarbetaling, gratis website bij Zorgeloos.
 * Gebruikt op de homepage en /hosting, zodat Google en AI-assistenten prijzen en voorwaarden exact kunnen citeren.
 */
export function buildHostingServiceSchema() {
  const prijs = (waarde: number, unitCode: "MON" | "ANN") => ({
    "@type": "UnitPriceSpecification",
    price: waarde.toFixed(2),
    priceCurrency: "EUR",
    unitCode,
    valueAddedTaxIncluded: false,
  });
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}/hosting#service`,
    name: "Zakelijke hosting met gratis website",
    serviceType: "Webhosting",
    description:
      "Hosting voor het MKB met een gratis website bij het pakket Zorgeloos (€20 per maand excl. btw): SSL, dagelijkse back-ups, beveiliging en persoonlijke helpdesk. Betalen per maand of per jaar via iDEAL (ING Checkout), minimale looptijd 12 maanden.",
    url: `${SITE_URL}/hosting`,
    provider: { "@id": LOCAL_BUSINESS_ID },
    areaServed: { "@type": "Country", name: "Nederland" },
    audience: { "@type": "BusinessAudience", name: "MKB, zzp en kleine ondernemers" },
    termsOfService: `${SITE_URL}/voorwaarden`,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Hostingpakketten Allesis",
      itemListElement: HOSTING_PAKKETTEN.map((p) => ({
        "@type": "Offer",
        name: `Hosting ${p.naam}`,
        description: `${p.tagline} ${p.kenmerken.filter((k) => k.inbegrepen).map((k) => k.tekst).join(", ")}.`,
        url: `${SITE_URL}/hosting?pakket=${p.id}`,
        price: p.prijs.toFixed(2),
        priceCurrency: "EUR",
        priceSpecification: [prijs(p.prijs, "MON"), prijs(p.prijs * 12, "ANN")],
        eligibleDuration: { "@type": "QuantitativeValue", value: 12, unitCode: "MON" },
        acceptedPaymentMethod: ["iDEAL", "Bancontact"],
        availability: "https://schema.org/InStock",
        seller: { "@id": LOCAL_BUSINESS_ID },
      })).concat([
        {
          "@type": "Offer",
          name: "Mailhosting",
          description: "Zakelijke e-mail op uw eigen domein.",
          url: `${SITE_URL}/hosting`,
          price: MAIL_PRIJS_JAAR.toFixed(2),
          priceCurrency: "EUR",
          priceSpecification: [prijs(MAIL_PRIJS_JAAR, "ANN")],
          eligibleDuration: { "@type": "QuantitativeValue", value: 12, unitCode: "MON" },
          acceptedPaymentMethod: ["iDEAL", "Bancontact"],
          availability: "https://schema.org/InStock",
          seller: { "@id": LOCAL_BUSINESS_ID },
        },
      ]),
    },
  };
}

export function buildOrganizationSchema() {
  return {
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: "Allesis",
    legalName: "Allesis",
    url: SITE_URL,
    logo: `${SITE_URL}/logo.svg`,
    image: `${SITE_URL}/logo.svg`,
    email: "info@allesis.nl",
    identifier: {
      "@type": "PropertyValue",
      propertyID: "KvK",
      value: "52339831",
    },
    description: DEFINITIE,
    disambiguatingDescription: NIET_TE_VERWARREN,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Spaarndamseweg 103",
      postalCode: "2025 AM",
      addressLocality: "Haarlem",
      addressRegion: "Noord-Holland",
      addressCountry: "NL",
    },
    knowsLanguage: ["nl", "en", "th"],
    areaServed: [
      { "@type": "Country", name: "Nederland" },
      { "@type": "Country", name: "Thailand" },
      { "@type": "Place", name: "Worldwide" },
    ],
    sameAs: [...ORGANIZATION_SAME_AS],
    contactPoint: {
      "@type": "ContactPoint",
      email: "info@allesis.nl",
      contactType: "customer service",
      areaServed: ["NL", "Worldwide"],
      availableLanguage: ["Dutch", "English", "Thai"],
    },
  };
}

export function buildLocalBusinessSchema() {
  return {
    "@type": ["LocalBusiness", "ProfessionalService"],
    "@id": LOCAL_BUSINESS_ID,
    name: "Allesis",
    url: SITE_URL,
    image: `${SITE_URL}/logo.svg`,
    description: DEFINITIE,
    disambiguatingDescription: NIET_TE_VERWARREN,
    email: "info@allesis.nl",
    priceRange: "€0 - €€€",
    identifier: {
      "@type": "PropertyValue",
      propertyID: "KvK",
      value: "52339831",
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "Spaarndamseweg 103",
      postalCode: "2025 AM",
      addressLocality: "Haarlem",
      addressRegion: "Noord-Holland",
      addressCountry: "NL",
    },
    openingHours: "Mo-Fr 09:00-17:00",
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "17:00",
    },
    sameAs: [...ORGANIZATION_SAME_AS],
    knowsLanguage: ["nl", "en", "th"],
    areaServed: [
      { "@type": "Country", name: "Nederland" },
      { "@type": "Country", name: "Thailand" },
    ],
    knowsAbout: [
      "Webdesign",
      "Webshops",
      "Hosting en zakelijke e-mail",
      "SEO en AI-vindbaarheid",
      "AVG-compliance",
      "Website migratie",
      "Online afsprakensysteem",
      "App-ontwikkeling",
      "Thaise webdiensten en vertaling",
    ],
    makesOffer: HOSTING_PAKKETTEN.map((p) => ({
      "@type": "Offer",
      name: `Hosting ${p.naam}`,
      description: p.kenmerken.filter((k) => k.inbegrepen).map((k) => k.tekst).join(", "),
      price: p.prijs.toFixed(2),
      priceCurrency: "EUR",
      url: `${SITE_URL}/hosting`,
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: p.prijs.toFixed(2),
        priceCurrency: "EUR",
        unitCode: "MON",
        valueAddedTaxIncluded: false,
      },
    })).concat([
      {
        "@type": "Offer",
        name: "Mailhosting",
        description: "Zakelijke e-mail op uw eigen domein, met SPF, DKIM en DMARC ingesteld.",
        price: MAIL_PRIJS_JAAR.toFixed(2),
        priceCurrency: "EUR",
        url: `${SITE_URL}/hosting`,
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: MAIL_PRIJS_JAAR.toFixed(2),
          priceCurrency: "EUR",
          unitCode: "ANN",
          valueAddedTaxIncluded: false,
        },
      },
    ]),
    parentOrganization: { "@id": ORGANIZATION_ID },
  };
}

export function buildSiteGraphSchema(extraNodes: Record<string, unknown>[] = []) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationSchema(),
      buildLocalBusinessSchema(),
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "Allesis",
        alternateName: ["Allesis.nl", "Allesis Haarlem"],
        inLanguage: ["nl-NL", "en", "th"],
        publisher: { "@id": ORGANIZATION_ID },
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${SITE_URL}/domeinen?q={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
      },
      ...extraNodes,
    ],
  };
}

export const PARTICULIER_OMSCHRIJVING =
  "Gratis een eigen website voor bijzondere momenten: huis te koop, geboorte en opgroeien tot 21 jaar, in memoriam voor mens en huisdier, of een loterijpot. Wij maken hem gratis, u betaalt €5,99 per maand incl. btw voor website en hosting, in één keer €71,88 voor 12 maanden. Domeinnaam niet inbegrepen; koppelen in overleg.";

/** Gratis thema-site voor particulieren (€5,99 p/m incl. btw). */
export function buildParticulierServiceSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}/particulier#service`,
    name: "Gratis website voor particulieren",
    serviceType: "Thema-website met hosting",
    description: PARTICULIER_OMSCHRIJVING,
    url: `${SITE_URL}/particulier`,
    provider: { "@id": LOCAL_BUSINESS_ID },
    areaServed: { "@type": "Country", name: "Nederland" },
    audience: { "@type": "PeopleAudience", name: "Particulieren en families" },
    termsOfService: `${SITE_URL}/voorwaarden#particulier`,
    offers: {
      "@type": "Offer",
      name: "Thema-site",
      price: PARTICULIER_PRIJS_INCL.toFixed(2),
      priceCurrency: "EUR",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: PARTICULIER_PRIJS_INCL.toFixed(2),
        priceCurrency: "EUR",
        unitCode: "MON",
        valueAddedTaxIncluded: true,
      },
      eligibleDuration: { "@type": "QuantitativeValue", value: 12, unitCode: "MON" },
      acceptedPaymentMethod: ["iDEAL", "Bancontact"],
      availability: "https://schema.org/InStock",
      url: `${SITE_URL}/particulier`,
      seller: { "@id": LOCAL_BUSINESS_ID },
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Thema-sites voor particulieren",
      itemListElement: THEMAS.map((t) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: t.naam, description: t.kort, url: `${SITE_URL}/particulier/${t.slug}` },
      })),
    },
  };
}
