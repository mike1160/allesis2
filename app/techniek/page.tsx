import type { Metadata } from "next";
import KennisArtikel from "@/components/kennis/KennisArtikel";
import { pageAlternates, SITE_URL } from "@/lib/seo-config";

const PAD = "/techniek";
const TITEL = "Onze techniek, eerlijk uitgelegd: Vercel, Cloudflare, Supabase en Claude";
const OMSCHRIJVING =
  "Waar draait uw website bij Allesis? Uitleg over Vercel (datacenters in Europa en de VS), Cloudflare, Supabase in de EU, Claude AI van Anthropic en waarom wij geen PHP of WordPress gebruiken.";

export const metadata: Metadata = {
  title: "Onze techniek: Vercel, Cloudflare, Supabase, Claude AI",
  description: OMSCHRIJVING,
  alternates: pageAlternates(PAD),
  openGraph: { images: ["/opengraph-image"], title: TITEL, description: OMSCHRIJVING, url: `${SITE_URL}${PAD}`, type: "article", locale: "nl_NL" },
};

export default function TechniekPage() {
  return (
    <KennisArtikel
      pad={PAD}
      label="Techniek & transparantie"
      titel={TITEL}
      intro="U mag weten waar uw website draait en wie er met uw gegevens werkt. Daarom zetten we alle systemen die Allesis gebruikt op een rij, met wat ze doen en waarom we ervoor kiezen."
      samenvatting={[
        "Websites draaien op Vercel: een wereldwijd netwerk met datacenters in Europa, de Verenigde Staten en Azië.",
        "De servercode van allesis.nl en onze klantgegevens staan in de EU (Dublin en Ierland).",
        "Cloudflare zorgt voor DNS, DDoS-bescherming en botbescherming op formulieren.",
        "Claude, de AI van Anthropic, helpt bij website-analyses en AVG-rapporten; uw gegevens worden niet gebruikt om AI te trainen.",
        "Wij bouwen zonder PHP en WordPress-plug-ins: minder onderhoud, minder lekken.",
      ]}
      secties={[
        {
          id: "vercel",
          titel: "Vercel: hosting op een wereldwijd netwerk",
          blokken: [
            {
              soort: "tekst",
              tekst:
                "Vercel is het hostingplatform achter Next.js, gebruikt door grote merken en webwinkels wereldwijd. Uw website wordt vooraf opgebouwd en verspreid over het edge-netwerk van Vercel, met datacenters in onder meer Europa (zoals Frankfurt, Parijs, Londen en Dublin), de Verenigde Staten en Azië. Een bezoeker krijgt de pagina van het datacenter dat het dichtstbij is. Daardoor laadt uw site snel, ook bij veel bezoekers.",
            },
            {
              soort: "lijst",
              items: [
                "Automatische HTTPS-certificaten en HSTS.",
                "Ingebouwde DDoS-bescherming en een firewall op platformniveau.",
                "Elke wijziging wordt eerst apart gebouwd; gaat er iets mis, dan zetten we binnen seconden de vorige versie terug.",
                "Servercode van allesis.nl draait in de regio Dublin (EU), dicht bij onze database.",
              ],
            },
            {
              soort: "kader",
              titel: "En de Verenigde Staten?",
              tekst:
                "Vercel is een Amerikaans bedrijf en heeft ook datacenters in de VS. Vercel is aangesloten bij het EU-US Data Privacy Framework en biedt een verwerkersovereenkomst met standaardcontractbepalingen. Persoonsgegevens die via onze formulieren binnenkomen, verwerken we in de EU.",
            },
          ],
        },
        {
          id: "cloudflare",
          titel: "Cloudflare: DNS, bescherming en Turnstile",
          blokken: [
            {
              soort: "tekst",
              tekst:
                "Cloudflare beheert een van de grootste netwerken ter wereld. Wij gebruiken het voor de DNS van domeinen (het adresboek van internet), voor bescherming tegen overbelastingsaanvallen (DDoS) en voor Turnstile: een botcontrole op formulieren zonder lastige puzzels en zonder tracking-cookies.",
            },
          ],
        },
        {
          id: "supabase",
          titel: "Supabase: de database in de EU",
          blokken: [
            {
              soort: "tekst",
              tekst:
                "Klantaccounts en gegevens van het klantenpaneel staan in Supabase, een PostgreSQL-database in de regio Ierland (EU). Gegevens zijn versleuteld opgeslagen en verstuurd. Toegang loopt via regels per gebruiker (row level security): een klant ziet alleen zijn eigen gegevens. Inloggen kan met tweestapsverificatie, en voor beheer is 2FA verplicht.",
            },
          ],
        },
        {
          id: "claude",
          titel: "Claude: AI van Anthropic",
          blokken: [
            {
              soort: "tekst",
              tekst:
                "Voor een aantal analyses gebruiken we Claude, het AI-model van Anthropic. Bijvoorbeeld om de resultaten van een website-check in begrijpelijke taal uit te leggen en om AVG-rapporten op te stellen. Wij sturen alleen de gegevens mee die nodig zijn voor die analyse, zoals de openbare inhoud van een website.",
            },
            {
              soort: "lijst",
              items: [
                "Anthropic gebruikt gegevens die via de zakelijke API binnenkomen standaard niet om modellen te trainen.",
                "AI-uitkomsten zijn een hulpmiddel en geen vervanging van persoonlijk advies; daarvoor heeft u een vast aanspreekpunt bij Allesis.",
                "Wij bouwen websites ook zo dat AI-assistenten als ChatGPT, Claude, Gemini en Perplexity ze goed kunnen lezen (llms.txt en gestructureerde data).",
              ],
            },
          ],
        },
        {
          id: "overig",
          titel: "Overige partners",
          blokken: [
            {
              soort: "lijst",
              items: [
                "Next.js en React: het moderne fundament van onze websites.",
                "ING Checkout (Pay.): veilig online betalen met iDEAL en Bancontact. Wij zien of bewaren nooit uw bankgegevens.",
                "Resend: verzending van bevestigingsmails, met SPF, DKIM en DMARC ingesteld.",
                "Vercel Web Analytics: privacyvriendelijke bezoekersstatistieken zonder cookies.",
              ],
            },
          ],
        },
        {
          id: "php",
          titel: "Waarom geen PHP en WordPress?",
          blokken: [
            {
              soort: "tekst",
              tekst:
                "Veel websites draaien nog op PHP met WordPress en een stapel plug-ins. Die aanpak is verouderd: elke plug-in is extra code van een andere partij die bijgehouden moet worden, en oudere PHP-versies krijgen geen beveiligingsupdates meer. Het grootste deel van de gehackte websites wordt via zulke plug-ins binnengedrongen. Onze websites hebben geen beheerpaneel met plug-ins om aan te vallen. Dat maakt ze sneller, veiliger en goedkoper in onderhoud.",
            },
          ],
        },
      ]}
      faq={[
        {
          question: "Staat mijn website in Nederland?",
          answer:
            "Uw website wordt geserveerd vanuit het wereldwijde netwerk van Vercel, met datacenters in Europa (onder meer vlak bij Nederland), de Verenigde Staten en Azië. Nederlandse bezoekers krijgen de site uit een Europees datacenter. Onze database en servercode staan in de EU (Ierland).",
        },
        {
          question: "Is het gebruik van Amerikaanse diensten AVG-proof?",
          answer:
            "Ja, mits goed geregeld. Vercel en Cloudflare zijn aangesloten bij het EU-US Data Privacy Framework en bieden verwerkersovereenkomsten. Wij houden persoonsgegevens waar mogelijk in de EU en verwerken niet meer dan nodig.",
        },
        {
          question: "Leest AI mijn klantgegevens?",
          answer:
            "Nee. Claude krijgt alleen de gegevens die nodig zijn voor een specifieke analyse, zoals openbare website-inhoud. Klantgegevens uit uw formulieren of het klantenpaneel sturen wij niet naar AI.",
        },
      ]}
      gerelateerd={[
        { titel: "Cybersecurity bij Allesis", href: "/cybersecurity" },
        { titel: "Waarom WordPress en PHP een risico zijn", href: "/cybersecurity/wordpress-php-risico" },
        { titel: "Hosting met gratis website", href: "/hosting" },
        { titel: "Gratis beveiligingscheck", href: "/beveiligingscheck" },
        { titel: "Alle technologie per onderdeel", href: "/technologie" },
        { titel: "PHP (verouderd): waarom niet meer", href: "/technologie/php-verouderd" },
      ]}
    />
  );
}
