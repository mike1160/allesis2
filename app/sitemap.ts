import { BESTEL_PAD } from "@/lib/thailand-pakket/pakket";
import { PAD, THAILAND_PAGINAS } from "@/lib/thailand-huisdier";
import { VAK_SLUGS } from "@/lib/vak-paginas";
import { DIEREN, THEMAS } from "@/lib/particulier";
import { ARTIKELEN } from "@/lib/kennis/artikelen";
import type { MetadataRoute } from "next";
import { EXTRA_BRANCH_SLUGS } from "@/lib/extra-branches";
import { SECTOR_SLUGS } from "@/lib/sector-branches";
import { TECH_SLUGS } from "@/lib/technologie";
import { FEATURE_SLUGS } from "@/lib/th-features";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://allesis.nl";
  const lastModified = new Date("2026-12-15");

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
    { url: baseUrl, lastModified, changeFrequency: "weekly", priority: 1 },

    // Startpagina in andere talen (Thai: /th, verderop)
    ...["en", "de", "fr"].map((t) => ({ url: `${baseUrl}/${t}`, lastModified, changeFrequency: "monthly" as const, priority: 0.8 })),

    // Pakketten
    { url: `${baseUrl}/gratis-website-bij-hosting/aanvragen`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/gratis-website`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/gratis-website-bij-hosting`, lastModified, changeFrequency: "monthly", priority: 0.95 },
    // Particulieren
    { url: `${baseUrl}/particulier`, lastModified, changeFrequency: "monthly", priority: 0.85 },
    ...THEMAS.map((t) => ({ url: `${baseUrl}/particulier/${t.slug}`, lastModified, changeFrequency: "monthly" as const, priority: 0.75 })),
    ...DIEREN.map((d) => ({ url: `${baseUrl}/particulier/huisdier-in-memoriam/${d.slug}`, lastModified, changeFrequency: "monthly" as const, priority: 0.6 })),
    // Cybersecurity en techniek
    { url: `${baseUrl}/cybersecurity`, lastModified, changeFrequency: "monthly", priority: 0.85 },
    ...ARTIKELEN.map((a) => ({ url: `${baseUrl}/cybersecurity/${a.slug}`, lastModified, changeFrequency: "monthly" as const, priority: 0.7 })),
    { url: `${baseUrl}/beveiligingscheck`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/techniek`, lastModified, changeFrequency: "monthly", priority: 0.75 },
    { url: `${baseUrl}/contact`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/opzeggen`, lastModified, changeFrequency: "yearly", priority: 0.3 },

    // Apps
    { url: `${baseUrl}/vaarapp`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/waiair`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/app-ontwerp`, lastModified, changeFrequency: "monthly", priority: 0.8 },

    // Migratie
    { url: `${baseUrl}/migratie-aanvragen`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/wordpress-naar-nextjs`, lastModified, changeFrequency: "monthly", priority: 0.85 },

    // Featured case study — Nene Royal
    {
      url: `${baseUrl}/muziek`,
      lastModified,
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
    { url: `${baseUrl}/th`, lastModified, changeFrequency: "weekly", priority: 0.9 },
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
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),

    // Phuket: functiepagina's (eigen canonical, stonden nog niet in de sitemap)
    ...FEATURE_SLUGS.map((slug) => ({
      url: `${baseUrl}/th/features/${slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),

    // Verhuizen naar Thailand met hond of kat
    ...THAILAND_PAGINAS.map((p) => ({ url: `${baseUrl}${PAD}${p.slug ? `/${p.slug}` : ""}`, lastModified, changeFrequency: "monthly" as const, priority: 0.8 })),

    // Thailand-pakket: bestelpagina in acht talen
    ...Object.values(BESTEL_PAD).map((p) => ({ url: `${baseUrl}${p}`, lastModified, changeFrequency: "monthly" as const, priority: 0.8 })),

    // Landingspagina's per vak
    { url: `${baseUrl}/website-laten-maken`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    ...VAK_SLUGS.map((slug) => ({ url: `${baseUrl}/website-laten-maken/${slug}`, lastModified, changeFrequency: "monthly" as const, priority: 0.9 })),
    { url: `${baseUrl}/prive`, lastModified, changeFrequency: "monthly", priority: 0.8 },

    // Branches overzicht + individuele branches
    { url: `${baseUrl}/branches`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    ...branches.map((branch) => ({
      url: `${baseUrl}/${branch}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),

    // Diensten
    ...diensten.map((dienst) => ({
      url: `${baseUrl}/${dienst}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),

    // Tools
    // Technologie-uitleg
    { url: `${baseUrl}/technologie`, lastModified, changeFrequency: "monthly", priority: 0.6 },
    ...TECH_SLUGS.map((slug) => ({
      url: `${baseUrl}/technologie/${slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),

    ...tools.map((tool) => ({
      url: `${baseUrl}/${tool}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),

    // Juridisch
    { url: `${baseUrl}/voorwaarden`, lastModified, changeFrequency: "yearly", priority: 0.3 },
    { url: `${baseUrl}/privacy`, lastModified, changeFrequency: "yearly", priority: 0.3 },
    { url: `${baseUrl}/disclaimer`, lastModified, changeFrequency: "yearly", priority: 0.3 },
  ];
}
