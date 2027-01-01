# Allesis Delen live zetten

Zolang `DELEN_AAN` niet op `1` staat, geeft `/delen` een 404 en blijven homepage, footer, Mijn Allesis, privacyverklaring en voorwaarden zoals ze waren. Twee dingen zijn niet aan die schakelaar gekoppeld: `robots.txt`, `llms.txt` en `ai.txt` noemen `/delen` meteen na het samenvoegen, en de dagelijkse taak in `vercel.json` draait dan al (en doet niets).

**Let op: allesis.nl draait in het Vercel-team "Allesis websites" (sffs), project `allesis2`.** Het project `allesis2-ydh2` in het team van mike1160 is een kopie die ook bij elke push bouwt. Zet variabelen dus in het eerste project.


## 1. Database

Draai in de SQL-editor van Supabase, in deze volgorde en elk één keer:

1. `supabase/migrations/20261215100000_delen_basis.sql`
2. `supabase/migrations/20261216090000_delen_reacties_mail_export.sql`

Alle tabellen beginnen met `delen_`. Bestaande tabellen veranderen niet. Maak vooraf een back-up.

## 2. Omgevingsvariabelen in Vercel

| Naam | Wat |
|---|---|
| `DELEN_AAN` | `1` om het aan te zetten. Daarna opnieuw deployen |
| `DELEN_GEHEIM` | Minstens 32 willekeurige tekens, bijvoorbeeld uit `openssl rand -base64 48`. Nooit meer wijzigen: dan werken alle intrekcodes niet meer. Bewaar een kopie in de wachtwoordkluis |
| `DELEN_MODERATIE` | `anthropic`, `openai` of `uit`. Leeg betekent: OpenAI als die sleutel er is, anders Anthropic |
| `OPENAI_API_KEY` | Alleen als je de moderatie van OpenAI wilt |
| `ANTHROPIC_API_KEY` | Voor het gesprek en eventueel de moderatie. Zonder sleutel werkt het gesprek met vaste vragen |
| `DELEN_AI_MODEL` | Optioneel. Standaard `claude-opus-5-5` |
| `CRON_SECRET` | Willekeurige tekens. Vercel stuurt die zelf mee bij de dagelijkse taak |
| `SUPABASE_SERVICE_ROLE_KEY`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Controleer of ze er staan |
| `TURNSTILE_SECRET_KEY`, `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Controleer of ze er staan |
| `RESEND_API_KEY`, `RESEND_FROM`, `BUSINESS_EMAIL`, `ADMIN_EMAIL` | Controleer of ze er staan. Seintjes over een gemelde bijdrage gaan naar `BUSINESS_EMAIL` |

Stel bij Anthropic en OpenAI een maandlimiet in.

## 3. Vóór het aanzetten

- [ ] Jurist leest de privacytekst, de voorwaarden (`components/delen/Juridisch.tsx`), de vinkjes (`lib/delen/toestemming.ts`) en de DPIA
- [ ] Verwerkersovereenkomsten en de open punten in `DPIA-sjabloon.md`
- [ ] Afspraak wie elke werkdag de wachtrij leest, en wat die doet bij een zorgelijke tekst
- [ ] 100 tot 200 echte teksten van het team, via Beheer, tabblad Team. Alleen eigen ervaringen, niets laten verzinnen door AI
- [ ] Geen dataset leveren voordat er een licentieovereenkomst met de afnemer ligt

## 4. Eerst proberen

Zet de variabelen eerst alleen bij Preview, met een aparte Supabase-database. Controleer daar wat lokaal niet kon: echte AI-vragen en moderatie, Turnstile, mail, inspreken op een iPhone en een Android-telefoon, en de kaart delen vanaf een telefoon.

## 5. Dagelijks gebruik

- Beheer: `/admin/delen`, met het beheeradres en 2FA.
- Elke ochtend (07:00 of 08:00 Nederlandse tijd) wist een taak wat verlopen is. De dagelijkse mail over de wachtrij is sinds 1 januari 2027 uit, omdat het project op pauze staat. Nieuwe inzendingen zie je alleen in het beheer.
- Themamail: aan het begin van de maand zelf versturen in het tabblad Themamail. Er gaat niets vanzelf uit.
- Trekt iemand iets in dat al geleverd is, dan staat het nummer bij de export. Geef dat door aan de afnemer.

## Uitzetten

Haal `DELEN_AAN` weg en deploy opnieuw. De gegevens blijven staan, maar let op: bezoekers kunnen dan ook hun tekst niet meer intrekken. Laat `/delen/mijn` dus bij voorkeur bereikbaar of handel verzoeken per mail af.

## Lokaal proberen

`node tests/hulp/proefomgeving.mjs 3160` start de site met een lege database in het geheugen. Er gaat niets naar buiten; mails verschijnen in de terminal en AI-antwoorden zijn vast ingesteld.
