import { klopt, teken } from "@/lib/delen/code";
import { verstuur } from "@/lib/delen/post";
import type { Thema } from "@/lib/delen/themas";
import { SITE_URL } from "@/lib/seo-config";

type Doel = "bevestigen" | "afmelden";
export const mailLink = (doel: Doel, id: string) => `${SITE_URL}/delen/themamail?doel=${doel}&id=${id}&s=${teken("themamail", `${doel}:${id}`)}`;
export const mailLinkKlopt = (doel: Doel, id: string, s: string) => klopt("themamail", `${doel}:${id}`, s);

export const stuurBevestiging = (aan: string, id: string) =>
  verstuur({
    aan, onderwerp: "Bevestig je aanmelding voor de themamail",
    tekst: `Hoi,\n\nJe (of iemand anders) vulde dit adres in voor de maandelijkse themamail van Allesis Delen.\n\nKlopt dat? Bevestig het hier:\n${mailLink("bevestigen", id)}\n\nWas jij dit niet, dan hoef je niets te doen. Zonder bevestiging wissen we je adres na een week.\n\nAllesis`,
  });

const html = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** De mail van deze maand. Bevat alleen eigen tekst van Allesis, geen bijdragen van bezoekers: een mail kun je niet intrekken. */
export function themaMail(t: Thema, id: string) {
  const deel = `${SITE_URL}/delen/tip?thema=${t.slug}`, lees = `${SITE_URL}/delen/thema/${t.slug}`, uit = mailLink("afmelden", id);
  return {
    onderwerp: t.vraag,
    tekst: `${t.vraag}\n\n${t.inleiding.join("\n\n")}\n\nDeel een tip, een minuut is genoeg:\n${deel}\n\nLees wat anderen schreven:\n${lees}\n\nAllesis, Haarlem\nGeen themamail meer? Meld je af: ${uit}\n`,
    html: `<!doctype html><html lang="nl"><body style="margin:0;background:#fff;color:#0b1220;font-family:Helvetica,Arial,sans-serif"><div style="max-width:560px;margin:0 auto;padding:32px 20px;font-size:17px;line-height:1.6"><h1 style="font-size:28px;line-height:1.2;margin:0 0 20px">${html(t.vraag)}</h1>${t.inleiding.map((p) => `<p style="margin:0 0 16px">${html(p)}</p>`).join("")}<p style="margin:28px 0"><a href="${deel}" style="display:inline-block;background:#3B6D11;color:#fff;padding:14px 24px;border-radius:10px;text-decoration:none;font-weight:bold">Deel een tip</a></p><p style="margin:0 0 32px"><a href="${lees}" style="color:#2C520C">Lees wat anderen schreven</a></p><p style="margin:0;border-top:1px solid #ddd;padding-top:16px;font-size:14px;color:#475569">Allesis, Haarlem. Je krijgt dit omdat je je aanmeldde op allesis.nl/delen. <a href="${uit}" style="color:#475569">Afmelden</a></p></div></body></html>`,
  };
}
