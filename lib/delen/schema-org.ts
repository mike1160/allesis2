import type { Bijdrage } from "@/lib/delen/opslag";
import { padVan } from "@/lib/delen/soorten";
import { themaVan } from "@/lib/delen/themas";
import { ORGANIZATION_ID } from "@/lib/json-ld";
import { SITE_URL } from "@/lib/seo-config";

/** Auteur zoals hij ook op de pagina staat: zonder naam, of het team. */
const auteur = (b: Bijdrage) => (b.herkomst === "team" ? { "@type": "Organization", "@id": ORGANIZATION_ID, name: "Allesis", url: SITE_URL } : { "@type": "Person", name: "Anonieme deler" });

const teller = (b: Bijdrage) => (b.aantal_hielp > 0 ? { interactionStatistic: { "@type": "InteractionCounter", interactionType: "https://schema.org/LikeAction", userInteractionCount: b.aantal_hielp } } : {});

export function kruimels(items: [string, string][]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: ([["Home", "/"], ["Delen", "/delen"], ...items] as [string, string][]).map(([name, pad], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${SITE_URL}${pad === "/" ? "" : pad}` })),
  };
}

export function bijdrageSchema(b: Bijdrage) {
  const url = `${SITE_URL}${padVan(b)}`;
  return {
    "@type": "DiscussionForumPosting",
    "@id": `${url}#bijdrage`,
    url, mainEntityOfPage: url,
    headline: b.titel,
    text: b.tekst,
    datePublished: b.gepubliceerd_op,
    inLanguage: "nl",
    author: auteur(b),
    publisher: { "@id": ORGANIZATION_ID },
    articleSection: themaVan(b.thema)?.naam,
    ...teller(b),
  };
}

/** QAPage mag alleen als er minstens één antwoord zichtbaar is. */
export function vraagSchema(v: Bijdrage, antwoorden: Bijdrage[]) {
  if (!antwoorden.length) return null;
  const url = `${SITE_URL}${padVan(v)}`;
  return {
    "@type": "QAPage",
    "@id": `${url}#vraag`,
    mainEntity: {
      "@type": "Question",
      name: v.titel,
      text: v.tekst || v.titel,
      answerCount: antwoorden.length,
      datePublished: v.gepubliceerd_op,
      author: auteur(v),
      inLanguage: "nl",
      suggestedAnswer: antwoorden.map((a) => ({ "@type": "Answer", text: a.tekst, url: `${url}#${a.slug}`, datePublished: a.gepubliceerd_op, upvoteCount: a.aantal_hielp, author: auteur(a) })),
    },
  };
}
