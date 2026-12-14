/**
 * Unsplash-foto's voor donkere secties. Alle foto's vallen onder de gratis Unsplash-licentie
 * (geen Unsplash+). Bronvermelding volgens de Unsplash-richtlijnen: naam fotograaf + Unsplash, met link.
 */
export type Foto = { id: string; fotograaf: string; profiel: string; pagina: string; alt: string };

const UTM = "utm_source=allesis&utm_medium=referral";

export const FOTOS = {
  cyber: { id: "photo-1550751827-4bd374c3f58b", fotograaf: "Adi Goldstein", profiel: "adigold1", pagina: "teal-led-panel-EUsVwEOsblE", alt: "Lichtgevend paneel met code" },
  serverruimte: { id: "photo-1558494949-ef010cbdcc31", fotograaf: "Taylor Vick", profiel: "tvick", pagina: "cable-network-M5tzZtFCOfs", alt: "Serverruimte met netwerkkabels" },
  code: { id: "photo-1542837336-d14bdf342f9b", fotograaf: "Tracy Adams", profiel: "tracycodes", pagina: "focus-photo-of-black-and-white-laptop-computer-turned-on-rA5MU4pXnWE", alt: "Laptop met code op het scherm" },
  webdesigner: { id: "photo-1573495628363-04667cedc587", fotograaf: "Christina @ wocintechchat.com", profiel: "wocintechchat", pagina: "person-using-macbook-5UHFPbvBBzY", alt: "Iemand werkt aan een website op een laptop" },
  haarlem: { id: "photo-1573397220895-960360ad2054", fotograaf: "Mark de Jong", profiel: "mrmarkdejong", pagina: "houses-beside-body-of-water-etRu8dRkxgM", alt: "Huizen aan het water in Haarlem" },
  kerst: { id: "photo-1514214460829-5f081763862a", fotograaf: "Benjamin Wong", profiel: "ben_wong_31", pagina: "bokeh-photography-of-yellow-lights-WoViiJWKLik", alt: "Warme kerstlichtjes" },
  laptop: { id: "photo-1548092372-0d1bd40894a3", fotograaf: "Philipp Katzenberger", profiel: "fantasyflip", pagina: "closeup-photo-of-turned-on-blue-and-white-laptop-computer-iIJrUoeRoCQ", alt: "Laptop in een donkere ruimte" },
} satisfies Record<string, Foto>;

export function fotoUrl(f: Foto, breedte = 1600) {
  return `https://images.unsplash.com/${f.id}?auto=format&fit=crop&w=${breedte}&q=60`;
}
export function fotograafUrl(f: Foto) {
  return `https://unsplash.com/@${f.profiel}?${UTM}`;
}
export function fotoPaginaUrl(f: Foto) {
  return `https://unsplash.com/photos/${f.pagina}?${UTM}`;
}
