import { NextRequest, NextResponse } from "next/server";
import { API_HOSTS, authOpties } from "@/lib/ing-checkout";
import { SITE_URL } from "@/lib/seo-config";

/**
 * TIJDELIJK: zoekt uit waarom ING Checkout (Pay.) geen order aanmaakt.
 * Alleen met ?go=1. Maakt testorders of orders van €0,01 aan die niemand betaalt.
 * Geeft geen sleutels terug.
 */
export const dynamic = "force-dynamic";

type Poging = { variant: string; server: string; auth: string; status: number; antwoord: string };

/** Alleen foutcode/titel of statusvelden teruggeven, nooit ruwe data. */
function samenvatting(tekst: string): string {
  try {
    const j = JSON.parse(tekst) as Record<string, unknown> & {
      code?: string;
      title?: string;
      detail?: string;
      links?: { redirect?: string };
      paymentMethods?: { id: number; name: string; active?: boolean; boarding?: { status?: string } | null }[];
    };
    if (j.links?.redirect) return "OK (ING gaf een betaallink terug)";
    if (j.paymentMethods) {
      return j.paymentMethods
        .map((m) => `${m.name} (${m.id}): ${m.active ? "actief" : "niet actief"}, boarding ${m.boarding?.status ?? "—"}`)
        .join(" | ");
    }
    if (j.title && !/^SL-/.test(String(j.code ?? ""))) return `${j.code ?? ""} ${j.title ?? ""} ${j.detail ?? ""}`.trim();
    // Geneste config: alleen status-achtige velden en namen, nooit sleutels/secrets/adressen.
    const gevonden: string[] = [];
    const veilig = /secret|token|password|wachtwoord|iban|bic|email|phone|telefoon|street|straat|zip|postcode|key/i;
    const interessant = /status|state|active|blocked|enabled|mode|test|name|naam|url|domain|category|merchant|boarding|contract|clearing/i;
    const loop = (v: unknown, pad: string) => {
      if (gevonden.length > 120) return;
      if (Array.isArray(v)) return v.slice(0, 40).forEach((x, i) => loop(x, `${pad}[${i}]`));
      if (v && typeof v === "object") {
        for (const [k, w] of Object.entries(v as Record<string, unknown>)) {
          if (veilig.test(k)) continue;
          const p = pad ? `${pad}.${k}` : k;
          if (["string", "number", "boolean"].includes(typeof w)) {
            if (interessant.test(k)) gevonden.push(`${p}=${String(w).slice(0, 80)}`);
          } else loop(w, p);
        }
      }
    };
    loop(j, "");
    if (gevonden.length) return gevonden.join(" | ");
    const statusVelden = Object.entries(j)
      .filter(([k, v]) => /status|state|active|blocked|mode|test/i.test(k) && ["string", "number", "boolean"].includes(typeof v))
      .map(([k, v]) => `${k}=${String(v)}`);
    return statusVelden.length ? statusVelden.join(", ") : "antwoord zonder foutcode of status";
  } catch {
    return `geen JSON (${tekst.length} tekens)`;
  }
}

export async function GET(req: NextRequest) {
  if (req.nextUrl.searchParams.get("go") !== "1") {
    return NextResponse.json({ uitleg: "Voeg ?go=1 toe aan de URL om de ING-diagnose te starten." });
  }
  const sl = process.env.ING_SL_CODE?.trim() || "";
  const secret = process.env.ING_SECRET?.trim() || "";
  const env = {
    ING_SL_CODE: sl ? `aanwezig (eindigt op …${sl.slice(-4)})` : "ontbreekt",
    ING_SECRET: secret ? `aanwezig (${secret.length} tekens)` : "ontbreekt",
    ING_AT_CODE: process.env.ING_AT_CODE?.trim() ? "aanwezig" : "ontbreekt",
    ING_TOKEN: process.env.ING_TOKEN?.trim() ? "aanwezig" : "ontbreekt",
    ING_TEST: process.env.ING_TEST?.trim() || "(niet gezet = live)",
  };
  if (!sl || !secret) return NextResponse.json({ env });

  const auths = authOpties();
  const ref = `DIAG-${Date.now().toString(36).toUpperCase()}`;
  const basis = {
    serviceId: sl,
    description: "Allesis diagnose",
    reference: ref,
    returnUrl: `${SITE_URL}/hosting/betaald?ref=${ref}`,
    exchangeUrl: `${SITE_URL}/api/betalen/exchange`,
  };
  const varianten: { naam: string; body: object }[] = [
    { naam: "testmodus (integration.test)", body: { ...basis, amount: { value: 100, currency: "EUR" }, integration: { test: true } } },
    { naam: "sandbox-betaalmethode 613", body: { ...basis, amount: { value: 100, currency: "EUR" }, paymentMethod: { id: 613 } } },
    { naam: "live €0,01 zonder methode", body: { ...basis, amount: { value: 1, currency: "EUR" } } },
    { naam: "live €0,01 iDEAL (10)", body: { ...basis, amount: { value: 1, currency: "EUR" }, paymentMethod: { id: 10 } } },
    {
      naam: "minimaal (zonder serviceId, urls)",
      body: { description: "Allesis diagnose", amount: { value: 1, currency: "EUR" }, returnUrl: basis.returnUrl },
    },
  ];

  const orders: Poging[] = [];
  for (const v of varianten) {
    for (const a of auths) {
      try {
        const res = await fetch(`${API_HOSTS[0]}/v1/orders`, {
          method: "POST",
          headers: { Authorization: a.header, "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(v.body),
          signal: AbortSignal.timeout(10000),
        });
        orders.push({ variant: v.naam, server: API_HOSTS[0], auth: a.soort, status: res.status, antwoord: samenvatting(await res.text()) });
      } catch (e) {
        orders.push({ variant: v.naam, server: API_HOSTS[0], auth: a.soort, status: 0, antwoord: String(e) });
      }
    }
  }

  // Configuratie/status van de verkooplocatie opvragen.
  const config: { url: string; auth: string; status: number; antwoord: string }[] = [];
  const configUrls = [
    `https://rest.pay.nl/v2/services/config?serviceId=${encodeURIComponent(sl)}`,
    `https://rest.pay.nl/v2/services/config`,
    `https://gms.pay.nl/v2/services/${encodeURIComponent(sl)}/paymentmethods`,
  ];
  for (const url of configUrls) {
    for (const a of auths) {
      try {
        const res = await fetch(url, {
          headers: { Authorization: a.header, Accept: "application/json" },
          cache: "no-store",
          signal: AbortSignal.timeout(10000),
        });
        config.push({ url: url.replace(sl, "SL-…"), auth: a.soort, status: res.status, antwoord: samenvatting(await res.text()) });
      } catch (e) {
        config.push({ url: url.replace(sl, "SL-…"), auth: a.soort, status: 0, antwoord: String(e) });
      }
    }
  }

  return NextResponse.json({ env, orders, config });
}
