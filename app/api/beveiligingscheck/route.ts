import { NextResponse } from "next/server";
import { lookup } from "node:dns/promises";
import { isIP } from "node:net";
import { validateDomain } from "@/lib/normalize-domain";
import { isToolRateLimited } from "@/lib/tool-rate-limit";
import { getClientIp } from "@/lib/validate-turnstile";

/**
 * Gratis beveiligingscheck: haalt alleen de response-headers van de homepage op en beoordeelt ze.
 * SSRF-bescherming: alleen publieke domeinnamen, DNS moet naar publieke IP's wijzen, redirects worden
 * handmatig en opnieuw gecontroleerd gevolgd (max 3), korte timeout.
 */

export const runtime = "nodejs";

type Uitslag = { id: string; naam: string; ok: boolean; waarde?: string; uitleg: string; gewicht: number };

function isPrivaatIp(ip: string): boolean {
  if (isIP(ip) === 4) {
    const [a, b] = ip.split(".").map(Number);
    return (
      a === 0 || a === 10 || a === 127 || a >= 224 ||
      (a === 100 && b >= 64 && b <= 127) ||
      (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168) ||
      (a === 192 && b === 0) ||
      (a === 198 && (b === 18 || b === 19))
    );
  }
  const v6 = ip.toLowerCase();
  if (v6.startsWith("::ffff:")) return isPrivaatIp(v6.slice(7));
  return v6 === "::" || v6 === "::1" || v6.startsWith("fc") || v6.startsWith("fd") || v6.startsWith("fe8") || v6.startsWith("fe9") || v6.startsWith("fea") || v6.startsWith("feb") || v6.startsWith("ff");
}

async function hostIsPubliek(host: string): Promise<boolean> {
  if (isIP(host)) return false; // alleen domeinnamen
  try {
    const adressen = await lookup(host, { all: true });
    return adressen.length > 0 && adressen.every((a) => !isPrivaatIp(a.address));
  } catch {
    return false;
  }
}

async function haalHeaders(domein: string) {
  let url = new URL(`https://${domein}/`);
  for (let i = 0; i < 4; i++) {
    if (url.protocol !== "https:" && url.protocol !== "http:") throw new Error("protocol");
    if (url.port && url.port !== "443" && url.port !== "80") throw new Error("poort");
    if (!(await hostIsPubliek(url.hostname))) throw new Error("niet-publiek");
    const res = await fetch(url, {
      method: "GET",
      redirect: "manual",
      signal: AbortSignal.timeout(8000),
      headers: { "user-agent": "AllesisBeveiligingscheck/1.0 (+https://allesis.nl/beveiligingscheck)" },
      cache: "no-store",
    });
    // Body niet lezen: we hebben alleen de headers nodig.
    res.body?.cancel().catch(() => {});
    const loc = res.headers.get("location");
    if (res.status >= 300 && res.status < 400 && loc) {
      url = new URL(loc, url);
      continue;
    }
    return { eindUrl: url.toString(), status: res.status, headers: res.headers };
  }
  throw new Error("te veel redirects");
}

function beoordeel(h: Headers, eindUrl: string): Uitslag[] {
  const csp = h.get("content-security-policy");
  const xfo = h.get("x-frame-options");
  const hsts = h.get("strict-transport-security");
  const hstsMax = Number(/max-age=(\d+)/i.exec(hsts ?? "")?.[1] ?? 0);
  const server = [h.get("server"), h.get("x-powered-by")].filter(Boolean).join(" · ");
  const lektVersie = /\d+\.\d+/.test(server) || /php/i.test(h.get("x-powered-by") ?? "");
  return [
    { id: "https", naam: "HTTPS", ok: eindUrl.startsWith("https://"), waarde: eindUrl, gewicht: 20, uitleg: "Versleutelde verbinding. Zonder HTTPS kan verkeer worden meegelezen en toont de browser 'Niet veilig'." },
    { id: "hsts", naam: "HSTS", ok: hstsMax >= 15552000, waarde: hsts ?? undefined, gewicht: 15, uitleg: "Dwingt browsers om altijd HTTPS te gebruiken (minimaal 6 maanden). Voorkomt aanvallen via een onversleutelde eerste verbinding." },
    { id: "csp", naam: "Content-Security-Policy", ok: !!csp, waarde: csp ? csp.slice(0, 160) + (csp.length > 160 ? "…" : "") : undefined, gewicht: 20, uitleg: "Bepaalt welke scripts en bronnen mogen laden. De belangrijkste bescherming tegen cross-site scripting (XSS)." },
    { id: "frame", naam: "Clickjacking-bescherming", ok: !!xfo || /frame-ancestors/i.test(csp ?? ""), waarde: xfo ?? undefined, gewicht: 10, uitleg: "Voorkomt dat uw site onzichtbaar in een andere site wordt geladen om bezoekers ongemerkt te laten klikken." },
    { id: "nosniff", naam: "X-Content-Type-Options", ok: (h.get("x-content-type-options") ?? "").toLowerCase() === "nosniff", gewicht: 10, uitleg: "Voorkomt dat browsers bestanden als iets anders uitvoeren dan ze zijn." },
    { id: "referrer", naam: "Referrer-Policy", ok: !!h.get("referrer-policy"), waarde: h.get("referrer-policy") ?? undefined, gewicht: 10, uitleg: "Beperkt welke informatie over uw pagina's wordt doorgegeven aan andere sites. Goed voor privacy en AVG." },
    { id: "permissions", naam: "Permissions-Policy", ok: !!h.get("permissions-policy"), gewicht: 5, uitleg: "Zet browserfuncties uit die u niet gebruikt, zoals camera, microfoon en locatie." },
    { id: "versie", naam: "Geen softwareversie zichtbaar", ok: !lektVersie, waarde: server || undefined, gewicht: 10, uitleg: "Servers die hun (PHP-)versie tonen, helpen aanvallers gericht te zoeken naar bekende lekken." },
  ];
}

export async function POST(request: Request) {
  const ip = getClientIp(request) ?? "onbekend";
  if (isToolRateLimited(ip, 15, "beveiligingscheck")) {
    return NextResponse.json({ error: "U heeft het maximum aantal checks per uur bereikt. Probeer het later opnieuw." }, { status: 429 });
  }
  let invoer = "";
  try {
    invoer = String((await request.json())?.domein ?? "");
  } catch {
    return NextResponse.json({ error: "Ongeldig verzoek." }, { status: 400 });
  }
  const v = validateDomain(invoer);
  if (!v.ok) return NextResponse.json({ error: v.error }, { status: 400 });

  try {
    const { eindUrl, status, headers } = await haalHeaders(v.domain);
    const checks = beoordeel(headers, eindUrl);
    const totaal = checks.reduce((s, c) => s + c.gewicht, 0);
    const score = Math.round((checks.filter((c) => c.ok).reduce((s, c) => s + c.gewicht, 0) / totaal) * 100);
    return NextResponse.json({ domein: v.domain, eindUrl, status, score, checks });
  } catch (e) {
    const msg = e instanceof Error && e.message === "niet-publiek"
      ? "Dit domein verwijst niet naar een publieke website."
      : "We konden deze website niet bereiken. Controleer de domeinnaam of probeer het later opnieuw.";
    return NextResponse.json({ error: msg }, { status: 422 });
  }
}
