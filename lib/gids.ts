import { Resend } from "resend";
import { BS_URL } from "@/lib/belastingsupport";
import { euro, type IngOrder } from "@/lib/ing-checkout";

/**
 * Jaarvermelding op goedeacupunctuur.nl (GID-…) en belastingsupport.nl (BSG-…). De gids maakt het betaalkenmerk en stuurt de
 * eigenaar naar /gids-vermelding. Na betaling melden we alleen het order-id bij de gids; die haalt
 * de status zelf op via /api/gids/status. Er is dus geen gedeeld geheim nodig.
 */
export const GIDS_URL = process.env.GIDS_URL?.trim() || "https://www.goedeacupunctuur.nl";
export const GIDS_CENTEN = 2299; // € 19,00 + 21% btw
/** Het betaalde bedrag bepaalt wat de gids toekent: een jaar vermelding of een jaar prime. */
const PRIJS = { basis: { ex: 1900, totaal: GIDS_CENTEN }, prime: { ex: 4900, totaal: 5929 } } as const;
export type Soort = keyof typeof PRIJS;
export const soortVan = (centen = 0): Soort => (centen >= PRIJS.prime.totaal ? "prime" : "basis");
export const isGidsRef = (s: string) => /^(GID|BSG)-[0-9A-F]{16}$/.test(s);

/** Het begin van het kenmerk zegt bij welke gids een betaling hoort. */
const GIDSEN = {
  GID: { naam: "goedeacupunctuur.nl", url: GIDS_URL },
  BSG: { naam: "belastingsupport.nl", url: BS_URL },
} as const;
export const gidsVan = (ref?: string | null) => (ref?.startsWith("BSG") ? GIDSEN.BSG : GIDSEN.GID);

export const TALEN = ["nl", "vl", "de", "fr"] as const;
export type Taal = (typeof TALEN)[number];
export const isTaal = (s: string): s is Taal => (TALEN as readonly string[]).includes(s);

const nl = {
  titel: "Vermelding verlengen", voor: "Vermelding op goedeacupunctuur.nl voor", regel: "Basisvermelding, 12 maanden", btw: "21% btw", totaal: "Totaal", email: "E-mailadres voor je betaalbewijs", knop: "Naar betalen",
  stop: "Je betaalt eenmalig voor 12 maanden. De vermelding wordt niet automatisch verlengd.", zakelijk: "Dit aanbod is voor bedrijven en zelfstandigen. Op de betaling zijn onze voorwaarden van toepassing.", voorwaarden: "Bekijk de voorwaarden",
  fout: "Controleer je e-mailadres.", foutBetaal: "Betalen lukt nu niet. Probeer het later nog eens of neem contact met ons op.", ongeldig: "Deze betaallink klopt niet. Open je persoonlijke link op goedeacupunctuur.nl en kies daar opnieuw voor verlengen.", naarGids: "Naar goedeacupunctuur.nl",
  ok: "Je vermelding is verlengd", okTekst: "Bedankt, we hebben je betaling ontvangen. Je krijgt een betaalbewijs per e-mail. De nieuwe einddatum zie je via je persoonlijke link.", bezig: "We controleren je betaling", bezigTekst: "Dit duurt meestal een paar seconden.", mis: "De betaling is niet gelukt", misTekst: "Er is niets afgeschreven. Open je persoonlijke link om het opnieuw te proberen.",
  mail: "Betaalbewijs voor je vermelding", mailTekst: "Bedankt voor je betaling. Je vermelding op goedeacupunctuur.nl is met 12 maanden verlengd. Dat stopt vanzelf, je hoeft niets op te zeggen.", factuur: "Heb je een factuur met je bedrijfsgegevens nodig? Beantwoord dan deze mail.",
};
const de: typeof nl = {
  titel: "Eintrag verlängern", voor: "Eintrag auf goedeacupunctuur.nl für", regel: "Basis-Eintrag, 12 Monate", btw: "21 % niederländische MwSt.", totaal: "Gesamt", email: "E-Mail-Adresse für Ihren Zahlungsbeleg", knop: "Zur Zahlung",
  stop: "Sie zahlen einmalig für 12 Monate. Der Eintrag verlängert sich nicht automatisch.", zakelijk: "Dieses Angebot richtet sich an Unternehmen und Selbstständige. Es gelten unsere Geschäftsbedingungen.", voorwaarden: "Bedingungen ansehen",
  fout: "Bitte prüfen Sie Ihre E-Mail-Adresse.", foutBetaal: "Die Zahlung klappt gerade nicht. Versuchen Sie es später noch einmal oder schreiben Sie uns.", ongeldig: "Dieser Zahlungslink stimmt nicht. Öffnen Sie Ihren persönlichen Link auf goedeacupunctuur.nl und wählen Sie dort erneut die Verlängerung.", naarGids: "Zu goedeacupunctuur.nl",
  ok: "Ihr Eintrag ist verlängert", okTekst: "Vielen Dank, Ihre Zahlung ist eingegangen. Sie erhalten einen Zahlungsbeleg per E-Mail. Das neue Enddatum sehen Sie über Ihren persönlichen Link.", bezig: "Wir prüfen Ihre Zahlung", bezigTekst: "Das dauert meist nur ein paar Sekunden.", mis: "Die Zahlung hat nicht geklappt", misTekst: "Es wurde nichts abgebucht. Öffnen Sie Ihren persönlichen Link, um es erneut zu versuchen.",
  mail: "Zahlungsbeleg für Ihren Eintrag", mailTekst: "Vielen Dank für Ihre Zahlung. Ihr Eintrag auf goedeacupunctuur.nl wurde um 12 Monate verlängert. Er endet von selbst, Sie müssen nicht kündigen.", factuur: "Sie brauchen eine Rechnung mit Ihren Firmendaten? Antworten Sie einfach auf diese E-Mail.",
};
const fr: typeof nl = {
  titel: "Prolonger l'inscription", voor: "Inscription sur goedeacupunctuur.nl pour", regel: "Inscription Basis, 12 mois", btw: "TVA néerlandaise 21 %", totaal: "Total", email: "Adresse e-mail pour votre preuve de paiement", knop: "Vers le paiement",
  stop: "Vous payez une seule fois pour 12 mois. L'inscription n'est pas prolongée automatiquement.", zakelijk: "Cette offre s'adresse aux entreprises et aux indépendants. Nos conditions s'appliquent.", voorwaarden: "Voir les conditions",
  fout: "Vérifiez votre adresse e-mail.", foutBetaal: "Le paiement ne fonctionne pas pour le moment. Réessayez plus tard ou contactez-nous.", ongeldig: "Ce lien de paiement n'est pas correct. Ouvrez votre lien personnel sur goedeacupunctuur.nl et choisissez à nouveau la prolongation.", naarGids: "Vers goedeacupunctuur.nl",
  ok: "Votre inscription est prolongée", okTekst: "Merci, votre paiement est reçu. Vous recevez une preuve de paiement par e-mail. La nouvelle date de fin s'affiche via votre lien personnel.", bezig: "Nous vérifions votre paiement", bezigTekst: "Cela prend généralement quelques secondes.", mis: "Le paiement a échoué", misTekst: "Rien n'a été débité. Ouvrez votre lien personnel pour réessayer.",
  mail: "Preuve de paiement pour votre inscription", mailTekst: "Merci pour votre paiement. Votre inscription sur goedeacupunctuur.nl est prolongée de 12 mois. Elle s'arrête d'elle-même, vous n'avez rien à résilier.", factuur: "Besoin d'une facture avec les données de votre entreprise ? Répondez à cet e-mail.",
};
const TEKST: Record<Taal, typeof nl> = { nl, vl: nl, de, fr };

const primeNl: Partial<typeof nl> = {
  titel: "Prime afsluiten", voor: "Prime op goedeacupunctuur.nl voor", regel: "Prime vermelding, 12 maanden", stop: "Je betaalt eenmalig voor 12 maanden. Prime wordt niet automatisch verlengd.", ongeldig: "Deze betaallink klopt niet. Kies je zaak opnieuw op goedeacupunctuur.nl/prime.",
  ok: "Je zaak is nu prime", okTekst: "Bedankt, we hebben je betaling ontvangen. Je krijgt een betaalbewijs per e-mail. Je zaak staat binnen enkele minuten als prime in de gids.", misTekst: "Er is niets afgeschreven. Ga naar goedeacupunctuur.nl/prime om het opnieuw te proberen.",
  mail: "Betaalbewijs voor je prime vermelding", mailTekst: "Bedankt voor je betaling. Je zaak staat 12 maanden als prime op goedeacupunctuur.nl. Had je nog een gratis prime plek, dan gaan de 12 maanden daarna pas in. Het stopt vanzelf, je hoeft niets op te zeggen.",
};
const PRIME: Record<Taal, Partial<typeof nl>> = {
  nl: primeNl, vl: primeNl,
  de: {
    titel: "Prime buchen", voor: "Prime auf goedeacupunctuur.nl für", regel: "Prime-Eintrag, 12 Monate", stop: "Sie zahlen einmalig für 12 Monate. Prime verlängert sich nicht automatisch.", ongeldig: "Dieser Zahlungslink stimmt nicht. Wählen Sie Ihren Betrieb erneut auf goedeacupunctuur.nl/de/prime.",
    ok: "Ihr Betrieb ist jetzt Prime", okTekst: "Vielen Dank, Ihre Zahlung ist eingegangen. Sie erhalten einen Zahlungsbeleg per E-Mail. Ihr Betrieb erscheint in wenigen Minuten als Prime im Verzeichnis.", misTekst: "Es wurde nichts abgebucht. Gehen Sie zu goedeacupunctuur.nl/de/prime, um es erneut zu versuchen.",
    mail: "Zahlungsbeleg für Ihren Prime-Eintrag", mailTekst: "Vielen Dank für Ihre Zahlung. Ihr Betrieb steht 12 Monate als Prime auf goedeacupunctuur.nl. Hatten Sie noch einen kostenlosen Prime-Platz, beginnen die 12 Monate erst danach. Prime endet von selbst, Sie müssen nicht kündigen.",
  },
  fr: {
    titel: "Choisir Prime", voor: "Prime sur goedeacupunctuur.nl pour", regel: "Inscription Prime, 12 mois", stop: "Vous payez une seule fois pour 12 mois. Prime n'est pas prolongé automatiquement.", ongeldig: "Ce lien de paiement n'est pas correct. Choisissez à nouveau votre établissement sur goedeacupunctuur.nl/fr/prime.",
    ok: "Votre établissement est maintenant Prime", okTekst: "Merci, votre paiement est reçu. Vous recevez une preuve de paiement par e-mail. Votre établissement apparaît comme Prime dans le guide d'ici quelques minutes.", misTekst: "Rien n'a été débité. Allez sur goedeacupunctuur.nl/fr/prime pour réessayer.",
    mail: "Preuve de paiement pour votre inscription Prime", mailTekst: "Merci pour votre paiement. Votre établissement figure pendant 12 mois comme Prime sur goedeacupunctuur.nl. Si vous aviez encore une place Prime gratuite, les 12 mois commencent ensuite. Prime s'arrête de lui-même, vous n'avez rien à résilier.",
  },
};
/** De teksten noemen goedeacupunctuur.nl; voor een andere gids komt daar de eigen naam te staan. */
export const gidsTekst = (taal: Taal, soort: Soort = "basis", ref?: string | null): typeof nl => {
  const t = soort === "prime" ? { ...TEKST[taal], ...PRIME[taal] } : TEKST[taal];
  return Object.fromEntries(Object.entries(t).map(([k, v]) => [k, v.replaceAll(GIDSEN.GID.naam, gidsVan(ref).naam)])) as typeof nl;
};
export const bedragen = (soort: Soort = "basis") => { const { ex, totaal } = PRIJS[soort]; return { ex: euro(ex), btw: euro(totaal - ex), totaal: euro(totaal), centen: totaal }; };

/** Meldt de betaling bij de gids. 'nieuw' = nu verlengd, 'verwerkt' = was al verlengd. */
export async function meldBijGids(id: string, ref: string): Promise<{ uitslag: "nieuw" | "verwerkt" | "onbekend" | "fout"; zaak?: string }> {
  try {
    const r = await fetch(`${gidsVan(ref).url}/api/betaald`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }), cache: "no-store", signal: AbortSignal.timeout(15000) });
    const { uitslag, zaak } = (await r.json()) as { uitslag?: string; zaak?: string };
    return { uitslag: uitslag === "nieuw" || uitslag === "verwerkt" || uitslag === "onbekend" ? uitslag : "fout", zaak };
  } catch (e) {
    console.error("[gids] melden mislukt", e instanceof Error ? e.message : e);
    return { uitslag: "fout" };
  }
}

/** Betaalbewijs naar de klant en een melding naar Allesis. */
export async function stuurGidsMail(order: IngOrder, taal: Taal, verlengd: boolean, zaakInGids = "") {
  const key = process.env.RESEND_API_KEY?.trim();
  if (!key) return console.error("[gids] geen mail: RESEND_API_KEY ontbreekt");
  const soort = soortVan(order.amount?.value);
  const t = gidsTekst(taal, soort, order.reference);
  const b = bedragen(soort);
  const zaak = "info@allesis.nl";
  const from = process.env.RESEND_FROM?.trim() || "Allesis <info@allesis.nl>";
  const klant = order.customer?.email?.trim() ?? "";
  const test = order.integration?.test ? "[TEST] " : "";
  const resend = new Resend(key);
  if (verlengd && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(klant)) {
    const { error } = await resend.emails.send({
      from, to: [klant], replyTo: zaak, subject: `${test}${t.mail}`,
      text: [t.mailTekst, `${t.regel}: ${b.ex}\n${t.btw}: ${b.btw}\n${t.totaal}: ${b.totaal}`, t.factuur, `${order.reference} · Allesis, Haarlem · KvK 52339831`].join("\n\n"),
    });
    if (error) console.error("[gids] mail naar klant mislukt", order.reference, error.message);
  }
  const { error } = await resend.emails.send({
    from, to: [zaak], ...(klant ? { replyTo: klant } : {}), subject: `${test}${soort === "prime" ? "Prime in de gids" : "Gidsvermelding"} betaald op ${gidsVan(order.reference).naam}: ${b.totaal}${verlengd ? "" : " (NIET verwerkt, kijk dit na)"}`,
    text: `Gids: ${gidsVan(order.reference).naam}\nSoort: ${t.regel}\nZaak: ${zaakInGids || "onbekend"}\nKenmerk: ${order.reference}\nOrder: ${order.orderId || order.id}\nE-mail klant: ${klant || "onbekend"}\nVerwerkt in de gids: ${verlengd ? "ja" : "nee, het kenmerk is daar onbekend"}`,
  });
  if (error) console.error("[gids] melding mislukt", order.reference, error.message);
}
