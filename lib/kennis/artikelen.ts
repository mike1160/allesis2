import type { KennisArtikelProps } from "@/components/kennis/KennisArtikel";

/**
 * Kennisartikelen over cybersecurity en techniek. Eén bron voor de pagina's, de hub, de sitemap en llms.txt.
 * Feiten bewust nuchter gehouden: geen beloftes die we niet kunnen waarmaken.
 */

export type Artikel = Omit<KennisArtikelProps, "pad"> & {
  slug: string;
  /** Korte omschrijving voor kaarten en meta description. */
  omschrijving: string;
  metaTitel: string;
};

const GERELATEERD_BASIS = [
  { titel: "Cybersecurity bij Allesis", href: "/cybersecurity" },
  { titel: "Onze techniek, eerlijk uitgelegd", href: "/techniek" },
];

export const ARTIKELEN: Artikel[] = [
  {
    slug: "website-beveiligen-checklist",
    label: "Cybersecurity · Checklist",
    metaTitel: "Website beveiligen: checklist voor het MKB (2026)",
    titel: "Website beveiligen: de checklist voor ondernemers",
    omschrijving: "Tien maatregelen die elke MKB-website nodig heeft, van HTTPS en security headers tot back-ups en 2FA.",
    intro:
      "De meeste gehackte websites worden niet gericht aangevallen. Ze worden automatisch gevonden door bots die zoeken naar bekende lekken, zwakke wachtwoorden en verouderde software. Met deze tien maatregelen bent u voor de meeste aanvallen geen makkelijk doelwit meer.",
    samenvatting: [
      "Gebruik altijd HTTPS met HSTS en moderne security headers.",
      "Vermijd verouderde plug-ins en software die u niet bijhoudt.",
      "Zet tweestapsverificatie (2FA) aan op elk beheeraccount.",
      "Maak dagelijks automatische back-ups en test of terugzetten werkt.",
      "Beveilig formulieren tegen spam en bots, en bewaar zo min mogelijk persoonsgegevens.",
    ],
    secties: [
      {
        id: "basis",
        titel: "De tien maatregelen",
        blokken: [
          {
            soort: "stappen",
            items: [
              "HTTPS overal, met een automatisch verlengd SSL-certificaat en HSTS, zodat browsers nooit terugvallen op een onversleutelde verbinding.",
              "Security headers: Content-Security-Policy, X-Frame-Options (of frame-ancestors), X-Content-Type-Options, Referrer-Policy en Permissions-Policy.",
              "Geen verouderde software: geen plug-ins of thema's die niemand bijhoudt. Minder onderdelen betekent minder lekken.",
              "Tweestapsverificatie (2FA) op elk account met beheerrechten: hosting, domein, e-mail en CMS.",
              "Sterke, unieke wachtwoorden via een wachtwoordmanager. Nooit hetzelfde wachtwoord op meerdere plekken.",
              "Dagelijkse automatische back-ups op een andere plek dan de website zelf, en af en toe een test of terugzetten werkt.",
              "Bescherming tegen bots en spam op formulieren, bijvoorbeeld met Cloudflare Turnstile in plaats van lastige puzzels.",
              "DDoS-bescherming en een web application firewall via uw hosting- of DNS-partij.",
              "E-mail beveiligen met SPF, DKIM en DMARC, zodat criminelen niet uit naam van uw domein kunnen mailen.",
              "Dataminimalisatie: bewaar alleen persoonsgegevens die u echt nodig heeft, versleuteld en met toegang op basis van rol.",
            ],
          },
          {
            soort: "kader",
            titel: "Snel zien hoe uw website ervoor staat?",
            tekst: "Met de gratis beveiligingscheck van Allesis ziet u binnen een paar seconden welke security headers ontbreken en of uw site verouderde software verraadt.",
          },
        ],
      },
      {
        id: "waarom",
        titel: "Waarom dit ook voor kleine bedrijven telt",
        blokken: [
          {
            soort: "tekst",
            tekst:
              "Een gehackte website kost u bezoekers en vertrouwen, kan door Google als onveilig worden gemarkeerd en kan zelfs malware verspreiden onder uw klanten. Lekken er persoonsgegevens uit, dan heeft u volgens de AVG meestal een meldplicht bij de Autoriteit Persoonsgegevens. Voorkomen is veel goedkoper dan herstellen.",
          },
        ],
      },
      {
        id: "allesis",
        titel: "Zo doet Allesis het standaard",
        blokken: [
          {
            soort: "lijst",
            items: [
              "Websites zonder WordPress of PHP-plug-ins, gebouwd met Next.js en React.",
              "HTTPS, HSTS en een strenge Content-Security-Policy op elke site.",
              "Hosting op het wereldwijde netwerk van Vercel met DDoS-bescherming; DNS en botbescherming via Cloudflare.",
              "Dagelijkse back-ups bij Zorgeloos en Pro, en 2FA in het klantenpaneel.",
              "Formulieren met Cloudflare Turnstile en AVG-proof cookiebanner.",
            ],
          },
        ],
      },
    ],
    faq: [
      {
        question: "Is een kleine website echt interessant voor hackers?",
        answer:
          "Ja. Aanvallen zijn grotendeels geautomatiseerd: bots scannen miljoenen sites op bekende lekken. Een kleine site met een verouderde plug-in is daardoor net zo kwetsbaar als een grote.",
      },
      {
        question: "Wat zijn security headers?",
        answer:
          "Extra instructies die uw server aan de browser meestuurt, bijvoorbeeld welke scripts mogen draaien en of uw site in een frame op een andere site mag worden getoond. Ze voorkomen hele klassen aanvallen, zoals clickjacking en cross-site scripting.",
      },
    ],
    gerelateerd: [
      { titel: "Waarom WordPress en PHP-plug-ins een risico zijn", href: "/cybersecurity/wordpress-php-risico" },
      { titel: "Tweestapsverificatie (2FA) uitgelegd", href: "/cybersecurity/tweestapsverificatie-2fa" },
      ...GERELATEERD_BASIS,
    ],
  },
  {
    slug: "wordpress-php-risico",
    label: "Cybersecurity · WordPress & PHP",
    metaTitel: "WordPress en PHP-plug-ins: waarom ze een veiligheidsrisico zijn",
    titel: "Waarom WordPress en PHP-plug-ins een veiligheidsrisico zijn",
    omschrijving: "Waarom de meeste website-hacks via plug-ins gaan, en waarom een moderne website zonder PHP minder kwetsbaar is.",
    intro:
      "WordPress draait op een groot deel van alle websites en is daardoor het populairste doelwit. Het probleem zit zelden in WordPress zelf, maar in de tientallen plug-ins en thema's van verschillende makers die samen draaien, vaak op een verouderde PHP-versie.",
    samenvatting: [
      "Het overgrote deel van de bekende WordPress-lekken zit in plug-ins en thema's, niet in de kern.",
      "Elke plug-in is extra code van een andere partij die u moet blijven bijwerken.",
      "Veel sites draaien nog op PHP-versies die geen beveiligingsupdates meer krijgen.",
      "Een moderne opzet zonder plug-ins (zoals Next.js) heeft een veel kleiner aanvalsoppervlak.",
    ],
    secties: [
      {
        id: "probleem",
        titel: "Waar het misgaat",
        blokken: [
          {
            soort: "tekst",
            tekst:
              "Een gemiddelde WordPress-site heeft al snel tien tot dertig plug-ins: voor formulieren, SEO, caching, sliders en back-ups. Elke plug-in kan een lek bevatten. Zodra zo'n lek publiek bekend is, scannen bots binnen enkele uren het internet af op sites die de update nog niet hebben geïnstalleerd.",
          },
          {
            soort: "lijst",
            items: [
              "Plug-ins die niet meer worden onderhouden, maar wel nog actief zijn.",
              "Uitgestelde updates uit angst dat de site breekt.",
              "Verouderde PHP-versies bij goedkope hosting, zonder beveiligingsupdates.",
              "Beheeraccounts zonder tweestapsverificatie, vaak met een voorspelbare login-URL (/wp-admin).",
            ],
          },
        ],
      },
      {
        id: "php",
        titel: "Is PHP verouderd?",
        blokken: [
          {
            soort: "tekst",
            tekst:
              "PHP zelf wordt nog steeds ontwikkeld, maar de manier waarop veel websites ermee draaien is verouderd: elke paginaweergave draait code op de server, met een database en plug-ins die allemaal bijgehouden moeten worden. Oudere PHP-versies krijgen na een paar jaar geen beveiligingsupdates meer, terwijl veel hostingpakketten er nog op draaien.",
          },
          {
            soort: "tekst",
            tekst:
              "Moderne websites (bijvoorbeeld met Next.js en React) worden grotendeels vooraf opgebouwd en via een wereldwijd netwerk geserveerd. Er is geen beheerpaneel met plug-ins om aan te vallen, en de server voert alleen de code uit die er bewust in zit.",
          },
        ],
      },
      {
        id: "overstappen",
        titel: "Overstappen zonder gedoe",
        blokken: [
          {
            soort: "tekst",
            tekst:
              "Allesis verhuist bestaande WordPress-, Wix- of Jimdo-sites naar een moderne opzet. Bij hosting Zorgeloos bouwen wij de nieuwe site gratis (tot 80 uur werk); u betaalt alleen de hosting.",
          },
        ],
      },
    ],
    faq: [
      {
        question: "Is WordPress onveilig?",
        answer:
          "Niet per definitie. Goed onderhouden, met weinig plug-ins en 2FA, kan WordPress veilig zijn. In de praktijk worden updates vaak overgeslagen en stapelen plug-ins zich op, en daar gaat het mis.",
      },
      {
        question: "Wat gebeurt er met mijn content als ik overstap?",
        answer: "Wij zetten teksten, afbeeldingen en belangrijke URL's over en zorgen voor doorverwijzingen, zodat u uw posities in Google behoudt.",
      },
    ],
    gerelateerd: [
      { titel: "Website beveiligen: checklist", href: "/cybersecurity/website-beveiligen-checklist" },
      { titel: "WordPress naar Next.js", href: "/wordpress-naar-nextjs" },
      ...GERELATEERD_BASIS,
    ],
  },
  {
    slug: "tweestapsverificatie-2fa",
    label: "Cybersecurity · 2FA",
    metaTitel: "Tweestapsverificatie (2FA): wat het is en hoe u het instelt",
    titel: "Tweestapsverificatie (2FA): de beste bescherming tegen gestolen wachtwoorden",
    omschrijving: "Wat 2FA is, waarom een authenticator-app veiliger is dan sms, en waar u het als ondernemer aan moet zetten.",
    intro:
      "Wachtwoorden lekken: via datalekken bij andere diensten, phishingmails of hergebruik. Met tweestapsverificatie is een gestolen wachtwoord alleen niet genoeg om in te loggen. Er is ook een code nodig van een apparaat dat u zelf in handen heeft.",
    samenvatting: [
      "2FA combineert iets wat u weet (wachtwoord) met iets wat u heeft (telefoon of sleutel).",
      "Een authenticator-app of hardwaresleutel is veiliger dan een sms-code.",
      "Zet 2FA als eerste aan op e-mail, hosting, domeinregistratie, bankieren en boekhouding.",
      "Het Allesis-klantenpaneel ondersteunt 2FA met een authenticator-app; voor beheer is het verplicht.",
    ],
    secties: [
      {
        id: "hoe",
        titel: "Hoe werkt 2FA?",
        blokken: [
          {
            soort: "tekst",
            tekst:
              "Na uw wachtwoord vraagt de dienst om een tweede bewijs. Meestal is dat een code van zes cijfers die elke 30 seconden verandert in een authenticator-app (TOTP), zoals Google Authenticator, Microsoft Authenticator of 1Password. Omdat de code op uw telefoon wordt gemaakt en snel verloopt, heeft een aanvaller met alleen uw wachtwoord er niets aan.",
          },
          {
            soort: "kader",
            titel: "Sms of app?",
            tekst:
              "Sms is beter dan niets, maar kwetsbaarder: nummers kunnen worden overgezet (SIM-swapping) en berichten onderschept. Kies waar het kan voor een authenticator-app of een hardwaresleutel (passkey).",
          },
        ],
      },
      {
        id: "waar",
        titel: "Waar zet u het als eerste aan?",
        blokken: [
          {
            soort: "stappen",
            items: [
              "Uw e-mail: wie uw mailbox heeft, kan via 'wachtwoord vergeten' bij bijna al uw andere accounts.",
              "Domeinregistratie en DNS: hiermee kan iemand uw website en e-mail omleiden.",
              "Hosting en het beheer van uw website.",
              "Zakelijk bankieren, boekhouding en betaalproviders.",
              "Social media-accounts van uw bedrijf.",
            ],
          },
        ],
      },
      {
        id: "allesis",
        titel: "2FA in het Allesis-klantenpaneel",
        blokken: [
          {
            soort: "stappen",
            items: [
              "Log in op allesis.nl/login en open het tabblad Beveiliging.",
              "Klik op '2FA instellen' en scan de QR-code met uw authenticator-app.",
              "Vul de code van zes cijfers in. Vanaf nu vragen wij die code bij elke nieuwe login.",
            ],
          },
        ],
      },
    ],
    faq: [
      {
        question: "Wat als ik mijn telefoon kwijt ben?",
        answer:
          "Neem contact op met info@allesis.nl. Na controle van uw identiteit zetten wij 2FA voor u terug, zodat u een nieuwe telefoon kunt koppelen. Bewaar de sleutel die u bij het instellen ziet op een veilige plek, bijvoorbeeld in uw wachtwoordmanager.",
      },
      {
        question: "Is 2FA verplicht bij Allesis?",
        answer: "Voor klanten raden we het sterk aan. Voor beheerders van Allesis is het verplicht.",
      },
    ],
    gerelateerd: [
      { titel: "Phishing en e-mailspoofing tegengaan", href: "/cybersecurity/phishing-spf-dkim-dmarc" },
      { titel: "Website beveiligen: checklist", href: "/cybersecurity/website-beveiligen-checklist" },
      ...GERELATEERD_BASIS,
    ],
  },
  {
    slug: "phishing-spf-dkim-dmarc",
    label: "Cybersecurity · E-mail",
    metaTitel: "Phishing tegengaan met SPF, DKIM en DMARC | uitleg voor ondernemers",
    titel: "Phishing en e-mailspoofing tegengaan met SPF, DKIM en DMARC",
    omschrijving: "Hoe criminelen uit naam van uw domein mailen, en hoe drie DNS-instellingen dat tegenhouden.",
    intro:
      "Criminelen sturen graag nepfacturen en betaalverzoeken die lijken te komen van een bedrijf dat de ontvanger kent. Zonder de juiste instellingen kan iedereen mail versturen met uw domeinnaam als afzender. SPF, DKIM en DMARC maken daar een eind aan en zorgen er ook voor dat uw echte mail minder vaak in de spam belandt.",
    samenvatting: [
      "SPF legt vast welke servers mail namens uw domein mogen versturen.",
      "DKIM zet een digitale handtekening op uw uitgaande mail.",
      "DMARC vertelt ontvangers wat ze moeten doen met mail die niet klopt, en stuurt u rapporten.",
      "Sinds 2024 eisen Gmail en Yahoo deze instellingen van bulkverzenders; ook voor kleine bedrijven verbetert het de bezorging.",
    ],
    secties: [
      {
        id: "uitleg",
        titel: "De drie instellingen in gewone taal",
        blokken: [
          {
            soort: "lijst",
            items: [
              "SPF (Sender Policy Framework): een lijst in uw DNS met de mailservers die namens u mogen mailen.",
              "DKIM (DomainKeys Identified Mail): een handtekening op elke mail, te controleren met een sleutel in uw DNS. Zo ziet de ontvanger dat de mail onderweg niet is aangepast.",
              "DMARC: de huisregel. Bijvoorbeeld: 'Klopt SPF of DKIM niet, zet de mail dan in quarantaine.' Plus een rapportage-adres, zodat u ziet wie uit uw naam mailt.",
            ],
          },
        ],
      },
      {
        id: "phishing",
        titel: "Herkennen van phishing",
        blokken: [
          {
            soort: "lijst",
            items: [
              "Onverwachte haast: 'betaal vandaag', 'uw account wordt geblokkeerd'.",
              "Een gewijzigd IBAN-nummer in een factuur of mail. Bel altijd even na via een bekend nummer.",
              "Links die net anders zijn dan de echte website. Ga liever zelf naar de site.",
              "Bijlagen die u om 'macro's inschakelen' vragen.",
            ],
          },
        ],
      },
      {
        id: "allesis",
        titel: "Bij Allesis geregeld",
        blokken: [
          {
            soort: "tekst",
            tekst:
              "Neemt u mailhosting bij Allesis (€15 per jaar, bij Pro inbegrepen), dan stellen wij SPF, DKIM en DMARC voor u in en controleren we of alles goed staat.",
          },
        ],
      },
    ],
    faq: [
      {
        question: "Kan ik zien of mijn domein SPF, DKIM en DMARC heeft?",
        answer: "Ja, via een DNS-controletool of door ons te mailen. Wij kijken het gratis voor u na.",
      },
    ],
    gerelateerd: [
      { titel: "Tweestapsverificatie (2FA) uitgelegd", href: "/cybersecurity/tweestapsverificatie-2fa" },
      { titel: "Datalek? Zo handelt u volgens de AVG", href: "/cybersecurity/datalek-melden" },
      ...GERELATEERD_BASIS,
    ],
  },
  {
    slug: "datalek-melden",
    label: "Cybersecurity · AVG",
    metaTitel: "Datalek? Zo handelt u volgens de AVG (stappenplan)",
    titel: "Datalek? Zo handelt u volgens de AVG",
    omschrijving: "Stappenplan bij een datalek: wat is een datalek, wanneer meldt u het bij de Autoriteit Persoonsgegevens en hoe snel.",
    intro:
      "Een datalek is niet alleen een hack. Ook een verloren laptop, een mail naar de verkeerde ontvanger of een database die per ongeluk openbaar staat, telt mee. De AVG verplicht u om een datalek met risico voor de betrokkenen binnen 72 uur te melden bij de Autoriteit Persoonsgegevens.",
    samenvatting: [
      "Een datalek is elke inbreuk waarbij persoonsgegevens verloren gaan of bij onbevoegden terechtkomen.",
      "Meld een datalek met risico voor mensen binnen 72 uur na ontdekking bij de Autoriteit Persoonsgegevens.",
      "Bij een hoog risico informeert u ook de betrokkenen zelf.",
      "Leg elk datalek vast in uw eigen register, ook als u het niet hoeft te melden.",
    ],
    secties: [
      {
        id: "stappen",
        titel: "Stappenplan",
        blokken: [
          {
            soort: "stappen",
            items: [
              "Stop het lek: wachtwoorden wijzigen, toegang intrekken, systemen afsluiten of de openbare instelling terugdraaien.",
              "Breng in kaart welke gegevens het betreft, van hoeveel mensen en sinds wanneer.",
              "Beoordeel het risico voor de betrokkenen (bijvoorbeeld identiteitsfraude, financiële schade, gevoelige gegevens).",
              "Meld het binnen 72 uur bij de Autoriteit Persoonsgegevens als er een risico is voor de betrokkenen.",
              "Informeer bij een hoog risico ook de betrokkenen, in duidelijke taal en met advies wat zij kunnen doen.",
              "Leg het datalek, de gevolgen en de genomen maatregelen vast in uw datalekkenregister.",
              "Neem maatregelen om herhaling te voorkomen, zoals 2FA, beperkte toegangsrechten en versleuteling.",
            ],
          },
          {
            soort: "kader",
            titel: "Twijfelt u?",
            tekst: "Neem contact op met Allesis. Wij helpen u het lek te dichten, het risico in te schatten en de melding voor te bereiden.",
          },
        ],
      },
      {
        id: "voorkomen",
        titel: "Datalekken voorkomen",
        blokken: [
          {
            soort: "lijst",
            items: [
              "Bewaar alleen gegevens die u nodig heeft en verwijder ze daarna.",
              "Zet databases nooit open voor iedereen: gebruik toegangsregels per gebruiker (row level security).",
              "Gebruik 2FA op elk account met toegang tot klantgegevens.",
              "Versleutel laptops en telefoons en gebruik een wachtwoordmanager.",
            ],
          },
        ],
      },
    ],
    faq: [
      {
        question: "Moet ik elk datalek melden?",
        answer:
          "Nee. U meldt een datalek bij de Autoriteit Persoonsgegevens als het waarschijnlijk een risico oplevert voor de rechten en vrijheden van de betrokkenen. Elk datalek legt u wel vast in uw eigen register.",
      },
    ],
    gerelateerd: [
      { titel: "Datalek: wie is verantwoordelijk?", href: "/datalek" },
      { titel: "AVG & privacy bij Allesis", href: "/avg" },
      { titel: "Gratis AVG-check", href: "/avg-check" },
      ...GERELATEERD_BASIS,
    ],
  },
  {
    slug: "responsible-disclosure",
    label: "Cybersecurity · Melden",
    metaTitel: "Responsible disclosure: kwetsbaarheid melden bij Allesis",
    titel: "Responsible disclosure: een kwetsbaarheid melden",
    omschrijving: "Heeft u een beveiligingsprobleem gevonden op allesis.nl of een website die wij beheren? Zo meldt u het verantwoord.",
    intro:
      "Wij vinden de beveiliging van onze systemen en die van onze klanten belangrijk. Heeft u toch een kwetsbaarheid gevonden, dan horen we dat graag. We werken met u samen om het probleem snel op te lossen.",
    samenvatting: [
      "Meld kwetsbaarheden aan info@allesis.nl met een duidelijke omschrijving.",
      "Wij reageren binnen 2 werkdagen en houden u op de hoogte.",
      "Wij doen geen aangifte als u zich aan deze regels houdt.",
    ],
    secties: [
      {
        id: "regels",
        titel: "Wat wij van u vragen",
        blokken: [
          {
            soort: "lijst",
            items: [
              "Mail uw bevindingen zo snel mogelijk naar info@allesis.nl.",
              "Maak geen misbruik van het lek: download, wijzig of verwijder geen gegevens van anderen dan strikt nodig om het lek aan te tonen.",
              "Deel het probleem niet met anderen totdat het is opgelost.",
              "Gebruik geen social engineering, DDoS-aanvallen of fysieke toegang.",
            ],
          },
        ],
      },
      {
        id: "toezegging",
        titel: "Wat wij u beloven",
        blokken: [
          {
            soort: "lijst",
            items: [
              "Wij reageren binnen 2 werkdagen met een eerste beoordeling.",
              "Wij behandelen uw melding vertrouwelijk.",
              "Wij doen geen aangifte als u zich aan de regels hierboven houdt.",
              "Als u wilt, noemen we uw naam als ontdekker zodra het probleem is opgelost.",
            ],
          },
          { soort: "tekst", tekst: "Technisch contact staat ook in ons security.txt-bestand: https://allesis.nl/.well-known/security.txt." },
        ],
      },
    ],
    gerelateerd: GERELATEERD_BASIS,
  },
];

export function vindArtikel(slug: string) {
  return ARTIKELEN.find((a) => a.slug === slug);
}
