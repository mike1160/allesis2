import type { KennisArtikelProps } from "@/components/kennis/KennisArtikel";
import { BACKUPS, eersteJaarCenten, HELPDESK, HOSTING_PAKKETTEN, MAIL_PRIJS_TEKST, PARTICULIER_PAKKET } from "@/lib/hosting-pakketten";
import { GRATIS_MAX_UREN, VERHUIS_BLOKKADE_MAANDEN } from "@/lib/gratis-website";

/*
 * Antwoordpagina's op /vragen/[slug]: de vraag als kop, een direct antwoord in de eerste twee zinnen, een tabel en een FAQ.
 * Prijzen en voorwaarden komen uit lib/hosting-pakketten en lib/gratis-website.
 * TODO (Mike): de bedragen van andere aanbieders (€1.500 tot €5.000 en €25 tot €75 p/m) staan al op /gratis-website-bij-hosting
 * als "indicatief". Een bron of datum erbij maakt ze sterker.
 */
export type Vraag = Omit<KennisArtikelProps, "pad"> & { slug: string; metaTitel: string; omschrijving: string };

const [basis, zorgeloos, pro] = HOSTING_PAKKETTEN;
const euro = (n: number) => `€${n.toLocaleString("nl-NL", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}`;
const jaarEx = (p: { prijs: number }) => euro(p.prijs * 12);
const jaarIncl = (p: (typeof HOSTING_PAKKETTEN)[number]) => euro(eersteJaarCenten(p) / 100);

const CTA = {
  titel: "Wilt u weten of uw website binnen de 80 uur past?",
  tekst: "Geef uw wensen door. U krijgt binnen één werkdag antwoord via WhatsApp of e-mail en zit nergens aan vast.",
  href: "/gratis-website-bij-hosting/aanvragen",
  knop: "Geef uw wensen door",
  tweede: { tekst: "Bekijk hosting en prijzen", href: "/hosting" },
};

const VRAAG_A = { titel: "Is een gratis website bij hosting echt gratis?", href: "/vragen/is-gratis-website-bij-hosting-echt-gratis" };
const VRAAG_B = { titel: "Wat kost een website voor een zzp'er of klein bedrijf?", href: "/vragen/wat-kost-een-website-zzp-klein-bedrijf" };
const VRAAG_C = { titel: "Gratis website bij hosting of zelf laten bouwen?", href: "/vragen/gratis-website-bij-hosting-of-laten-bouwen" };
const VOORWAARDEN = { titel: "Voorwaarden gratis website (artikel 6)", href: "/voorwaarden#gratis-website-bij-hosting" };

export const VRAGEN: Vraag[] = [
  {
    slug: "is-gratis-website-bij-hosting-echt-gratis",
    label: "Vragen over gratis websites",
    metaTitel: "Is een gratis website bij hosting echt gratis?",
    omschrijving: `Het bouwen is gratis, de hosting niet. Wat u betaalt, hoe lang u vastzit (12 maanden) en wat er met de site gebeurt als u opzegt.`,
    titel: "Is een gratis website bij hosting echt gratis?",
    intro: `Het bouwen is gratis, de hosting niet. Bij Allesis betaalt u €0 voor het bouwen (tot maximaal ${GRATIS_MAX_UREN} uur werk) en ${euro(zorgeloos.prijs)} per maand exclusief btw voor de hosting, met een minimale looptijd van 12 maanden.`,
    samenvatting: [
      `Minimale uitgave: ${jaarEx(zorgeloos)} exclusief btw (${jaarIncl(zorgeloos)} inclusief btw) voor het eerste jaar.`,
      "De website hoort bij de hosting: zegt u op, dan wordt de website inactief.",
      `De eerste ${VERHUIS_BLOKKADE_MAANDEN} maanden kunt u de website niet naar een andere partij verhuizen.`,
      "Uw domeinnaam blijft altijd van u.",
    ],
    secties: [
      {
        id: "wat-betaalt-u",
        titel: "Wat is gratis en wat betaalt u?",
        blokken: [
          {
            soort: "tabel",
            bijschrift: "Wat is gratis en wat kost geld bij een gratis website van Allesis",
            koppen: ["Onderdeel", "Kosten", "Voorwaarde"],
            rijen: [
              ["Website bouwen", "€0", `Tot maximaal ${GRATIS_MAX_UREN} uur werk, bij Zorgeloos of Pro`],
              ["Hosting Zorgeloos", `${euro(zorgeloos.prijs)} per maand excl. btw`, "Minimaal 12 maanden"],
              ["Hosting Pro", `${euro(pro.prijs)} per maand excl. btw`, "Minimaal 12 maanden, mailhosting inbegrepen"],
              ["Mailhosting bij Zorgeloos", `${MAIL_PRIJS_TEKST} excl. btw`, "Alleen als u het wilt"],
              [`Werk boven ${GRATIS_MAX_UREN} uur`, "Prijs vooraf afgesproken", "Alleen na uw akkoord"],
            ],
          },
          { soort: "tekst", tekst: `Bij het pakket Basis (${euro(basis.prijs)} per maand excl. btw) zit géén gratis website. Voor particulieren geldt een ander aanbod: een thema-site, zoals een geboortesite of in memoriam, voor €${PARTICULIER_PAKKET.prijsTekst} per maand inclusief btw.` },
        ],
      },
      {
        id: "waarom",
        titel: "Waarom kan dat gratis?",
        blokken: [
          { soort: "tekst", tekst: "Omdat wij aan de hosting verdienen, niet aan het bouwen. Wij werken met een vaste werkwijze en moderne techniek, waardoor bouwen minder tijd kost. Daar staat tegenover dat u minimaal een jaar hosting afneemt." },
        ],
      },
      {
        id: "voorwaarden",
        titel: "Waar moet u op letten?",
        blokken: [
          {
            soort: "lijst",
            items: [
              "U zit minimaal 12 maanden vast. Stopt u eerder, dan blijven de resterende maanden verschuldigd.",
              "Zegt u de hosting op, dan wordt de website inactief en vervalt hij. U koopt de website dus niet.",
              `In de eerste ${VERHUIS_BLOKKADE_MAANDEN} maanden na oplevering kan de website niet worden verhuisd of overgedragen, in verband met de bouwkosten.`,
              "Aanvragen gaan op basis van acceptatie: wij kunnen een aanvraag weigeren.",
            ],
          },
          { soort: "kader", titel: "Wanneer past dit niet bij u?", tekst: "Wilt u de website vanaf de eerste dag zelf bezitten of bij een andere partij onderbrengen, dan is zelf laten bouwen een betere keuze." },
        ],
      },
    ],
    faq: [
      { question: "Krijg ik later toch een rekening voor het bouwen?", answer: `Nee, niet voor werk binnen de ${GRATIS_MAX_UREN} uur. Vraagt uw website meer werk, dan hoort u dat vooraf en beslist u zelf.` },
      { question: "Wat gebeurt er met mijn gratis website als ik opzeg?", answer: "De website wordt inactief en vervalt. Uw domeinnaam blijft van u en kunt u meenemen." },
      { question: "Moet ik een heel jaar vooruit betalen?", answer: "Nee. U kiest zelf: per jaar vooruit of per maand. De minimale looptijd is in beide gevallen 12 maanden." },
      { question: "Is een webshop ook gratis?", answer: `Ja, ook een webshop, boekingssysteem of maatwerk valt eronder, zolang het bouwen binnen ${GRATIS_MAX_UREN} uur past.` },
    ],
    gerelateerd: [VRAAG_B, VRAAG_C, { titel: "Alles over de gratis website bij hosting", href: "/gratis-website-bij-hosting" }, VOORWAARDEN],
    cta: CTA,
  },
  {
    slug: "wat-kost-een-website-zzp-klein-bedrijf",
    label: "Vragen over kosten",
    metaTitel: "Wat kost een website voor een zzp'er of klein bedrijf?",
    omschrijving: "Reken bij een webbureau op ongeveer €1.500 tot €5.000 voor het bouwen plus hosting. Bij Allesis €0 bouwkosten en hosting vanaf €20 per maand.",
    titel: "Wat kost een website voor een zzp'er of klein bedrijf?",
    intro: `Bij een webbureau betaalt u als richtlijn €1.500 tot €5.000 voor het bouwen, plus €25 tot €75 per maand voor hosting en onderhoud. Bij Allesis betaalt u €0 voor het bouwen en ${euro(zorgeloos.prijs)} per maand exclusief btw voor de hosting, minimaal 12 maanden.`,
    samenvatting: [
      "De bedragen van andere aanbieders zijn indicatief en exclusief btw; vraag altijd een offerte.",
      `Bij Allesis kost het eerste jaar ${jaarEx(zorgeloos)} exclusief btw (${jaarIncl(zorgeloos)} inclusief btw).`,
      `Gratis bouwen geldt tot maximaal ${GRATIS_MAX_UREN} uur werk.`,
      "Let niet alleen op de bouwprijs, maar ook op de kosten per maand en op wie de website bezit.",
    ],
    secties: [
      {
        id: "vergelijking",
        titel: "Kosten naast elkaar",
        blokken: [
          {
            soort: "tabel",
            bijschrift: "Kosten van een website via een webbureau en via Allesis, exclusief btw",
            koppen: ["Kosten (excl. btw)", "Webbureau (indicatie)", "Allesis Zorgeloos"],
            rijen: [
              ["Website bouwen", "€1.500 tot €5.000", `€0, tot ${GRATIS_MAX_UREN} uur werk`],
              ["Hosting en onderhoud", "€25 tot €75 per maand", `${euro(zorgeloos.prijs)} per maand`],
              ["Totaal eerste jaar", "€1.800 tot €5.900", jaarEx(zorgeloos)],
              ["Looptijd", "Verschilt per bureau", "Minimaal 12 maanden"],
              ["Website van u?", "Vaak wel, vraag het na", "Nee, gekoppeld aan de hosting"],
            ],
          },
        ],
      },
      {
        id: "pakketten",
        titel: "Wat kosten de pakketten van Allesis?",
        blokken: [
          {
            soort: "tabel",
            bijschrift: "Hostingpakketten van Allesis per maand, exclusief btw",
            koppen: ["Pakket", "Per maand", "Gratis website", "Back-ups", "Hulp"],
            rijen: [
              [basis.naam, euro(basis.prijs), "Nee", BACKUPS.basis, HELPDESK.basis],
              [zorgeloos.naam, euro(zorgeloos.prijs), `Ja, tot ${GRATIS_MAX_UREN} uur`, BACKUPS.zorgeloos, HELPDESK.zorgeloos],
              [pro.naam, euro(pro.prijs), `Ja, tot ${GRATIS_MAX_UREN} uur`, BACKUPS.pro, HELPDESK.pro],
            ],
          },
          { soort: "tekst", tekst: `Zakelijke e-mail op uw eigen domein kost ${MAIL_PRIJS_TEKST} exclusief btw bij Basis en Zorgeloos, en is inbegrepen bij Pro.` },
        ],
      },
      {
        id: "wat-bepaalt-de-prijs",
        titel: "Wat bepaalt de prijs?",
        blokken: [
          {
            soort: "lijst",
            items: [
              "Het aantal pagina's en of er al teksten en foto's zijn.",
              "Extra functies, zoals een webshop, online afspraken of koppelingen.",
              "Wie het onderhoud doet: updates, back-ups en beveiliging.",
              "E-mail en domeinnaam, die vaak apart worden gerekend.",
            ],
          },
          { soort: "kader", titel: "Goed om te weten", tekst: `Bij Allesis is de website gekoppeld aan de hosting. Bij opzeggen wordt hij inactief, en de eerste ${VERHUIS_BLOKKADE_MAANDEN} maanden kan hij niet worden verhuisd.` },
        ],
      },
    ],
    faq: [
      { question: "Wat is de goedkoopste manier om als zzp'er een website te krijgen?", answer: "Zelf bouwen met een websitebouwer kost meestal het minste geld, maar wel uw eigen tijd. Wilt u het laten doen zonder bouwkosten, dan kan dat bij een aanbieder die de website bij de hosting levert, zoals Allesis." },
      { question: "Wat kost een website van Allesis per jaar?", answer: `Bij Zorgeloos ${jaarEx(zorgeloos)} per jaar exclusief btw (${jaarIncl(zorgeloos)} inclusief btw). Bij Pro ${jaarEx(pro)} per jaar exclusief btw (${jaarIncl(pro)} inclusief btw).` },
      { question: "Kan ik per maand betalen?", answer: "Ja. U betaalt de eerste maand bij het bestellen en krijgt daarna elke maand een factuur met betaallink. De minimale looptijd blijft 12 maanden." },
      { question: "Komen er kosten bij voor aanpassingen?", answer: "Bij Pro zit 1 uur kleine wijzigingen per maand inbegrepen. Voor groter werk spreken wij vooraf een prijs af." },
    ],
    gerelateerd: [VRAAG_A, VRAAG_C, { titel: "Hostingpakketten en prijzen", href: "/hosting" }, { titel: "Website voor zzp'ers", href: "/zzp" }],
    cta: CTA,
  },
  {
    slug: "gratis-website-bij-hosting-of-laten-bouwen",
    label: "Vergelijking",
    metaTitel: "Gratis website bij hosting of zelf een website laten bouwen?",
    omschrijving: "Een gratis website bij hosting is goedkoper om te starten, zelf laten bouwen geeft meer vrijheid. Een nuchtere vergelijking van kosten, eigendom en looptijd.",
    titel: "Gratis website bij hosting of zelf een website laten bouwen?",
    intro: "Kies een gratis website bij hosting als u weinig wilt uitgeven aan de start en het beheer uit handen wilt geven. Kies zelf laten bouwen als u de website wilt bezitten en hem op elk moment naar een andere partij wilt kunnen verhuizen.",
    samenvatting: [
      "Gratis bij hosting: geen bouwkosten, wel een vast bedrag per maand en minder vrijheid.",
      "Zelf laten bouwen: hogere kosten vooraf, maar de website is meestal van u.",
      `Bij Allesis: minimaal 12 maanden, tot ${GRATIS_MAX_UREN} uur bouw, en de site wordt inactief als u opzegt.`,
    ],
    secties: [
      {
        id: "vergelijking",
        titel: "De verschillen op een rij",
        blokken: [
          {
            soort: "tabel",
            bijschrift: "Gratis website bij hosting van Allesis vergeleken met zelf een website laten bouwen",
            koppen: ["", "Gratis bij hosting (Allesis)", "Zelf laten bouwen"],
            rijen: [
              ["Bouwkosten", `€0, tot ${GRATIS_MAX_UREN} uur werk`, "€1.500 tot €5.000 (indicatie, excl. btw)"],
              ["Per maand", `${euro(zorgeloos.prijs)} excl. btw`, "€25 tot €75 (indicatie, excl. btw)"],
              ["Minimale looptijd", "12 maanden", "Volgens afspraak met de bouwer"],
              ["Van wie is de website?", "Gekoppeld aan de hosting", "Meestal van u, leg het vast"],
              ["Verhuizen", `Niet in de eerste ${VERHUIS_BLOKKADE_MAANDEN} maanden`, "Meestal op elk moment"],
              ["Bij opzeggen", "Website wordt inactief", "U neemt de website mee"],
              ["Updates en beveiliging", "Inbegrepen", "Zelf regelen of apart contract"],
            ],
          },
        ],
      },
      {
        id: "gratis-past",
        titel: "Wanneer past gratis bij hosting?",
        blokken: [
          {
            soort: "lijst",
            items: [
              "U start net of wilt geen groot bedrag vooraf betalen.",
              "U wilt één aanspreekpunt voor website, hosting en beveiliging.",
              `Uw wensen passen binnen ${GRATIS_MAX_UREN} uur werk.`,
              "U vindt het geen probleem dat de website bij de hosting hoort.",
            ],
          },
        ],
      },
      {
        id: "zelf-past",
        titel: "Wanneer kunt u beter zelf laten bouwen?",
        blokken: [
          {
            soort: "lijst",
            items: [
              "U wilt de website en de code in eigendom hebben.",
              "U wilt vrij kunnen wisselen van hostingpartij.",
              "U heeft een groot project met veel maatwerk of eigen ontwikkelaars.",
              "U verwacht de website korter dan een jaar nodig te hebben.",
            ],
          },
        ],
      },
      {
        id: "kosten-twee-jaar",
        titel: "Wat betaalt u over twee jaar?",
        blokken: [
          { soort: "tekst", tekst: `Bij Allesis Zorgeloos betaalt u over 24 maanden ${euro(zorgeloos.prijs * 24)} exclusief btw. Met de indicatieve bedragen hierboven komt zelf laten bouwen over dezelfde periode uit op ongeveer €2.100 tot €6.800 exclusief btw. Daar staat tegenover dat u dan meestal eigenaar bent van de website.` },
        ],
      },
    ],
    faq: [
      { question: "Kan ik een gratis website later overnemen?", answer: `De eerste ${VERHUIS_BLOKKADE_MAANDEN} maanden na oplevering niet, in verband met de bouwkosten. Wilt u daarna verhuizen, overleg dan vooraf met ons: zonder hosting bij Allesis wordt de website inactief.` },
      { question: "Ben ik mijn domeinnaam kwijt als ik opzeg?", answer: "Nee. Uw domeinnaam blijft altijd van u, ook als u de hosting opzegt." },
      { question: "Is een gratis website een standaardsjabloon?", answer: "Bij Allesis niet. Wij ontwerpen de website voor uw bedrijf en u ziet hem eerst; pas na uw akkoord gaat hij live." },
      { question: "Kan ik mijn bestaande website laten overzetten?", answer: "Ja. Wij kunnen een bestaande website, bijvoorbeeld in WordPress of Wix, opnieuw bouwen en overzetten naar onze hosting." },
    ],
    gerelateerd: [VRAAG_A, VRAAG_B, { titel: "Overstappen van WordPress of Wix", href: "/migratie-aanvragen" }, VOORWAARDEN],
    cta: CTA,
  },
];

export const vindVraag = (slug: string) => VRAGEN.find((v) => v.slug === slug);
