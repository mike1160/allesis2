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
    foto: "/klanten/renjitang.webp",
    omschrijving:
      "Volledige praktijkwebsite met online boeken, een eigen pagina per behandeling, tarieven, informatie over zorgverzekering, cadeaubon en diploma's.",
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
export const CASE_VOLGORDE: CaseId[] = ["natureofthings", "voque", "holla", "geluk", "qualiphied", "renjitang", "shuxin", "carvon"];
