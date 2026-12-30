/**
 * Unsplash-foto's voor donkere secties. Alle foto's vallen onder de gratis Unsplash-licentie
 * (geen Unsplash+). Bronvermelding volgens de Unsplash-richtlijnen: naam fotograaf + Unsplash, met link.
 */
/** `src` is een eigen foto uit /public; dan is er geen Unsplash-bronvermelding. */
export type Foto = { id: string; fotograaf: string; profiel: string; pagina: string; alt: string; src?: string };

const UTM = "utm_source=allesis&utm_medium=referral";

export const FOTOS = {
  cyber: { id: "photo-1550751827-4bd374c3f58b", fotograaf: "Adi Goldstein", profiel: "adigold1", pagina: "teal-led-panel-EUsVwEOsblE", alt: "Lichtgevend paneel met code" },
  serverruimte: { id: "photo-1558494949-ef010cbdcc31", fotograaf: "Taylor Vick", profiel: "tvick", pagina: "cable-network-M5tzZtFCOfs", alt: "Serverruimte met netwerkkabels" },
  code: { id: "photo-1542837336-d14bdf342f9b", fotograaf: "Tracy Adams", profiel: "tracycodes", pagina: "focus-photo-of-black-and-white-laptop-computer-turned-on-rA5MU4pXnWE", alt: "Laptop met code op het scherm" },
  webdesigner: { id: "photo-1573495628363-04667cedc587", fotograaf: "Christina @ wocintechchat.com", profiel: "wocintechchat", pagina: "person-using-macbook-5UHFPbvBBzY", alt: "Iemand werkt aan een website op een laptop" },
  haarlem: { id: "photo-1573397220895-960360ad2054", fotograaf: "Mark de Jong", profiel: "mrmarkdejong", pagina: "houses-beside-body-of-water-etRu8dRkxgM", alt: "Huizen aan het water in Haarlem" },
  kerst: { id: "photo-1514214460829-5f081763862a", fotograaf: "Benjamin Wong", profiel: "ben_wong_31", pagina: "bokeh-photography-of-yellow-lights-WoViiJWKLik", alt: "Warme kerstlichtjes" },
  laptop: { id: "photo-1548092372-0d1bd40894a3", fotograaf: "Philipp Katzenberger", profiel: "fantasyflip", pagina: "closeup-photo-of-turned-on-blue-and-white-laptop-computer-iIJrUoeRoCQ", alt: "Laptop in een donkere ruimte" },
  vuurwerk: { id: "photo-1549194400-06e6874c2fd1", fotograaf: "Kristian Løvstad", profiel: "kristian_lovstad", pagina: "fireworks-display-xplrF8WMitE", alt: "Vuurwerk boven de stad" },
  winter: { id: "photo-1547754980-3df97fed72a8", fotograaf: "Chandler Cruttenden", profiel: "chanphoto", pagina: "snow-falling-over-icy-tree-branches-w8hWTFpGtpY", alt: "Sneeuw tegen een helderblauwe lucht" },
  baby: { id: "photo-1510154221590-ff63e90a136f", fotograaf: "Omar Lopez", profiel: "omarlopez1", pagina: "person-holding-baby-feet-vTknj2OxDVg", alt: "Babyvoetjes in de handen van een ouder" },
  huis: { id: "photo-1675954762355-a66c031c420b", fotograaf: "Ries Bosch", profiel: "ries_bosch", pagina: "a-large-brick-house-with-a-black-gate-sj16pUqOoco", alt: "Bakstenen woonhuis" },
  woonkamer: { id: "photo-1633505899118-4ca6bd143043", fotograaf: "Spacejoy", profiel: "spacejoy", pagina: "a-living-room-filled-with-furniture-and-a-large-window-x3mSC1WnWhc", alt: "Lichte woonkamer met groot raam" },
  woonkamer2: { id: "photo-1656122381069-9ec666d95cf1", fotograaf: "Jake Goossen", profiel: "jakegoossen", pagina: "a-living-room-with-a-large-window-MM7nD2FjI3U", alt: "Woonkamer met groot raam" },
  interieur: { id: "photo-1763827513396-5917fc6c84f3", fotograaf: "Clay Banks", profiel: "claybanks", pagina: "cozy-living-room-with-plush-sofa-and-wooden-chest-E0pZm6b2z7A", alt: "Sfeervolle woonkamer" },
  kaars: { id: "photo-1528351655744-27cc30462816", fotograaf: "Paolo Nicolello", profiel: "paul_nic", pagina: "tea-light-on-brown-surface-KY6NHtBWJB8", alt: "Brandend waxinelichtje" },
  bloemen: { id: "photo-1557153824-70aaf758721c", fotograaf: "Mitchel Boot", profiel: "valeon", pagina: "white-flowers-blooming-PM96qlpCrPA", alt: "Witte bloesem" },
  hond: { id: "photo-1672626281486-84e5b1a7c479", fotograaf: "Makayla Lowenbach", profiel: "mlowenbach", pagina: "a-dog-laying-on-the-ground-next-to-a-chair-hfTq4T4Vd78", alt: "Hond die rustig ligt" },
  loterij: { id: "photo-1518688248740-7c31f1a945c4", fotograaf: "Dylan Nolte", profiel: "dylan_nolte", pagina: "lottery-balls-in-mixing-machine-RSsqjpezn6o", alt: "Loterijballen in een trommel" },
  vertellen: { id: "photo-1552181903-a6af3a3d159d", fotograaf: "Jessica Da Rosa", profiel: "iamdarosaa", pagina: "woman-sitting-on-the-chair-wXJViXxHP44", alt: "Iemand vertelt aan tafel een verhaal met gebarende handen" },
  bruiloft: { id: "photo-1654077284701-79369d021780", fotograaf: "Ewoud Van den Branden", profiel: "ewoet", pagina: "a-man-and-a-woman-standing-in-front-of-a-crowd-of-people-holding-sparklers-YZHAqZZc_lM", alt: "Bruidspaar tussen gasten met sterretjes" },
  feest: { id: "photo-1574482211311-45a2169db57c", fotograaf: "Matthew Buchanan", profiel: "mthwbchn", pagina: "people-under-trees-with-string-lights-Xaz9hnAl7qg", alt: "Gasten onder bomen met lichtslingers" },
  reis: { id: "photo-1772013971724-dba910c729d6", fotograaf: "Harry Le", profiel: "byharryle", pagina: "woman-with-backpack-looking-at-a-misty-mountain-valley-2bg-IGZI5Ow", alt: "Reiziger met rugzak kijkt uit over een dal" },
  hobby: {"id": "photo-1522065893269-6fd20f6d7438", "fotograaf": "Jasmin Schreiber", "profiel": "lavievagabonde", "pagina": "person-holding-blue-and-white-tread-JE4iHJE-knI", "alt": "Knutseltafel vol garen en gereedschap"},
  auto: {"id": "photo-1684406940424-3e8540af69fd", "fotograaf": "Matt Clayton", "profiel": "matt_markerstudy", "pagina": "a-vintage-car-driving-down-a-country-road-3sWy4x93qrc", "alt": "Klassieke auto op een landweg"},
  boot: {"id": "photo-1574578626147-d99f2da59045", "fotograaf": "Courtney Greene", "profiel": "greenecourtneyart", "pagina": "sail-boat-on-body-of-water-8B4lNQumDaU", "alt": "Zeilboot op het water"},
  brommer: {"id": "photo-1779053179183-23dc8982d6f4", "fotograaf": "Bernd Dittrich", "profiel": "hdbernd", "pagina": "red-vintage-motorcycle-parked-by-the-ocean-MDr_2CdhVcE", "alt": "Rode klassieke brommer aan het water"},
  motor: {"id": "photo-1588756681780-9d5859fc2ca0", "fotograaf": "Gijs Coolen", "profiel": "gijsparadijs", "pagina": "black-and-gray-motorcycle-on-road-during-daytime-CRmcBeINxtg", "alt": "Motorstuur op een slingerende weg"},
  kunst: {"id": "photo-1459908676235-d5f02a50184b", "fotograaf": "Khara Woods", "profiel": "kharaoke", "pagina": "assorted-color-paint-brush-on-brown-wooden-table-top-KR84RpMCb0w", "alt": "Kwasten en verf op een werktafel"},
  ziekte: {"id": "photo-1564020435666-f67ed5319a32", "fotograaf": "Nguyễn Tân", "profiel": "tannht", "pagina": "a-close-up-of-two-people-holding-hands-6yIJ8PY9rzs", "alt": "Twee handen die elkaar vasthouden"},
  inzameling: {"id": "photo-1532629345422-7515f3d16bb6", "fotograaf": "Katt Yukawa", "profiel": "kattyukawa", "pagina": "person-showing-both-hands-with-make-a-change-note-and-coins-K0E6E0a0R3A", "alt": "Handen met muntjes en een briefje"},
  puzzel: {"id": "photo-1519992599773-1e1d4029929d", "fotograaf": "Hendrik Morkel", "profiel": "hendrikmorkel", "pagina": "clear-and-white-compass-with-ruler-on-map-illustration--eAtOTvnkQI", "alt": "Kompas op een landkaart"},
  tocht: {"id": "photo-1735216228027-fe31c23474ce", "fotograaf": "David Dvořáček", "profiel": "dafidvor", "pagina": "a-group-of-people-riding-bikes-down-a-road-dsIyg_6406g", "alt": "Fietsers bij avondzon"},
  caravan: {"id": "photo-1563783850023-077d97825802", "fotograaf": "Stephan Widua", "profiel": "stewi", "pagina": "white-and-brown-camper-trailer-beside-tree-vdds_nsH-FE", "alt": "Caravan onder de bomen"},
  camper: {"id": "photo-1515876305430-f06edab8282a", "fotograaf": "Kevin Schmid", "profiel": "lighttouchedphotography", "pagina": "brown-van-under-the-tree-during-sunset-Mta8r0bxhbo", "alt": "Kampeerbus bij zonsondergang"},
  voetbal: {"id": "photo-1566920989005-c4c3e239c12c", "fotograaf": "Simon Godfrey", "profiel": "sgodfrey", "pagina": "yellow-soccer-ball-on-field-le2jhtu5xp0", "alt": "Voetbal op het veld"},
  tennis: {"id": "photo-1554068865-24cecd4e34b8", "fotograaf": "Moises Alex", "profiel": "arnok", "pagina": "man-playing-tennis-WqI-PbYugn4", "alt": "Tennisser op een gravelbaan"},
  wandelen: {"id": "photo-1627545987039-1a9ab41214d8", "fotograaf": "Lukas Allspach", "profiel": "dank_g", "pagina": "people-walking-on-dirt-road-between-trees-during-daytime-uTEUQ2b5iI4", "alt": "Wandelaars op een bospad"},
  hardlopen: {"id": "photo-1667781838690-5f32ea0ccea6", "fotograaf": "Tong Su", "profiel": "tongsu", "pagina": "a-group-of-people-running-1xx1hq2RJts", "alt": "Benen van een groep hardlopers"},
  vissen: {"id": "photo-1505850557988-b858c0aec076", "fotograaf": "Clark Young", "profiel": "cbyoung", "pagina": "person-holding-fishing-reel-PTWiAcYnkWw", "alt": "Hengel met molen aan de waterkant"},
  tuin: {"id": "photo-1624668430039-0175a0fbf006", "fotograaf": "Zoe Richardson", "profiel": "farmsteadphoto", "pagina": "harvest-basket-with-tomatoes-and-vegetables-hmoDcZnB7uw", "alt": "Oogstmand vol groenten"},
  koor: {"id": "photo-1772419186911-c85e91aa6514", "fotograaf": "AMONWAT DUMKRUT", "profiel": "amonwatdumkrut", "pagina": "two-women-singing-on-stage-with-a-band-fsYJKj5PL5o", "alt": "Zangers op een podium"},
  game: {"id": "photo-1612287230202-1ff1d85d1bdf", "fotograaf": "Javier Martínez", "profiel": "cjdante", "pagina": "game-controller-in-neon-light-hUD0PUczwJQ", "alt": "Gamecontroller in neonlicht"},
  carnaval: {"id": "photo-1513151233558-d860c5398176", "fotograaf": "Jason Leung", "profiel": "ninjason", "pagina": "selective-focus-photography-of-multicolored-confetti-lot-Xaanw0s0pMk", "alt": "Gekleurde confetti"},
  reunie: {"id": "photo-1527529482837-4698179dc6ce", "fotograaf": "Al Elmes", "profiel": "alelmes", "pagina": "people-raising-wine-glass-in-selective-focus-photography-ULHxWq8reao", "alt": "Gasten proosten aan tafel"},
  verbouw: {"id": "photo-1567361808960-dec9cb578182", "fotograaf": "Louis Hansel", "profiel": "louishansel", "pagina": "assorted-type-carpentry-tools-on-brown-surface-Rf9eElW3Qxo", "alt": "Gereedschap op een werkbank"},
  pensioen: {"id": "photo-1533444273691-ebf51af8fd9c", "fotograaf": "James Hose Jr", "profiel": "jameshosejr", "pagina": "man-and-woman-sitting-on-bench-in-front-of-beach-6D58t6uZT5M", "alt": "Stel op een bankje aan zee"},
  fanclub: {"id": "photo-1429962714451-bb934ecdc4ec", "fotograaf": "Anthony DELANOIX", "profiel": "anthonydelanoix", "pagina": "person-performing-heart-hand-gesture-hzgs56Ze49s", "alt": "Publiek met handen in hartvorm bij een optreden"},
  kinderfeest: {"id": "photo-1530103862676-de8c9debad1d", "fotograaf": "Adi Goldstein", "profiel": "adigold1", "pagina": "selective-focus-photography-of-assorted-color-balloons-Hli3R6LKibo", "alt": "Gekleurde ballonnen"},
  tekeningen: {"id": "photo-1697886720515-a50d1cff4c2f", "fotograaf": "Magdalena Zofia Kmiecik", "profiel": "mkmiecik", "pagina": "a-group-of-colored-pencils-sitting-on-top-of-a-white-table-gwHcePJklxk", "alt": "Kleurpotloden op een witte tafel"},
  stenen: {"id": "photo-1587654780291-39c9404d746b", "fotograaf": "Xavi Cabrera", "profiel": "xavi_cabrera", "pagina": "yellow-red-blue-and-green-lego-blocks-kn-UmDZQDjM", "alt": "Stapel gekleurde bouwstenen"},
  schoolbord: {"id": "photo-1711062717319-393e424a3538", "fotograaf": "Aleyna Çatak", "profiel": "asoloweirdo", "pagina": "chalkboard-with-blue-chalk-sticks-iCyEPaLdPAs", "alt": "Schoolbord met krijtjes"},
} satisfies Record<string, Foto>;

export function fotoUrl(f: Foto, breedte = 1600) {
  if (f.src) return f.src;
  return `https://images.unsplash.com/${f.id}?auto=format&fit=crop&w=${breedte}&q=60`;
}
export function fotograafUrl(f: Foto) {
  return `https://unsplash.com/@${f.profiel}?${UTM}`;
}
export function fotoPaginaUrl(f: Foto) {
  return `https://unsplash.com/photos/${f.pagina}?${UTM}`;
}
