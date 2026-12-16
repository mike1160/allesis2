import { z } from "zod";
import { teVaak } from "@/lib/delen/limiet";
import { beheerDb, goed } from "@/lib/delen/opslag";
import { json, leesInvoer, mis, ROBOT, STORING, TE_VAAK } from "@/lib/delen/route";
import { mailLinkKlopt, stuurBevestiging } from "@/lib/delen/themamail";
import { validateTurnstile } from "@/lib/validate-turnstile";

const Link = { id: z.uuid("Deze link is niet compleet."), s: z.string().max(80) };
const Schema = z.discriminatedUnion("actie", [
  z.object({ actie: z.literal("aanmelden"), email: z.email("Dit lijkt geen geldig e-mailadres. Kijk het nog eens na.").max(254), turnstileToken: z.string().max(4000).optional() }),
  z.object({ actie: z.literal("bevestigen"), ...Link }),
  z.object({ actie: z.literal("afmelden"), ...Link }),
]);

export async function POST(request: Request) {
  const { data, antwoord } = await leesInvoer(request, Schema, 6000);
  if (antwoord) return antwoord;
  if (teVaak(request, "themamail", 10)) return mis(TE_VAAK, 429);
  try {
    const db = beheerDb();
    if (data.actie === "aanmelden") {
      if (!(await validateTurnstile(data.turnstileToken ?? ""))) return mis(ROBOT);
      const id = goed<string | null>(await db.rpc("delen_mail_aanmelden", { p_email: data.email }));
      if (id && !(await stuurBevestiging(data.email.trim().toLowerCase(), id))) return mis("We konden de bevestigingsmail niet versturen. Probeer het later nog eens.", 503);
      return json({ ok: true }); // zelfde antwoord voor een adres dat al bekend is
    }
    if (!mailLinkKlopt(data.actie, data.id, data.s)) return mis("Deze link klopt niet. Kopieer hem nog eens helemaal uit de mail.");
    if (data.actie === "afmelden") { goed(await db.rpc("delen_mail_afmelden", { p_id: data.id })); return json({ ok: true }); }
    return goed<boolean>(await db.rpc("delen_mail_bevestigen", { p_id: data.id })) ? json({ ok: true }) : mis("Deze aanmelding is verlopen. Meld je gerust opnieuw aan.", 404);
  } catch {
    return mis(STORING, 503);
  }
}
