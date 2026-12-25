import type { RegelBranche } from "@/lib/regels-2027";
import { VERTAALDE_TALEN, type VertaaldeTaal } from "@/lib/toneel-teksten";

/** Adressen van de regelpagina's. Los van de teksten, zodat de browser die niet hoeft te laden. */
type Slug = RegelBranche["slug"];
export const DEMO_URL = "https://allesis-demos.vercel.app";
/** Meest dringend eerst. */
export const VOLGORDE: Slug[] = ["zonnepanelen", "uitzendbureau", "schoonmaak", "transport", "kinderopvang", "rijschool"];

const PAD: Record<VertaaldeTaal, { hub: string; slug: Record<Slug, string> }> = {
  en: { hub: "rules-2027", slug: { zonnepanelen: "solar-panels", uitzendbureau: "temp-agency", schoonmaak: "cleaning", transport: "transport", kinderopvang: "childcare", rijschool: "driving-school" } },
  de: { hub: "regeln-2027", slug: { zonnepanelen: "solaranlagen", uitzendbureau: "zeitarbeit", schoonmaak: "reinigung", transport: "transport", kinderopvang: "kinderbetreuung", rijschool: "fahrschule" } },
  fr: { hub: "regles-2027", slug: { zonnepanelen: "panneaux-solaires", uitzendbureau: "interim", schoonmaak: "nettoyage", transport: "transport", kinderopvang: "garde-enfants", rijschool: "auto-ecole" } },
  th: { hub: "rules-2027", slug: { zonnepanelen: "solar-panels", uitzendbureau: "temp-agency", schoonmaak: "cleaning", transport: "transport", kinderopvang: "childcare", rijschool: "driving-school" } },
};
export function regelPad(taal: VertaaldeTaal | "nl", slug?: Slug) {
  const basis = taal === "nl" ? "/regels-2027" : `/${taal}/${PAD[taal].hub}`;
  return slug ? `${basis}/${taal === "nl" ? slug : PAD[taal].slug[slug]}` : basis;
}
export const slugUitPad = (taal: VertaaldeTaal, deel: string) => VOLGORDE.find((s) => PAD[taal].slug[s] === deel);
export const regelParams = (taal: VertaaldeTaal) => VOLGORDE.map((s) => ({ branche: PAD[taal].slug[s] }));
export function regelTalen(slug?: Slug) {
  const b = "https://allesis.nl", nl = b + regelPad("nl", slug);
  return { nl, ...Object.fromEntries(VERTAALDE_TALEN.map((t) => [t, b + regelPad(t, slug)])), "x-default": nl };
}

/** Deze voorbeeldsites bestaan alleen in het Nederlands. */
const ALLEEN_NL: Slug[] = ["uitzendbureau", "schoonmaak", "rijschool"];
const NB: Record<VertaaldeTaal, string> = { en: " (in Dutch)", de: " (Niederländisch)", fr: " (en néerlandais)", th: " (ภาษาดัตช์)" };
/** Link naar de voorbeeldsite, met een aanduiding als die niet in de gekozen taal bestaat. */
export function demoLink(taal: VertaaldeTaal | "nl", slug: Slug) {
  const nl = taal === "nl" || ALLEEN_NL.includes(slug);
  return { href: `${DEMO_URL}/${slug}/${nl ? "" : `?taal=${taal}`}`, nb: nl && taal !== "nl" ? NB[taal] : "" };
}
