# Allesis Delen: plan

Branch `allesis-delen`, gestart vanaf `origin/main` (7d567c2, 15 december 2026).

## Wat er al staat

1. Next.js 16 App Router met React 19, Tailwind v4 en framer-motion; vrijwel alles statisch, gehost op Vercel (Dublin) achter Cloudflare.
2. Huisstijl: Sora voor koppen, Lato voor tekst, groen `#3B6D11`, navy `#0b1220`, veel wit en slate.
3. Supabase met drie tabellen (`klanten`, `hosting_pakketten`, `domeinen`) en RLS per gebruiker. Er waren geen migratiebestanden, alleen `SUPABASE_SETUP.md`.
4. Inloggen met 2FA (TOTP); `/admin` vereist het beheeradres én een sessie op AAL2.
5. Formulieren lopen via Turnstile (`lib/validate-turnstile.ts`); rate limiting zit in het geheugen van het proces.
6. Mail via Resend (`lib/allesis-email.ts`); AI-teksten via de Anthropic-SDK met `claude-opus-5-5`.
7. SEO: `lib/json-ld.ts`, automatisch kruimelpad, zichtbare datums uit git, één sitemap, `robots.txt`, `llms.txt` en `ai.txt`.
8. Privacyverklaring in 9 artikelen en voorwaarden in 9 artikelen, beide in de u-vorm.
9. Strenge security headers. De microfoon staat overal uit: voor Inspreken is een uitzondering nodig.
10. Er waren geen tests. Lint gaf al 6 fouten in 4 bestaande bestanden.

## Keuze: `/delen`, niet delen.allesis.nl

| | `/delen` | delen.allesis.nl |
|---|---|---|
| Bureau-uitstraling | Laat zien wat het bureau kan bouwen | Oogt als een los product |
| SEO | Bouwt op het bestaande domein; interne links tellen mee | Start vrijwel vanaf nul |
| Juridische scheiding | Via eigen voorwaardenartikel, eigen toestemmingsversies, eigen tabellen | Sterker zichtbaar, juridisch dezelfde partij |
| Techniek | Eén codebase, één 2FA-login | Tweede project of proxyregels, aparte cookies |

We kiezen **`/delen`**. Allesis blijft in beide gevallen dezelfde verwerkingsverantwoordelijke, dus een subdomein lost juridisch weinig op. De scheiding zit in losse tabellen (`delen_…`), een eigen artikel in de voorwaarden en een eigen blok in de privacyverklaring. Het risico van `/delen` is dat dunne teksten op het bureau afstralen; daarom staat alles onder de kwaliteitsdrempel op noindex. Verhuizen naar een subdomein kan later nog met redirects.

## Bestanden

- `app/delen/…` openbare pagina's, `app/admin/delen` beheer, `app/api/delen/…` server-routes
- `components/delen/…` formulieren en knoppen
- `lib/delen/…` thema's, toestemming, PII, zorgsignalen, moderatie, kwaliteit, intrekcode, opslag, export
- `supabase/migrations/…` migraties
- `tests/delen/…` tests met Vitest; RLS wordt getest op een echte Postgres in het geheugen (PGlite)
- `docs/delen/…` plan, livegang, DPIA-sjabloon, verwerkingsregister

## Migraties

Eén tabel `delen_bijdragen` voor alle soorten (tip, verhaal, brief, wijsheid, ingesproken, vraag, antwoord). Zo lopen controle, toestemming en intrekken altijd via hetzelfde pad. Daarnaast: toestemmingen, meldingen, auditlog, exports met exportregels, geaggregeerde meting en themamail-aanmeldingen. Schrijven gaat alleen via functies die uitsluitend de service role mag aanroepen. De anonieme rol leest alleen goedgekeurde én openbare rijen, en alleen de openbare kolommen.

## Hoofdonderwerp: een huis leegruimen

Gekozen door Mike op 16 december 2026. Het staat vooraan op `/delen` en heeft vier eigen vragen (situatie, aanpak, tijd en kosten, wat nu anders), zodat verhalen onderling te vergelijken zijn. De vragen staan bij het thema in `lib/delen/themas.ts`; een ander hoofdonderwerp kiezen is daar `HOOFDTHEMA` aanpassen. De andere thema's blijven bestaan. De onderwerppagina verwijst naar de ontruimingsdienst van Allesis, met erbij dat die betaald is en losstaat van het delen.

## Aannames

- De bezoeker wordt hier met "je" aangesproken, zoals in de opdracht. De rest van de site gebruikt "u".
- Goedkeuren gebeurt altijd door een mens. De moderatie-API sorteert voor en weigert duidelijke gevallen.
- Wie geen van beide vinkjes zet, kan niet insturen: dan is er niets wat we met de tekst mogen doen.
- Tekst met een zorgsignaal of duidelijk verboden inhoud slaan we niet op; we tellen alleen dát er iets is geweigerd.
- Na intrekken wissen we de tekst. De lege rij blijft over voor de kwartaalcijfers en het exportlogboek.
- Trainingsbots van AI-bedrijven vragen we via `robots.txt` om de bijdragepagina's over te slaan; zoekbots zijn welkom. Anders zou het AI-vinkje weinig betekenen.
- Alles zit achter de schakelaar `DELEN_AAN`. Zolang die uit staat, geeft `/delen` een 404 en verandert er niets op de homepage.

## Bouwvolgorde

A (tip, toestemming, controle, publicatie, intrekken) volledig en getest → B interview → C overige routes → D haakjes → E iets terug → F reacties en doelen → G en H eerlijkheid en transparantie → I start en uitnodiging → J vindbaarheid → export, meting en juridische documenten.
