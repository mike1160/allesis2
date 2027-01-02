import type { Metadata } from "next";
import type { Taal } from "./model";

/** Alles staat onder één map, zodat het later in zijn geheel naar stukvuil.nl kan. */
export const PADEN = {
  home: { nl: "/stukvuil", en: "/stukvuil/en" },
  spullen: { nl: "/stukvuil/spullen", en: "/stukvuil/en/stuff" },
  kliko: { nl: "/stukvuil/kliko", en: "/stukvuil/en/bin" },
  wc: { nl: "/stukvuil/grote-boodschap", en: "/stukvuil/en/number-two" },
  zonde: { nl: "/stukvuil/zonde", en: "/stukvuil/en/what-a-waste" },
  bronnen: { nl: "/stukvuil/bronnen", en: "/stukvuil/en/sources" },
} as const;
export type PadNaam = keyof typeof PADEN;
export const productPad = (slug: string, t: Taal) => `${PADEN.spullen[t]}/${slug}`;

/**
 * Productpagina's staan voorlopig op noindex: duizend korte pagina's erbij kan de rest van allesis.nl in Google schaden.
 * Zet op true zodra Stuk Vuil op een eigen domein staat.
 */
export const PRODUCTEN_IN_GOOGLE = false;

export function meta(t: Taal, paden: Record<Taal, string>, titel: string, omschrijving: string, index = true): Metadata {
  return {
    title: { absolute: titel },
    description: omschrijving,
    keywords: null,
    alternates: { canonical: paden[t], languages: { nl: paden.nl, en: paden.en, "x-default": paden.nl } },
    robots: index ? { index: true, follow: true } : { index: false, follow: true },
    openGraph: { type: "website", url: paden[t], title: titel, description: omschrijving, siteName: "Stuk Vuil", locale: t === "nl" ? "nl_NL" : "en_GB", images: [{ url: "/stukvuil/opengraph-image", width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image", title: titel, description: omschrijving, images: ["/stukvuil/opengraph-image"] },
  };
}
