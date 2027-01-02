/** Opgeleverde websites: één bron voor homepage, portfolio en branchepagina's. */
export type KlantCase = {
  naam: string;
  branche: string;
  plaats: string;
  url: string;
  foto: string;
  omschrijving: string;
  /** Interne pagina met de volledige case. */
  casePagina?: string;
};

export const CASES = {
  belastingsupport: {
    naam: "Belastingsupport",
    branche: "Online gids",
    plaats: "Nederland en België",
    url: "https://belastingsupport.nl/",
    foto: "/klanten/belastingsupport-2027.webp",
    omschrijving:
      "Gids voor belastingadviseurs, boekhouders en accountants, in het Nederlands, Vlaams en Frans. Bezoekers zoeken op hun woonplaats of op een kaart in 3D, lezen uitleg over aangifte en btw en spelen bon of geen bon.",
  },
  sdklimaat: {
    naam: "SD Klimaattechniek",
    branche: "Cv, warmtepomp, airco & ventilatie",
    plaats: "Zwanenburg",
    url: "https://www.sd-klimaattechniek.nl/",
    foto: "/klanten/sdklimaattechniek.webp",
    omschrijving:
      "Website voor een installatiebedrijf met pagina's per dienst en plaats, een storingswijzer, offerte aanvragen met foto's en bewegende uitleg van cv, warmtepomp en airco.",
  },
  natureofthings: {
    naam: "Studio Nature of Things",
    branche: "Botanische kunst & webshop",
    plaats: "Amsterdam",
    url: "https://natureofthings.nl/",
    foto: "/klanten/natureofthings.webp",
    omschrijving:
      "Tweetalige portfoliosite (Engels en Nederlands) met webshop voor een kunststudio die werkt met gedroogde bloemen en planten. Met overzicht van werk, exposities en een journal.",
  },
  voque: {
    naam: "Voque Beauty Boutique",
    branche: "Schoonheidssalon",
    plaats: "Boesingheliede",
    url: "https://voquebeautyboutique.com/",
    foto: "/cases/voque/home.webp",
    casePagina: "/salon-website",
    omschrijving:
      "Salonwebsite met online afspraken, cadeaubonnen met QR-code, webshop met PostNL- en DHL-verzendkosten, facturen en lokale pagina's voor Haarlem, Hoofddorp en Amsterdam.",
  },
  holla: {
    naam: "Aannemersbedrijf Holla",
    branche: "Aannemer & bouwadvies",
    plaats: "Ursum",
    url: "https://aannemersbedrijfholla.nl/",
    foto: "/klanten/holla.webp",
    omschrijving:
      "Vernieuwde website voor een aannemers- en bouwadviesbedrijf dat sinds 1995 actief is. Met diensten, uitgevoerde projecten, een offerteformulier en een belknop die altijd in beeld is.",
  },
  geluk: {
    naam: "Garagebedrijf Geluk",
    branche: "Garage & APK",
    plaats: "Zwanenburg",
    url: "https://garagegeluk.nl/",
    foto: "/klanten/geluk.webp",
    omschrijving:
      "Website voor een familiegarage sinds 1955. Eigen pagina's voor APK, onderhoud, schadeherstel, airco, banden en ruitschade, zodat elke dienst apart gevonden kan worden.",
  },
  qualiphied: {
    naam: "QualiPhied",
    branche: "Administratie & belastingaangiften",
    plaats: "Alkmaar",
    url: "https://qualiphied.nl/",
    foto: "/klanten/qualiphied.webp",
    omschrijving:
      "Overzichtelijke one-pager voor een administratiekantoor: alle aangiften op een rij, een gezicht bij het kantoor en direct contact.",
  },
  shuxin: {
    naam: "Shu Xin",
    branche: "Acupunctuur & Chinese geneeskunde",
    plaats: "Haarlem",
    url: "https://shuxin.nl/",
    foto: "/klanten/shuxin.webp",
    omschrijving:
      "Praktijk voor acupunctuur en Chinese geneeskunde in Haarlem. Met behandelpagina's, prijslijst, kennisartikelen en online afspraken.",
  },
  renjitang: {
    naam: "Ren Ji Tang",
    branche: "Acupunctuur, massage & TCG",
    plaats: "'s-Hertogenbosch",
    url: "https://www.renjitang.nl/",
    foto: "/klanten/renjitang-jan2027.webp",
    omschrijving:
      "Nieuwe praktijkwebsite in het Nederlands, Engels en Chinees, met een eigen AI-assistent, online boeken, een pagina per behandeling, tarieven en uitleg over vergoeding in 2027.",
  },
  carvon: {
    naam: "Carvon",
    branche: "Caravan- en camperstalling",
    plaats: "Hoofddorp",
    url: "https://carvon.nl/",
    foto: "/klanten/carvon.webp",
    omschrijving:
      "Digitaal visitekaartje voor een stalling die volgeboekt is. Het e-mailadres verschijnt pas na een controlevraag, zodat spamrobots het niet kunnen oogsten.",
  },
} satisfies Record<string, KlantCase>;

export type CaseId = keyof typeof CASES;
/** Volgorde op de homepage en het portfolio. */
export const CASE_VOLGORDE: CaseId[] = ["belastingsupport", "sdklimaat", "natureofthings", "voque", "holla", "geluk", "qualiphied", "renjitang", "shuxin", "carvon"];

/** Projecten waar we nog aan werken: op de homepage en het portfolio, boven de opgeleverde websites hierboven. */
export type LopendProject = KlantCase & { linkTekst: string };
export const LOPENDE_PROJECTEN: LopendProject[] = [
  {
    naam: "Stuk Vuil",
    branche: "Eigen project",
    plaats: "Nederlands en Engels",
    url: "/stukvuil",
    foto: "/klanten/stukvuil.webp",
    linkTekst: "Bekijk Stuk Vuil",
    omschrijving:
      "Waar blijft alles wat u weggooit? 500 alledaagse spullen, een kijkje in de kliko en de reis van uw grote boodschap. Met bewegende tekeningen, spelletjes, echte cijfers en een knipoog.",
  },
  {
    naam: "Goede Acupunctuur",
    branche: "Online gids",
    plaats: "Nederland, België en Duitsland",
    url: "https://www.goedeacupunctuur.nl/",
    foto: "/klanten/goedeacupunctuur.webp",
    linkTekst: "Bezoek website",
    omschrijving:
      "Gids voor acupunctuur, massage, schoonheid, kappers en barbiers. Bezoekers zoeken op een kaart in 3D en zaken melden zichzelf aan. De gids staat online en groeit nog door.",
  },
  {
    naam: "KMM Services",
    branche: "Villabeheer",
    plaats: "Phuket, Thailand",
    url: "https://kmm-services.vercel.app/",
    foto: "/klanten/kmm.webp",
    linkTekst: "Bekijk de demo",
    omschrijving:
      "Nieuwe website voor een beheerder van luxe villa's, in vier talen. Met een 3D-kaart van de villa's, een opbrengstcheck voor eigenaren en actueel weer, nieuws en wisselkoersen.",
  },
  {
    naam: "Technical Pools",
    branche: "Zwembadbouw & onderhoud",
    plaats: "Phuket, Thailand",
    url: "https://technical-pools.vercel.app/en/",
    foto: "/klanten/technicalpools.webp",
    linkTekst: "Bekijk de demo",
    omschrijving:
      "Ontwerp in het Thais en Engels voor een zwembadbedrijf. De homepage is een bewegend zwembad met werkende schakelkast, en met de watertest zien bezoekers wat hun zwembad nodig heeft.",
  },
];
