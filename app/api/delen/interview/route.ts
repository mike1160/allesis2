import { controleerBeurten, gesprekAan, GesprekSchema, nieuwTicket, schrijfTekst, ticketGeldig, volgendeVraag } from "@/lib/delen/gesprek";
import { teVaak } from "@/lib/delen/limiet";
import { json, leesInvoer, mis, ROBOT, TE_VAAK } from "@/lib/delen/route";
import { validateTurnstile } from "@/lib/validate-turnstile";

export const maxDuration = 60;

/** Het gesprek. We bewaren en loggen geen vragen of antwoorden: de browser stuurt ze elke keer mee en houdt ze zelf vast. */
export async function POST(request: Request) {
  const { data, antwoord } = await leesInvoer(request, GesprekSchema);
  if (antwoord) return antwoord;
  if (!gesprekAan()) return mis("De AI-hulp staat nu uit. Je kunt wel verder met onze vaste vragen.", 503, { reden: "uit" });
  if (teVaak(request, "gesprek", 60)) return mis(TE_VAAK, 429);

  if (data.actie === "start") {
    if (!(await validateTurnstile(data.turnstileToken ?? ""))) return mis(ROBOT, 400, { reden: "robot" });
    return json({ ok: true, ticket: nieuwTicket() });
  }
  if (!ticketGeldig(data.ticket)) return mis("Dit gesprek is verlopen. Je kunt verder met onze vaste vragen.", 401, { reden: "uit" });
  const fout = controleerBeurten(data.beurten);
  if (fout) return mis(fout.melding, 422, { reden: fout.reden });
  if (!data.beurten.some((b) => b.antwoord)) return mis("Beantwoord eerst een van de vragen.");
  return json({ ok: true, ...(data.actie === "vraag" ? await volgendeVraag(data.soort, data.thema, data.beurten) : await schrijfTekst(data.soort, data.thema, data.beurten)) });
}
