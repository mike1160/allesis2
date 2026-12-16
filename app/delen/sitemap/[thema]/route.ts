import { delenAan } from "@/lib/delen/aan";
import { themaVan } from "@/lib/delen/themas";
import { vindbareBijdragen, xml } from "@/lib/delen/vindbaar";
import { SITE_URL } from "@/lib/seo-config";

export const revalidate = 3600;
export const generateStaticParams = () => [];

export async function GET(_: Request, { params }: { params: Promise<{ thema: string }> }) {
  const t = themaVan((await params).thema);
  if (!t || !delenAan()) return new Response(null, { status: 404 });
  const rijen = await vindbareBijdragen(t.slug);
  return xml(`<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rijen.map((r) => `<url><loc>${SITE_URL}${r.pad}</loc><lastmod>${r.gewijzigd}</lastmod></url>`).join("\n")}\n</urlset>`);
}
