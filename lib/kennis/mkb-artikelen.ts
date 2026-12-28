import type { Artikel } from "@/lib/kennis/artikelen";
import type { Foto } from "@/lib/fotos";
import { FOTOS } from "@/lib/fotos";

/**
 * Artikelen voor ondernemers (/artikelen). Eén bron voor het overzicht, de pagina's en de sitemap.
 * Regels en bedragen: stand van 28 december 2026. Pas bij wijzigingen ook de bronnen aan.
 */
export type MkbArtikel = Artikel & {
  onderwerp: string;
  foto: Foto;
  bronnen: { naam: string; url: string }[];
};

const vraagHulp = (titel: string, tekst: string) => ({
  titel,
  tekst,
  href: "/contact",
  knop: "Stel uw vraag",
  tweede: { tekst: "Alle artikelen", href: "/artikelen" },
});

export const MKB_ARTIKELEN: MkbArtikel[] = [
  {
    slug: "ai-act-website-chatbot",
    onderwerp: "AI & regels",
    foto: FOTOS.code,
    label: "AI & regels",
    metaTitel: "AI Act: wat moet uw website of chatbot nu regelen?",
    titel: "AI Act: wat moet uw website of chatbot nu regelen?",
    omschrijving: "Gebruikt u een chatbot of AI-teksten? Dit geldt nu al, dit is uitgesteld en zo regelt u het in een middag.",
    intro: "Goed nieuws: voor de meeste kleine bedrijven is de AI Act goed te overzien. Een paar dingen gelden wel nu al.",
    samenvatting: [
      "Bezoekers moeten weten dat ze met AI praten.",
      "Werken uw medewerkers met AI? Help hen om dat goed te leren.",
      "Een aantal AI-toepassingen is verboden.",
      "De zwaarste regels, voor hoog-risico-AI, zijn uitgesteld naar december 2027 en augustus 2028.",
    ],
    secties: [
      {
        id: "nu",
        titel: "Wat geldt nu al",
        blokken: [
          {
            soort: "tabel",
            bijschrift: "Verplichtingen uit de AI Act en hun ingangsdatum",
            koppen: ["Onderwerp", "Geldt sinds of vanaf", "Voor u"],
            rijen: [
              ["AI-geletterdheid", "2 februari 2025", "Neem maatregelen zodat medewerkers AI verstandig leren gebruiken"],
              ["Verboden toepassingen", "2 februari 2025", "Controleer dat u die niet gebruikt"],
              ["Transparantie", "2 augustus 2026", "Maak duidelijk wanneer iemand met AI te maken heeft"],
              ["Hoog risico, zoals AI bij werving", "2 december 2027", "Uitgesteld"],
              ["AI in gereguleerde producten", "2 augustus 2028", "Uitgesteld"],
            ],
          },
        ],
      },
      {
        id: "website",
        titel: "Checklist voor uw website",
        blokken: [
          {
            soort: "stappen",
            items: [
              "Zet bij uw chatbot in de eerste regel dat het een AI-assistent is.",
              "Bied een duidelijke weg naar een mens, bijvoorbeeld e-mail of telefoon.",
              "Markeer nagemaakte beelden, geluid of video (deepfakes) als zodanig.",
              "Laat een mens teksten over onderwerpen van algemeen belang controleren, of vermeld dat AI ze maakte.",
              "Noem in uw privacyverklaring welke AI-diensten gegevens verwerken.",
              "Schrijf op welke AI-tools uw bedrijf gebruikt en wat u met medewerkers heeft afgesproken.",
            ],
          },
          { soort: "kader", titel: "Vergeet de AVG niet", tekst: "De AI Act komt naast de AVG. Stopt u klantgegevens in een AI-dienst, dan gelden de privacyregels gewoon door." },
        ],
      },
    ],
    faq: [
      { question: "Moet ik elke tekst die AI hielp schrijven labelen?", answer: "Nee. De plicht voor tekst gaat over publicaties over zaken van algemeen belang, en vervalt als een mens de redactie en verantwoordelijkheid heeft." },
      { question: "Geldt de AI Act ook voor een eenmanszaak?", answer: "Ja, als u AI zakelijk gebruikt. Hoeveel u moet doen hangt af van wat u ermee doet." },
    ],
    bronnen: [{ naam: "AI Compliance Hub: Digital Omnibus en de nieuwe deadlines", url: "https://www.aicompliancehub.nl/kennisbank/digital-omnibus-politiek-akkoord-mei-2026" }],
    gerelateerd: [{ titel: "AVG en uw website", href: "/avg-regelgeving" }, { titel: "AI-automatisering: 7 processen", href: "/artikelen/ai-automatisering-mkb" }],
    cta: vraagHulp("Twijfelt u over uw chatbot?", "Stuur ons de link van uw website. Wij kijken praktisch met u mee."),
  },
  {
    slug: "ai-automatisering-mkb",
    onderwerp: "AI & automatisering",
    foto: FOTOS.laptop,
    label: "AI & automatisering",
    metaTitel: "AI-automatisering in het mkb: 7 processen (2027)",
    titel: "AI-automatisering in het mkb: 7 processen die uren kunnen besparen",
    omschrijving: "Zeven klussen die zich goed lenen voor automatisering, en zo rekent u uit of het voor u loont.",
    intro: "Begin niet met de techniek, maar met de klus die elke week terugkomt. Allesis bouwt zulke automatiseringen met Claude Code.",
    samenvatting: [
      "Werk dat vaak terugkomt en vaste stappen heeft, leent zich het best.",
      "Een mens controleert wat naar klanten gaat of over geld beslist.",
      "Reken eerst uit hoeveel tijd een klus nu kost.",
    ],
    secties: [
      {
        id: "processen",
        titel: "Zeven processen om mee te beginnen",
        blokken: [
          {
            soort: "tabel",
            bijschrift: "Processen die zich lenen voor automatisering",
            koppen: ["Proces", "Wat AI kan doen", "Wat u zelf blijft doen"],
            rijen: [
              ["Vragen per e-mail", "Sorteren en een conceptantwoord klaarzetten", "Nakijken en versturen"],
              ["Offertes", "Een concept maken uit de aanvraag", "Prijs en voorwaarden bepalen"],
              ["Facturen en bonnen", "Gegevens uitlezen en klaarzetten voor de boekhouding", "Afwijkingen controleren"],
              ["Afspraken", "Voorstellen, bevestigen en herinneren", "Uitzonderingen regelen"],
              ["Productteksten", "Een eerste versie schrijven", "Feiten en toon controleren"],
              ["Verslagen", "Notities omzetten in een kort verslag met actiepunten", "Controleren of het klopt"],
              ["Rapportages", "Cijfers uit verschillende bestanden samenvoegen", "Conclusies trekken"],
            ],
          },
        ],
      },
      {
        id: "rekenen",
        titel: "Loont het? Reken het zo uit",
        blokken: [
          { soort: "stappen", items: ["Tel een week lang hoeveel minuten de klus kost.", "Vermenigvuldig dat met uw uurkosten en met 46 werkweken.", "Zet daar de eenmalige bouw, het abonnement en uw controletijd tegenover."] },
          { soort: "kader", titel: "Rekenvoorbeeld", tekst: "Stel: een klus kost 3 uur per week en u rekent € 45 per uur. Dat is 3 × 45 × 46 = € 6.210 per jaar. Automatiseren haalt zelden alle tijd weg, dus reken ook eens met de helft." },
        ],
      },
      {
        id: "veilig",
        titel: "Veilig beginnen",
        blokken: [{ soort: "lijst", items: ["Geef een automatisering alleen toegang tot wat nodig is.", "Spreek af welke klantgegevens wel en niet naar een AI-dienst gaan.", "Test eerst met een klein deel en kijk elke uitkomst na."] }],
      },
    ],
    faq: [{ question: "Wat kost zo'n automatisering?", answer: "Dat hangt af van de klus en van de systemen die u al gebruikt. Vertel ons welke klus u kwijt wilt, dan kijken wij mee." }],
    bronnen: [],
    gerelateerd: [{ titel: "AI Act: wat moet u regelen?", href: "/artikelen/ai-act-website-chatbot" }, { titel: "Meer omzet zonder extra personeel", href: "/artikelen/arbeidsproductiviteit-verhogen-mkb" }],
    cta: vraagHulp("Welke klus wilt u kwijt?", "Beschrijf hem in een paar zinnen. Wij zeggen eerlijk of automatiseren zin heeft."),
  },
  {
    slug: "wet-dba-2027-zzp-inhuren",
    onderwerp: "Ondernemen 2027",
    foto: FOTOS.webdesigner,
    label: "Ondernemen 2027",
    metaTitel: "Wet DBA in 2027: zzp'ers inhuren, wat is het risico?",
    titel: "Wet DBA in 2027: wat betekent het als u zzp'ers inhuurt?",
    omschrijving: "Geen verzuimboetes in 2027, wel naheffingen en vergrijpboetes. Zo controleert u uw inhuur.",
    intro: "U mag gewoon met zzp'ers blijven werken. Zorg wel dat de samenwerking in de praktijk niet op een dienstverband lijkt.",
    samenvatting: [
      "Volgens de minister komen er ook in 2027 geen verzuimboetes.",
      "Naheffingen van loonheffingen blijven mogelijk.",
      "Bij opzet of grove schuld kan een vergrijpboete volgen.",
      "Vanaf 31 december 2026 geldt een rechtsvermoeden bij een laag uurtarief.",
    ],
    secties: [
      {
        id: "handhaving",
        titel: "Wat de Belastingdienst kan doen",
        blokken: [
          { soort: "tekst", tekst: "De controle op schijnzelfstandigheid loopt sinds 1 januari 2025. De mildere aanpak rond verzuimboetes blijft tot de nieuwe Zelfstandigenwet ingaat. Die wet wordt in 2028 verwacht." },
          { soort: "tekst", tekst: "Het rechtsvermoeden houdt in dat iemand onder de tariefgrens zich op een arbeidsovereenkomst kan beroepen. U moet dan aantonen dat die er niet is. De grens in de wet is € 36 en wordt geïndexeerd; voor 2026 rekende het kabinet op ongeveer € 38 per uur." },
        ],
      },
      {
        id: "check",
        titel: "Korte zelfcheck per opdracht",
        blokken: [
          { soort: "lijst", items: ["Is de opdracht afgebakend, met een duidelijk resultaat?", "Bepaalt de zzp'er zelf hoe en wanneer het werk gebeurt?", "Doet de zzp'er ander werk dan uw eigen personeel?", "Heeft de zzp'er meer opdrachtgevers en eigen ondernemersrisico?", "Staat het zo op papier, en gaat het in de praktijk ook zo?"] },
          { soort: "kader", titel: "Geen juridisch advies", tekst: "Alle omstandigheden samen tellen mee. Laat bij twijfel een jurist of boekhouder meekijken." },
        ],
      },
    ],
    bronnen: [
      { naam: "Salaris Vanmorgen: zachte landing verlengd", url: "https://www.salarisvanmorgen.nl/2026/12/04/handhaving-door-belastingdienst-in-2027-zachte-landing-verlengd/" },
      { naam: "Bright Professionals: inhuur en zzp in 2027", url: "https://www.bright-professionals.nl/kennisbank/inhuur-en-aanbesteden/wat-verandert-er-in-2027-voor-inhuur-en-zzp/" },
    ],
    gerelateerd: [{ titel: "Regels 2027 per branche", href: "/regels-2027" }, { titel: "Meer omzet zonder extra personeel", href: "/artikelen/arbeidsproductiviteit-verhogen-mkb" }],
    cta: vraagHulp("Nog een vraag over 2027?", "Bekijk wat er per branche verandert, of stel ons uw vraag."),
  },
  {
    slug: "arbeidsproductiviteit-verhogen-mkb",
    onderwerp: "Slimmer werken",
    foto: FOTOS.vertellen,
    label: "Slimmer werken",
    metaTitel: "Meer omzet zonder extra personeel: zo doet u dat",
    titel: "Meer omzet zonder extra personeel: hoe doet u dat?",
    omschrijving: "Vier stappen om handwerk te verminderen, zonder grote investering.",
    intro: "Meer omzet hoeft niet te beginnen met een vacature. Vaak zit er tijd verstopt in dubbel werk.",
    samenvatting: ["Meet eerst waar de tijd heen gaat.", "Schrappen komt vóór automatiseren.", "Laat klanten zelf doen wat ze graag zelf doen, zoals boeken en betalen."],
    secties: [
      {
        id: "stappen",
        titel: "Vier stappen",
        blokken: [{ soort: "stappen", items: ["Meet: noteer een week lang welke klussen terugkomen en hoe lang ze duren.", "Schrap: wat niemand mist, hoeft niet sneller.", "Vereenvoudig: één plek voor klantgegevens, vaste sjablonen, heldere prijzen.", "Automatiseer: pas als de klus eenvoudig is."] }],
      },
      {
        id: "voorbeelden",
        titel: "Ideeën per soort werk",
        blokken: [
          {
            soort: "tabel",
            bijschrift: "Van handwerk naar slimmer werken",
            koppen: ["Nu", "Slimmer"],
            rijen: [
              ["Afspraken per telefoon plannen", "Online boeken op uw website"],
              ["Steeds dezelfde vragen beantwoorden", "Een duidelijke vragenpagina"],
              ["Gegevens overtypen uit e-mail", "Een formulier dat alles meteen goed vraagt"],
              ["Achter betalingen aan", "Vooraf of direct online betalen"],
            ],
          },
          { soort: "kader", titel: "Kijk ook naar uw prijs", tekst: "Minder uren helpt uw marge alleen als u die tijd gebruikt voor werk dat geld oplevert." },
        ],
      },
    ],
    bronnen: [],
    gerelateerd: [{ titel: "AI-automatisering: 7 processen", href: "/artikelen/ai-automatisering-mkb" }, { titel: "Webdesign bij Allesis", href: "/webdesign" }],
    cta: vraagHulp("Online boeken of betalen?", "Vertel wat u nu met de hand doet. Wij denken mee."),
  },
  {
    slug: "fossiele-auto-van-de-zaak-2027",
    onderwerp: "Ondernemen 2027",
    foto: FOTOS.haarlem,
    label: "Ondernemen 2027",
    metaTitel: "Fossiele auto van de zaak in 2027: de 12%-heffing",
    titel: "Fossiele auto van de zaak in 2027: wat kost de 12%-heffing?",
    omschrijving: "Vanaf 2027 betaalt de werkgever 12% extra over fossiele auto's van de zaak. Met overgangsregeling en rekenvoorbeeld.",
    intro: "Stelt u een auto met CO₂-uitstoot beschikbaar aan personeel? Dan is het goed om te weten wanneer de nieuwe heffing voor u geldt.",
    samenvatting: [
      "12% per jaar over de cataloguswaarde, inclusief btw en bpm.",
      "De werkgever betaalt en mag dit niet doorrekenen aan de werknemer.",
      "Ook woon-werkverkeer telt als privégebruik.",
      "Auto's die vóór 2027 al ter beschikking stonden, vallen er pas vanaf 2031 onder.",
    ],
    secties: [
      {
        id: "wie",
        titel: "Wel of niet",
        blokken: [
          {
            soort: "tabel",
            bijschrift: "Voor welke auto's de heffing geldt",
            koppen: ["Situatie", "Heffing?"],
            rijen: [
              ["Benzine, diesel, lpg of (plug-in) hybride, ook privé gebruikt", "Ja"],
              ["Volledig elektrisch of waterstof", "Nee"],
              ["Alleen zakelijk gebruikt, geen woon-werkverkeer", "Nee"],
              ["Eigen auto van een eenmanszaak", "Nee"],
              ["Dga met een fossiele auto van de eigen bv", "Kan eronder vallen"],
              ["Huur- of vervangauto tot 14 dagen per maand", "Nee"],
              ["Al vóór 1 januari 2027 aan een werknemer gegeven", "Pas vanaf 1 januari 2031"],
            ],
          },
          { soort: "tekst", tekst: "Alleen bestellen of een leasecontract tekenen in 2026 is niet genoeg voor de overgangsregeling: de auto moet echt vóór 2027 ter beschikking zijn gesteld." },
        ],
      },
      {
        id: "rekenen",
        titel: "Rekenvoorbeeld",
        blokken: [{ soort: "kader", titel: "Auto van € 50.000", tekst: "12% van € 50.000 is € 6.000 per jaar, ofwel € 500 per belaste maand, bovenop uw andere autokosten." }],
      },
    ],
    bronnen: [{ naam: "Friesland Lease: pseudo-eindheffing vanaf 2027", url: "https://www.frieslandlease.nl/oplossingen/pseudo-eindheffing-vanaf-2027/" }],
    gerelateerd: [{ titel: "Regels 2027 per branche", href: "/regels-2027" }, { titel: "Wet DBA in 2027", href: "/artikelen/wet-dba-2027-zzp-inhuren" }],
    cta: vraagHulp("Meer weten over 2027?", "Bekijk onze andere artikelen of stel ons uw vraag."),
  },
];

export const vindMkbArtikel = (slug: string) => MKB_ARTIKELEN.find((a) => a.slug === slug);
