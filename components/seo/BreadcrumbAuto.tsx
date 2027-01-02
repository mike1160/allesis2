"use client";

import { usePathname } from "next/navigation";
import { useMemo } from "react";
import { SITE_URL } from "@/lib/seo-config";

const LABELS: Record<string, string> = {
  webdesign: "Webdesign",
  hosting: "Hosting",
  seo: "SEO",
  avg: "AVG-compliance",
  "avg-check": "AVG-check",
  "pagespeed-check": "PageSpeed-check",
  "ai-vindbaarheid-check": "AI-vindbaarheidscheck",
  "avg-regelgeving": "AVG-regelgeving",
  "avg-boetes": "AVG-boetes",
  contact: "Contact",
  domeinen: "Domeinen",
  vertaling: "Vertaling",
  thai: "Thaise webdiensten",
  "wordpress-naar-nextjs": "WordPress migratie",
  "migratie-aanvragen": "Migratie aanvragen",
  disclaimer: "Disclaimer",
  dienstverlening: "Dienstverlening",
  "recent-websites": "Recent websites",
  login: "Inloggen",
  registreren: "Registreren",
  vragen: "Vragen en antwoorden",
  "gratis-website-bij-hosting": "Gratis website bij hosting",
  "verhuizen-naar-thailand": "Verhuizen naar Thailand",
  "website-laten-maken": "Website laten maken",
  delen: "Delen",
  stukvuil: "Stuk Vuil",
  "wat-gebeurt-er-met-mijn-tekst": "Wat gebeurt er met mijn tekst?",
  th: "Phuket & Thailand",
  zzp: "ZZP",
  it: "IT",
  en: "English",
  de: "Deutsch",
  fr: "Français",
};

/** Tussenmappen zonder eigen pagina: niet als kruimel tonen, want die link geeft een 404. */
const GEEN_PAGINA = new Set(["/tools", "/th/features", "/sv", "/da", "/no"]);

function naam(seg: string) {
  let s = seg;
  try {
    s = decodeURIComponent(seg);
  } catch {}
  s = LABELS[s] ?? s.replace(/-/g, " ");
  return s.charAt(0).toUpperCase() + s.slice(1);
}

export default function BreadcrumbAuto() {
  const pathname = usePathname() || "/";

  const jsonLd = useMemo(() => {
    // De technologiepagina's en de bijdragen, vragen en thema's van Delen hebben een eigen kruimelpad.
    if (pathname === "/" || pathname.startsWith("/technologie/") || /^\/delen\/(ervaring|vraag|thema)\//.test(pathname)) return null;

    const segments = pathname.split("/").filter(Boolean);
    const items: { name: string; path: string }[] = [{ name: "Home", path: "/" }];
    let acc = "";
    for (const seg of segments) {
      acc += `/${seg}`;
      if (!GEEN_PAGINA.has(acc)) items.push({ name: naam(seg), path: acc });
    }

    return {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: items.map((item, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: item.name,
        item: `${SITE_URL}${item.path === "/" ? "" : item.path}`,
      })),
    };
  }, [pathname]);

  if (!jsonLd) return null;

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />;
}
