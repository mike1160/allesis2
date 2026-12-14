import { NextResponse } from "next/server";

/**
 * Korte nieuwsfeed voor de livebalk op de homepage: koppen over websites/online en cybersecurity.
 * Alleen de kop + link naar de bron (RSS), geen artikeltekst. Gecachet voor 15 minuten.
 */
export const revalidate = 900;

type Bron = { naam: string; onderwerp: "Security" | "Web"; url: string };

const BRONNEN: Bron[] = [
  { naam: "Security.NL", onderwerp: "Security", url: "https://www.security.nl/rss/headlines.xml" },
  { naam: "Emerce", onderwerp: "Web", url: "https://www.emerce.nl/feed" },
];

export type NieuwsItem = { titel: string; link: string; bron: string; onderwerp: Bron["onderwerp"]; datum: string | null };

function ontsnap(s: string) {
  return s
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/<[^>]+>/g, "")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;|&#039;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
}

function veld(item: string, tag: string) {
  const m = item.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, "i"));
  return m ? ontsnap(m[1]) : "";
}

async function haalBron(b: Bron): Promise<NieuwsItem[]> {
  const res = await fetch(b.url, {
    headers: { "User-Agent": "Mozilla/5.0 (compatible; AllesisNieuws/1.0; +https://allesis.nl)" },
    next: { revalidate: 900 },
    signal: AbortSignal.timeout(5000),
  });
  if (!res.ok) throw new Error(`${b.naam} ${res.status}`);
  const xml = await res.text();
  const items = xml.match(/<item[\s>][\s\S]*?<\/item>/gi) ?? [];
  return items
    .slice(0, 8)
    .map((it) => {
      const link = veld(it, "link");
      const d = veld(it, "pubDate");
      const t = d ? Date.parse(d) : NaN;
      return { titel: veld(it, "title"), link, bron: b.naam, onderwerp: b.onderwerp, datum: Number.isNaN(t) ? null : new Date(t).toISOString() };
    })
    .filter((i) => i.titel && /^https:\/\//.test(i.link));
}

export async function GET() {
  const resultaten = await Promise.allSettled(BRONNEN.map(haalBron));
  const lijsten = resultaten.map((r) => (r.status === "fulfilled" ? r.value : []));
  // Om en om mengen zodat beide onderwerpen zichtbaar zijn.
  const items: NieuwsItem[] = [];
  for (let i = 0; i < 8; i++) for (const l of lijsten) if (l[i]) items.push(l[i]);
  return NextResponse.json(
    { items },
    { headers: { "Cache-Control": items.length ? "public, s-maxage=900, stale-while-revalidate=3600" : "public, s-maxage=120" } },
  );
}
