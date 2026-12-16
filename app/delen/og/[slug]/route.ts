import { delenAan } from "@/lib/delen/aan";
import { maakKaart } from "@/lib/delen/kaart";
import { bijdrageOpSlug } from "@/lib/delen/opslag";
import { SOORT_INFO } from "@/lib/delen/soorten";
import { themaVan } from "@/lib/delen/themas";

export const revalidate = 3600;
export const generateStaticParams = () => [];

/** Voorvertoning voor sociale media. Leest met de openbare sleutel: wat niet openbaar is, krijgt geen plaatje. */
export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  if (!delenAan()) return new Response(null, { status: 404 });
  const { slug } = await params;
  if (slug === "start") return maakKaart({ boven: "Zonder naam, zonder account", tekst: "Jij weet iets waar een ander nog achter moet komen" });
  const t = slug.startsWith("thema-") ? themaVan(slug.slice(6)) : undefined;
  if (t) return maakKaart({ boven: t.naam, tekst: t.vraag });
  const b = await bijdrageOpSlug(slug);
  if (!b) return new Response(null, { status: 404 });
  return maakKaart({ boven: `${SOORT_INFO[b.soort].naam} over ${themaVan(b.thema)?.over}`, tekst: b.titel });
}
