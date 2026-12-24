import { Resend } from "resend";
import { GIDS_URL } from "@/lib/gids";
import { SITE_URL } from "@/lib/seo-config";

/**
 * Meldingen van goedeacupunctuur.nl: berichten, afmeldingen en waarschuwingen over het gebruik.
 * De gids geeft alleen een geheim kenmerk door; de inhoud halen we daar zelf op. De mail gaat altijd
 * naar info@allesis.nl, dus dit adres is niet te misbruiken om anderen te mailen.
 */
const NAAR = "info@allesis.nl";
export const isKenmerk = (s: unknown): s is string => typeof s === "string" && /^[\w-]{32}$/.test(s);
export type Melding = {
  soort: "bericht" | "afmelding" | "gebruik";
  gegevens: Partial<Record<"onderwerp" | "naam" | "email" | "zaak" | "tekst" | "kop" | "slug" | "bron" | "plaats" | "website" | "telefoon" | "eigenaar", string>>;
  gemaild: string | null;
  besluit: "ja" | "nee" | null;
  gemaakt: string;
};

export async function haalMelding(id: string): Promise<Melding | null> {
  const r = await fetch(`${GIDS_URL}/api/melding?id=${id}`, { cache: "no-store", signal: AbortSignal.timeout(10000) });
  if (r.status === 404) return null;
  if (!r.ok) throw new Error(`gids antwoordde ${r.status}`);
  return (await r.json()) as Melding;
}

export async function besluitMelding(id: string, besluit: "ja" | "nee") {
  const r = await fetch(`${GIDS_URL}/api/melding`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, besluit }), cache: "no-store", signal: AbortSignal.timeout(15000) });
  if (!r.ok) throw new Error(`gids antwoordde ${r.status}`);
}

export async function mailMelding(id: string, m: Melding) {
  const key = process.env.RESEND_API_KEY?.trim();
  if (!key) throw new Error("RESEND_API_KEY ontbreekt");
  const g = m.gegevens;
  const regels = (r: [string, string | undefined][]) => r.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join("\n");
  const plat = (s = "") => s.replace(/\s+/g, " ").trim();
  const { onderwerp, tekst } = {
    bericht: () => ({ onderwerp: `Gids, ${plat(g.onderwerp) || "bericht"}: ${plat(g.naam)}`, tekst: [regels([["Naam", g.naam], ["E-mail", g.email], ["Zaak", g.zaak]]), g.tekst] }),
    afmelding: () => ({
      onderwerp: `Gids, afmelding goedkeuren: ${plat(g.zaak)}`,
      tekst: [`${g.zaak} in ${g.plaats} wil uit goedeacupunctuur.nl.`, `Bekijk en beslis:\n${SITE_URL}/gids-afmelding?id=${id}`, regels([["Van de eigenaar", g.eigenaar], ["Naam", g.naam], ["E-mail", g.email], ["Website", g.website], ["Telefoon", g.telefoon], ["Toelichting", g.tekst]]), "Zolang je niets doet, blijft de vermelding staan."],
    }),
    gebruik: () => ({ onderwerp: `Gids, let op: ${plat(g.kop)}`, tekst: [g.tekst] }),
  }[m.soort]();
  const { error } = await new Resend(key).emails.send({
    from: process.env.RESEND_FROM?.trim() || "Allesis <info@allesis.nl>", to: [NAAR], subject: onderwerp.slice(0, 160), text: tekst.filter(Boolean).join("\n\n"),
    ...(g.email && /^[^\s@,<>]+@[^\s@,<>]+\.[^\s@,<>]+$/.test(g.email) ? { replyTo: g.email } : {}),
  });
  if (error) throw new Error(error.message);
}
