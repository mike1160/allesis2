import { delenAan } from "@/lib/delen/aan";
import { THEMAS } from "@/lib/delen/themas";
import { vindbareBijdragen, xml } from "@/lib/delen/vindbaar";
import { SITE_URL } from "@/lib/seo-config";

export const revalidate = 3600;

/** Overzicht van de sitemaps per thema. Een thema zonder vindbare bijdragen staat er niet in. */
export async function GET() {
  if (!delenAan()) return new Response(null, { status: 404 });
  const delen = await Promise.all(THEMAS.map(async (t) => ({ t, rijen: await vindbareBijdragen(t.slug) })));
  return xml(`<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${delen.filter((d) => d.rijen.length)
    .map(({ t, rijen }) => `<sitemap><loc>${SITE_URL}/delen/sitemap/${t.slug}</loc><lastmod>${rijen.map((r) => r.gewijzigd).sort().at(-1)}</lastmod></sitemap>`).join("\n")}\n</sitemapindex>`);
}
