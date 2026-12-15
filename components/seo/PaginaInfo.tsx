"use client";

import { usePathname } from "next/navigation";
import { datumsVan } from "@/lib/pagina-datums";
import { SITE_URL } from "@/lib/seo-config";

/*
 * Zichtbare auteur + publicatie- en wijzigingsdatum onder elke inhoudspagina, met dezelfde gegevens als WebPage-JSON-LD.
 * Staat in de server-HTML (geen JavaScript nodig). Formulieren en juridische pagina's krijgen geen regel.
 */
const GEEN_REGEL =
  /^\/(contact|opzeggen|login|registreren|migratie-aanvragen|voorwaarden|privacy|disclaimer|avg-check|pagespeed-check|ai-vindbaarheid-check|beveiligingscheck|gratis-website)$|\/aanvragen$|^\/delen(\/(?!wat-gebeurt).*)?$/;

const TEKST: Record<string, { door: string; pub: string; mod: string; locale: string }> = {
  nl: { door: "Geschreven door", pub: "Gepubliceerd op", mod: "Laatst gewijzigd op", locale: "nl-NL" },
  en: { door: "Written by", pub: "Published on", mod: "Last updated on", locale: "en-GB" },
  de: { door: "Verfasst von", pub: "Veröffentlicht am", mod: "Zuletzt geändert am", locale: "de-DE" },
  fr: { door: "Rédigé par", pub: "Publié le", mod: "Dernière modification le", locale: "fr-FR" },
  sv: { door: "Skriven av", pub: "Publicerad", mod: "Senast ändrad", locale: "sv-SE" },
  da: { door: "Skrevet af", pub: "Udgivet", mod: "Senest ændret", locale: "da-DK" },
  no: { door: "Skrevet av", pub: "Publisert", mod: "Sist endret", locale: "nb-NO" },
  th: { door: "เขียนโดย", pub: "เผยแพร่เมื่อ", mod: "แก้ไขล่าสุดเมื่อ", locale: "th-TH-u-ca-gregory" },
};

export default function PaginaInfo() {
  const ruw = usePathname() || "/";
  let pad = ruw;
  try {
    pad = decodeURIComponent(ruw);
  } catch {}
  const d = datumsVan(pad);
  if (!d || GEEN_REGEL.test(pad)) return null;

  const eerste = pad.split("/")[1];
  const taal = eerste !== "nl" && TEKST[eerste] ? eerste : "nl";
  const t = TEKST[taal];
  const datum = (iso: string) =>
    new Date(`${iso}T00:00:00Z`).toLocaleDateString(t.locale, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

  const url = `${SITE_URL}${pad === "/" ? "" : encodeURI(pad)}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    inLanguage: taal,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    author: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: "Allesis", url: SITE_URL },
    publisher: { "@id": `${SITE_URL}/#organization` },
    datePublished: d.gepubliceerd,
    dateModified: d.gewijzigd,
  };

  return (
    <div className="border-t border-slate-200 bg-white px-6 py-5 md:px-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <p className="font-lato mx-auto max-w-6xl text-sm text-slate-500" lang={taal}>
        {t.door} <span className="font-bold text-slate-700">Allesis</span>, Haarlem · {t.pub}{" "}
        <time dateTime={d.gepubliceerd}>{datum(d.gepubliceerd)}</time> · {t.mod}{" "}
        <time dateTime={d.gewijzigd}>{datum(d.gewijzigd)}</time>
      </p>
    </div>
  );
}
