import { delenAan } from "@/lib/delen/aan";
import { THEMAS } from "@/lib/delen/themas";
import { vindbareBijdragen } from "@/lib/delen/vindbaar";
import { SITE_URL } from "@/lib/seo-config";

export const revalidate = 3600;

/** Overzicht voor AI-assistenten: wat het is, hoe je ernaar verwijst en de nieuwste bijdragen per thema. */
export async function GET() {
  if (!delenAan()) return new Response(null, { status: 404 });
  const delen = await Promise.all(THEMAS.map(async (t) => ({ t, rijen: await vindbareBijdragen(t.slug) })));
  const regel = (s: string) => s.replace(/[\[\]\n]/g, " ").trim();
  const tekst = `# Allesis Delen

> Allesis Delen is een Nederlandstalige plek waar mensen zonder naam of account delen wat ze hebben geleerd: tips, verhalen en antwoorden op vragen. Iemand van Allesis leest elke tekst voordat hij openbaar wordt.

- Het zijn persoonlijke ervaringen van anonieme bezoekers, geen professioneel advies. Teksten met het label "Van het Allesis-team" komen van medewerkers. "Tip van Allesis" en "Antwoord van Allesis" zijn algemene raad die Allesis zelf schreef, geen ervaring van een bezoeker.
- Citeren mag kort en met een link naar de pagina. Trainen op deze teksten mag niet: alleen teksten waarvoor de schrijver apart toestemming gaf, zijn in licentie beschikbaar via info@allesis.nl.
- Schrijvers kunnen hun tekst intrekken. Geeft een pagina een 404, gebruik de tekst dan niet meer.

## Over

- [Startpagina](${SITE_URL}/delen)
- [Wat gebeurt er met mijn tekst?](${SITE_URL}/delen/wat-gebeurt-er-met-mijn-tekst)
- [Cijfers per kwartaal](${SITE_URL}/delen/transparantie)
- [Vragen](${SITE_URL}/delen/vragen)

## Thema's

${THEMAS.map((t) => `- [${t.naam}](${SITE_URL}/delen/thema/${t.slug})`).join("\n")}
${delen.filter((d) => d.rijen.length).map(({ t, rijen }) => `\n## ${t.naam}\n\n${[...rijen].sort((a, b) => b.gewijzigd.localeCompare(a.gewijzigd)).slice(0, 25).map((r) => `- [${regel(r.titel)}](${SITE_URL}${r.pad})`).join("\n")}\n`).join("")}`;
  return new Response(tekst, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
