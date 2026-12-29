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
