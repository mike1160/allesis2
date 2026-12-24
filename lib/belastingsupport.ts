import { Resend } from "resend";
import { SITE_URL } from "@/lib/seo-config";

/**
 * Meldingen van belastingsupport.nl: aanmeldingen, wijzigingen, afmeldingen en berichten.
 * De gids geeft alleen een geheim kenmerk door; de inhoud halen we op bij het vaste adres hieronder.
 * De mail gaat altijd naar info@allesis.nl, dus dit is niet te misbruiken om anderen te mailen.
 */
export const BS_URL = process.env.BELASTINGSUPPORT_URL?.trim() || "https://belastingsupport-nl.vercel.app";
const NAAR = "info@allesis.nl";
export const isKenmerk = (s: unknown): s is string => typeof s === "string" && /^[\w-]{32}$/.test(s);
export type BsMelding = {
  soort: "aanmelding" | "afmelding" | "wijziging" | "bericht" | "gebruik";
  gegevens: Partial<Record<"onderwerp" | "naam" | "email" | "zaak" | "tekst" | "kop" | "slug" | "bron" | "plaats" | "website" | "telefoon" | "register" | "eigenaar", string>>;
  gemaild: string | null;
  besluit: "ja" | "nee" | null;
  gemaakt: string;
};

export async function haalBsMelding(id: string): Promise<BsMelding | null> {
  const r = await fetch(`${BS_URL}/api/melding?id=${id}`, { cache: "no-store", signal: AbortSignal.timeout(10000) });
  if (r.status === 404) return null;
  if (!r.ok) throw new Error(`belastingsupport antwoordde ${r.status}`);
  return (await r.json()) as BsMelding;
}

export async function besluitBsMelding(id: string, besluit: "ja" | "nee") {
  const r = await fetch(`${BS_URL}/api/melding`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, besluit }), cache: "no-store", signal: AbortSignal.timeout(15000) });
  if (!r.ok) throw new Error(`belastingsupport antwoordde ${r.status}`);
}

export const bsRijen = (g: BsMelding["gegevens"]) =>
  ([["Kantoor", g.zaak], ["Plaats", g.plaats], ["Website", g.website], ["Telefoon", g.telefoon], ["Register", g.register], ["Van de eigenaar", g.eigenaar], ["Naam", g.naam], ["E-mail", g.email], ["Tekst", g.tekst]] as [string, string | undefined][]).filter(([, v]) => v);

export async function mailBsMelding(id: string, m: BsMelding) {
  const key = process.env.RESEND_API_KEY?.trim();
  if (!key) throw new Error("RESEND_API_KEY ontbreekt");
  const g = m.gegevens;
  const plat = (s = "") => s.replace(/\s+/g, " ").trim();
  const beslis = `Bekijk en beslis:\n${SITE_URL}/belastingsupport-melding?id=${id}`;
  const lijst = bsRijen(g).map(([k, v]) => `${k}: ${v}`).join("\n");
  const [onderwerp, ...tekst] = {
    aanmelding: [`nieuw kantoor goedkeuren: ${plat(g.zaak)}`, beslis, lijst, "Zolang je niets doet, staat dit kantoor niet op de site."],
    afmelding: [`afmelding goedkeuren: ${plat(g.zaak)}`, beslis, lijst, "Zolang je niets doet, blijft het kantoor staan."],
    wijziging: [`gegevens gewijzigd: ${plat(g.zaak)}`, "Een kantoor heeft zijn eigen gegevens aangepast. Je hoeft niets te doen.", lijst],
    bericht: [`${plat(g.onderwerp) || "bericht"}: ${plat(g.naam)}`, lijst],
    gebruik: [`let op: ${plat(g.kop)}`, g.tekst ?? ""],
  }[m.soort];
  const { error } = await new Resend(key).emails.send({
    from: process.env.RESEND_FROM?.trim() || "Allesis <info@allesis.nl>", to: [NAAR], subject: `Belastingsupport, ${onderwerp}`.slice(0, 160), text: tekst.filter(Boolean).join("\n\n"),
    ...(g.email && /^[^\s@,<>]+@[^\s@,<>]+\.[^\s@,<>]+$/.test(g.email) ? { replyTo: g.email } : {}),
  });
  if (error) throw new Error(error.message);
}
