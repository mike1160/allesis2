import { PADEN as STUKVUIL } from "@/lib/stukvuil/paden";
import { delenAan } from "@/lib/delen/aan";
import { THEMAS as DELEN_THEMAS } from "@/lib/delen/themas";
import { BESTEL_PAD } from "@/lib/thailand-pakket/pakket";
import { PAD, THAILAND_PAGINAS } from "@/lib/thailand-huisdier";
import { VAK_SLUGS } from "@/lib/vak-paginas";
import { DIEREN, THEMAS } from "@/lib/particulier";
import { ARTIKELEN } from "@/lib/kennis/artikelen";
import { MKB_ARTIKELEN } from "@/lib/kennis/mkb-artikelen";
import { regelPad, regelTalen, VOLGORDE } from "@/lib/regel-paden";
import { VERTAALDE_TALEN } from "@/lib/toneel-teksten";
import { VRAGEN } from "@/lib/kennis/vragen";
import { datumsVan } from "@/lib/pagina-datums";
import type { MetadataRoute } from "next";
import { EXTRA_BRANCH_SLUGS } from "@/lib/extra-branches";
import { SECTOR_SLUGS } from "@/lib/sector-branches";
import { TECH_SLUGS } from "@/lib/technologie";
import { FEATURE_SLUGS } from "@/lib/th-features";

/** lastmod komt per pagina uit de git-historie (lib/pagina-datums.json, gemaakt met scripts/pagina-datums.mjs). */
export default function sitemap(): MetadataRoute.Sitemap {
  return paginas().map((p) => {
    const datum = datumsVan(decodeURI(new URL(p.url).pathname));
    return datum ? { ...p, lastModified: datum.gewijzigd } : p;
  });
}

function paginas(): MetadataRoute.Sitemap {
  const baseUrl = "https://allesis.nl";

  const coreBranches = [
    "horeca",
    "beauty",
    "bouw",
    "zorg",
    "zzp",
    "non-profit",
    "webshop",
    "tandarts",
    "vastgoed",
    "sport",
    "advocaat",
    "thai",
  ];

  const branches = [...new Set([...SECTOR_SLUGS, ...coreBranches, ...EXTRA_BRANCH_SLUGS])].filter(
    (slug) => slug !== "muziek",
  );

  const diensten = [
    "webdesign",
    "hosting",
    "seo",
    "avg",
    "avg-regelgeving",
    "avg-boetes",
    "datalek",
    "avg-check",
    "domeinen",
    "vertaling",
    "dienstverlening",
  ];

  const tools = [
    "recent-websites",
    "salon-website",
    "geboekt",
    "pagespeed-check",
    "ai-vindbaarheid-check",
    "tools/website-monitor",
  ];

  return [
    // Homepage
    { url: baseUrl, changeFrequency: "weekly", priority: 1 },

    // Startpagina in andere talen (Thai: /th, verderop)
    ...["en", "de", "fr"].map((t) => ({ url: `${baseUrl}/${t}`, changeFrequency: "monthly" as const, priority: 0.8 })),

    // Pakketten
    { url: `${baseUrl}/gratis-website-bij-hosting/aanvragen`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/gratis-website-bij-hosting`, changeFrequency: "monthly", priority: 0.95 },
    // Particulieren
    { url: `${baseUrl}/website-bouwer`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/zzp-tariefcheck`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/particulier`, changeFrequency: "monthly", priority: 0.85 },
    ...THEMAS.map((t) => ({ url: `${baseUrl}/particulier/${t.slug}`, changeFrequency: "monthly" as const, priority: 0.75 })),
    ...["th", "en", "zh"].flatMap((l) => ["", ...THEMAS.map((t) => `/${t.slug}`)].map((p) => ({ url: `${baseUrl}/${l}/particulier${p}`, changeFrequency: "monthly" as const, priority: 0.6 }))),
    ...DIEREN.map((d) => ({ url: `${baseUrl}/particulier/huisdier-in-memoriam/${d.slug}`, changeFrequency: "monthly" as const, priority: 0.6 })),
    // Regels voor 2027 per branche
    ...[undefined, ...VOLGORDE].flatMap((slug) => (["nl", ...VERTAALDE_TALEN] as const).map((t) => ({
      url: baseUrl + regelPad(t, slug), changeFrequency: "weekly" as const, priority: t === "nl" ? 0.9 : 0.75, alternates: { languages: regelTalen(slug) },
    }))),
    // Antwoordpagina's
    { url: `${baseUrl}/vragen`, changeFrequency: "monthly", priority: 0.8 },
    ...VRAGEN.map((v) => ({ url: `${baseUrl}/vragen/${v.slug}`, changeFrequency: "monthly" as const, priority: 0.85 })),
    // Artikelen voor ondernemers
    { url: `${baseUrl}/artikelen`, changeFrequency: "weekly", priority: 0.85 },
    ...MKB_ARTIKELEN.map((a) => ({ url: `${baseUrl}/artikelen/${a.slug}`, changeFrequency: "monthly" as const, priority: 0.75 })),
    // Cybersecurity en techniek
    { url: `${baseUrl}/cybersecurity`, changeFrequency: "monthly", priority: 0.85 },
    ...ARTIKELEN.map((a) => ({ url: `${baseUrl}/cybersecurity/${a.slug}`, changeFrequency: "monthly" as const, priority: 0.7 })),
    { url: `${baseUrl}/beveiligingscheck`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/techniek`, changeFrequency: "monthly", priority: 0.75 },
    { url: `${baseUrl}/contact`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/opzeggen`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${baseUrl}/overstappen`, changeFrequency: "monthly", priority: 0.7 },

    // Apps
    { url: `${baseUrl}/vaarapp`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/waiair`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/app-ontwerp`, changeFrequency: "monthly", priority: 0.8 },

    // Migratie
    { url: `${baseUrl}/migratie-aanvragen`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/wordpress-naar-nextjs`, changeFrequency: "monthly", priority: 0.85 },

    // Featured case study — Nene Royal
    {
      url: `${baseUrl}/muziek`,
     
      changeFrequency: "weekly",
      priority: 0.9,
      videos: [
        {
          title: "Nene Royal Live @ Naka Market Phuket",
          thumbnail_loc: "https://img.youtube.com/vi/9LDEYSnRl6M/maxresdefault.jpg",
          description:
            "Nene Royal live concert bij Naka Market Phuket Thailand — 18 juli 2026",
          player_loc: "https://www.youtube.com/embed/9LDEYSnRl6M",
        },
      ],
    },

    // Thailand / Phuket — Thai Unicode URLs (SEO) + ASCII aliases
    { url: `${baseUrl}/th`, changeFrequency: "weekly", priority: 0.9 },
    ...[
      ["garage", "อู่ซ่อมรถ"],
      ["restaurant", "ร้านอาหาร"],
      ["spa", "สปา"],
      ["clinic", "คลินิก"],
      ["school", "โรงเรียน"],
      ["realestate", "อสังหาริมทรัพย์"],
      ["propertymanagement", "บริหารอสังหา"],
      ["hotel", "โรงแรม"],
      ["taxi", "แท็กซี่"],
      ["watersport", "กีฬาทางน้ำ"],
      ["tours", "ทัวร์"],
    ].map(([, thai]) => ({
      // Alleen de Thaise URL: de ASCII-alias (bijv. /th/garage) heeft deze als canonical en hoort niet in de sitemap.
      url: `${baseUrl}/th/${encodeURI(thai)}`,
     
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),

    // Phuket: functiepagina's (eigen canonical, stonden nog niet in de sitemap)
    ...FEATURE_SLUGS.map((slug) => ({
      url: `${baseUrl}/th/features/${slug}`,
     
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),

    // Verhuizen naar Thailand met hond of kat
    ...THAILAND_PAGINAS.map((p) => ({ url: `${baseUrl}${PAD}${p.slug ? `/${p.slug}` : ""}`, changeFrequency: "monthly" as const, priority: 0.8 })),

    // Thailand-pakket: bestelpagina in acht talen
    ...Object.values(BESTEL_PAD).map((p) => ({ url: `${baseUrl}${p}`, changeFrequency: "monthly" as const, priority: 0.8 })),

    // Landingspagina's per vak
    { url: `${baseUrl}/website-laten-maken`, changeFrequency: "monthly", priority: 0.9 },
    ...VAK_SLUGS.map((slug) => ({ url: `${baseUrl}/website-laten-maken/${slug}`, changeFrequency: "monthly" as const, priority: 0.9 })),
    { url: `${baseUrl}/prive`, changeFrequency: "monthly", priority: 0.8 },

    // Branches overzicht + individuele branches
    { url: `${baseUrl}/branches`, changeFrequency: "monthly", priority: 0.8 },
    ...branches.map((branch) => ({
      url: `${baseUrl}/${branch}`,
     
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),

    // Diensten
    ...diensten.map((dienst) => ({
      url: `${baseUrl}/${dienst}`,
     
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),

    // Tools
    // Technologie-uitleg
    { url: `${baseUrl}/technologie`, changeFrequency: "monthly", priority: 0.6 },
    ...TECH_SLUGS.map((slug) => ({
      url: `${baseUrl}/technologie/${slug}`,
     
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),

    ...tools.map((tool) => ({
      url: `${baseUrl}/${tool}`,
     
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),

    // Allesis Delen: vaste pagina's. De bijdragen zelf staan per thema in /delen/sitemap.xml
    ...(delenAan()
      ? ["", "/tip", "/verhaal", "/brief", "/wijsheid", "/inspreken", "/vragen", "/wat-gebeurt-er-met-mijn-tekst", "/transparantie", ...DELEN_THEMAS.map((t) => `/thema/${t.slug}`)]
          .map((p) => ({ url: `${baseUrl}/delen${p}`, changeFrequency: "weekly" as const, priority: p ? 0.6 : 0.8 }))
      : []),

    // Stuk Vuil. De 1000 productpagina's staan op noindex en horen hier dus niet in (zie lib/stukvuil/paden.ts).
    ...Object.values(STUKVUIL).flatMap((p) => [p.nl, p.en].map((u) => ({
      url: baseUrl + u, changeFrequency: "monthly" as const, priority: 0.5, alternates: { languages: { nl: baseUrl + p.nl, en: baseUrl + p.en } },
    }))),

    // Juridisch
    { url: `${baseUrl}/voorwaarden`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${baseUrl}/privacy`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${baseUrl}/disclaimer`, changeFrequency: "yearly", priority: 0.3 },
  ];
}
