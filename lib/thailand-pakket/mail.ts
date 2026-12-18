import { Resend } from "resend";
import { euro, type IngOrder } from "@/lib/ing-checkout";
import { LANDEN, landNaam, leesReferentie, pakketUrl, TEKSTEN } from "./pakket";

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

/** Stuurt de koper de link naar het pakket en Allesis een melding. */
export async function stuurPakketMail(order: IngOrder) {
  const ref = order.reference ?? "";
  const b = leesReferentie(ref);
  const key = process.env.RESEND_API_KEY?.trim();
  if (!b || !key) {
    console.error("[thailand-pakket] geen mail: referentie of RESEND_API_KEY ontbreekt", ref);
    return false;
  }
  const t = TEKSTEN[b.taal];
  const p = t.post;
  const url = pakketUrl(ref);
  const bedrag = euro(order.amount?.value ?? 0);
  const test = order.integration?.test ? "[TEST] " : "";
  const zaak = process.env.BUSINESS_EMAIL || "info@allesis.nl";
  const from = process.env.RESEND_FROM?.trim() || "Allesis <info@allesis.nl>";
  const klant = order.customer?.email?.trim() ?? "";
  const resend = new Resend(key);
  const al = (s: string) => `<p style="margin:0 0 16px;color:#1f2937;font-size:16px;line-height:1.6">${esc(s)}</p>`;
  const voet = `${ref} · ${bedrag} · Allesis, Haarlem · KvK 52339831`;
  let klantOk = false;
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(klant)) {
    const { error } = await resend.emails.send({
      from, to: [klant], replyTo: zaak, subject: `${test}${p.onderwerp}`,
      html: `<div lang="${b.taal}" style="max-width:560px;margin:0 auto;padding:24px;font-family:Arial,Helvetica,sans-serif">${al(p.hallo)}${al(p.tekst)}<p style="margin:0 0 24px"><a href="${esc(url)}" style="display:inline-block;background:#0B4FD0;color:#fff;font-weight:700;font-size:16px;text-decoration:none;padding:14px 22px;border-radius:8px">${esc(p.knop)}</a></p>${al(p.bewaar)}${al(`${p.afstand} ${p.factuur}`)}${al(p.groet)}<p style="margin:24px 0 0;color:#6b7280;font-size:13px">${esc(voet)}</p></div>`,
      text: [p.hallo, p.tekst, `${p.knop}: ${url}`, p.bewaar, p.afstand, p.factuur, p.groet, voet].join("\n\n"),
    });
    if (error) console.error("[thailand-pakket] mail naar koper mislukt", ref, error.message);
    klantOk = !error;
  }
  const rijen = [
    ["Bestelnummer", ref], ["Bedrag", `${bedrag} incl. btw`], ["E-mail koper", klant || "onbekend"], ["Taal", TEKSTEN[b.taal].naamTaal],
    ["Dier", b.dier], ["Vertrekland", `${landNaam(b.land, TEKSTEN.nl)} (${LANDEN[b.land].instantie})`], ["Vertrekdatum", b.datum], ["Vervoer", b.vracht ? "vracht" : "eigen vlucht"],
    ["Mail naar koper", klantOk ? "verstuurd" : "NIET verstuurd, stuur de link zelf door"], ["Pakket", url],
  ];
  const { error } = await resend.emails.send({ from, to: [zaak], ...(klant ? { replyTo: klant } : {}), subject: `${test}Thailand-pakket verkocht: ${bedrag}`, text: rijen.map(([k, v]) => `${k}: ${v}`).join("\n") });
  if (error) console.error("[thailand-pakket] melding mislukt", ref, error.message);
  return klantOk;
}
