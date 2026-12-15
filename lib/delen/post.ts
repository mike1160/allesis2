import { Resend } from "resend";
import { SITE_URL } from "@/lib/seo-config";

const VAN = () => process.env.RESEND_FROM?.trim() || "Allesis <info@allesis.nl>";
const TEAM = () => process.env.BUSINESS_EMAIL?.trim() || "info@allesis.nl";

export async function verstuur(p: { aan: string; onderwerp: string; tekst: string; html?: string; headers?: Record<string, string> }): Promise<boolean> {
  const key = process.env.RESEND_API_KEY?.trim();
  if (!key) return false;
  try {
    const { error } = await new Resend(key).emails.send({ from: VAN(), to: p.aan, subject: p.onderwerp, text: p.tekst, html: p.html, headers: p.headers });
    if (error) console.error("[delen] mail mislukt:", error.name);
    return !error;
  } catch {
    console.error("[delen] mail mislukt: geen verbinding");
    return false;
  }
}

/** Seintje aan het team. Zonder tekst van de bijdrage of de toelichting: die staan alleen in het beheer. */
export async function meldTeam(reden: string, open: number) {
  await verstuur({
    aan: TEAM(),
    onderwerp: "Allesis Delen: melding over een bijdrage",
    tekst: `Een lezer heeft een bijdrage gemeld.\n\nReden: ${reden}\nOpen meldingen bij deze bijdrage: ${open}${open >= 3 ? " (de bijdrage is automatisch offline gehaald)" : ""}\n\nBekijken: ${SITE_URL}/admin/delen?tab=meldingen`,
  });
}

export async function wachtrijBericht(inWacht: number, meldingen: number) {
  await verstuur({
    aan: TEAM(),
    onderwerp: `Allesis Delen: ${inWacht} in de wachtrij`,
    tekst: `Wachten op beoordeling: ${inWacht}\nBijdragen met open meldingen: ${meldingen}\n\nBeoordelen: ${SITE_URL}/admin/delen`,
  });
}
