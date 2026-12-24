import { after, NextRequest, NextResponse } from "next/server";
import { sendAllesisEmail } from "@/lib/allesis-email";
import { GIDS_CENTEN, isGidsRef, isTaal, meldBijGids, stuurGidsMail } from "@/lib/gids";
import { stuurPakketMail } from "@/lib/thailand-pakket/mail";
import { PRIJS_CENTEN } from "@/lib/thailand-pakket/pakket";
import { ALLE_PAKKETTEN, EXPRESS_PAKKET } from "@/lib/hosting-pakketten";
import { euro, haalOrderStatus, handtekeningGeldig, ingGeconfigureerd, isBetaald } from "@/lib/ing-checkout";

/**
 * Exchange-URL van ING Checkout: ING meldt hier statuswijzigingen.
 * We vertrouwen de body niet blind: de handtekening wordt gecontroleerd én de status wordt
 * altijd opnieuw bij ING opgehaald voordat er iets gebeurt.
 * Antwoordformaat volgt het verzoek: JSON-exchange → {"result": true}, oude GET/POST-exchange →
 * platte tekst die begint met "TRUE|". Elk ander antwoord ziet ING als mislukt en dan blijft ING
 * het opnieuw proberen (en zou er bij elke poging een bevestigingsmail uitgaan).
 * De mail gaat ná het antwoord de deur uit (after), zodat ING nooit op de 5-secondengrens stuit.
 */
export const dynamic = "force-dynamic";

function antwoorden(json: boolean) {
  const maak = (gelukt: boolean, description: string, status = 200) =>
    json
      ? NextResponse.json({ result: gelukt, description }, { status })
      : new NextResponse(`${gelukt ? "TRUE" : "FALSE"}|${description}`, {
          status,
          headers: { "Content-Type": "text/plain; charset=utf-8" },
        });
  return {
    ok: (d: string) => maak(true, d),
    opnieuw: (d: string, status = 200) => maak(false, d, status),
  };
}

export async function POST(req: NextRequest) {
  const raw = req.method === "GET" ? "" : await req.text();
  let isJson = false;
  try {
    JSON.parse(raw);
    isJson = raw.trim().startsWith("{");
  } catch {}
  const { ok, opnieuw } = antwoorden(isJson);

  if (!ingGeconfigureerd()) return opnieuw("ING niet geconfigureerd", 503);

  const geldig = handtekeningGeldig(raw, req.headers);
  if (geldig === false) {
    console.warn("[ing-exchange] ongeldige handtekening");
    return opnieuw("Signature verification failed", 401);
  }

  // Nieuw formaat: JSON { object: { id } }. Oud formaat: form/query met order_id.
  let id = "";
  try {
    const j = JSON.parse(raw) as { id?: string; object?: { id?: string } };
    id = j.object?.id || j.id || "";
  } catch {
    const params = new URLSearchParams(raw);
    id = params.get("id") || params.get("order_id") || "";
  }
  id ||= req.nextUrl.searchParams.get("id") || req.nextUrl.searchParams.get("order_id") || "";
  if (!id) return ok("Geen order-id, genegeerd");

  const order = await haalOrderStatus(id);
  if (!order) return opnieuw("Status ophalen mislukt");

  if (!isBetaald(order.status)) {
    console.log("[ing-exchange] status", order.status?.action, order.reference);
    return ok(`Status ${order.status?.action ?? "onbekend"}, geen actie`);
  }

  const referentie = order.reference || "";
  // Thailand-pakket: koper krijgt de link naar het pakket, geen hostingmail.
  if (referentie.startsWith("THP-")) {
    if ((order.amount?.value ?? 0) < PRIJS_CENTEN) return ok("Bedrag te laag, geen levering");
    after(async () => {
      try {
        await stuurPakketMail(order);
      } catch (e) {
        console.error("[ing-exchange] pakketmail mislukt", referentie, e instanceof Error ? e.message : e);
      }
    });
    return ok("Betaald, pakket verstuurd");
  }

  // Jaarvermelding op goedeacupunctuur.nl of belastingsupport.nl: de gids verlengt zelf nadat die de status hier heeft opgevraagd.
  if (isGidsRef(referentie)) {
    if ((order.amount?.value ?? 0) < GIDS_CENTEN) return ok("Bedrag te laag, niet verlengd");
    const { uitslag, zaak } = await meldBijGids(id, referentie);
    if (uitslag === "fout") return opnieuw("Gids niet bereikbaar");
    const wens = req.nextUrl.searchParams.get("taal") ?? "";
    if (uitslag !== "verwerkt") after(() => stuurGidsMail(order, isTaal(wens) ? wens : "nl", uitslag === "nieuw", zaak).catch((e) => console.error("[gids] mail mislukt", referentie, e)));
    return ok("Betaald, vermelding verwerkt");
  }

  const delen = referentie.split("-");
  const pakketId = delen[1]?.toLowerCase();
  const termijn = delen[2] === "M" ? "maand" : "jaar";
  const pakket = [...ALLE_PAKKETTEN, EXPRESS_PAKKET].find((p) => p.id === pakketId);
  const email = order.customer?.email?.trim() || "";
  const naam = [order.customer?.firstName, order.customer?.lastName].filter(Boolean).join(" ");

  const mail = {
    type: "hosting_betaald",
    naam,
    email: email || process.env.BUSINESS_EMAIL || "info@allesis.nl",
    pakket: pakket?.naam ?? (order.description || "Hosting"),
    bedrag: order.amount?.value != null ? euro(order.amount.value) : "—",
    referentie: referentie || "—",
    orderId: order.orderId || order.id,
    test: order.integration?.test === true,
    termijn,
  } as const;
  after(async () => {
    const result = await sendAllesisEmail(mail);
    if (!result.ok) console.error("[ing-exchange] bevestigingsmail mislukt", referentie);
  });

  console.log("[ing-exchange] betaald", referentie);
  return ok("Betaald, verwerkt");
}

// Oude exchange-variant (GET) ook afhandelen.
export const GET = POST;
