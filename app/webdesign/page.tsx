import type { Metadata } from "next";
import RenJiTangSpotlight from "@/components/RenJiTangSpotlight";
import FeatureGrid from "@/components/FeatureGrid";
import FaqSection from "@/components/seo/FaqSection";
import JsonLd from "@/components/seo/JsonLd";
import SubpageHero from "@/components/subpage/SubpageHero";
import { WEBDESIGN_FAQ } from "@/lib/faq-data";
import { buildFaqPageSchema, buildServiceSchema } from "@/lib/json-ld";
import { pageAlternates, SITE_URL } from "@/lib/seo-config";

export const metadata: Metadata = {
  title: "Webdesign Haarlem — nieuwe website laten maken",
  description:
    "Professioneel webdesign voor het MKB: snel, responsive, SEO en AVG-proof. Next.js-kwaliteit, persoonlijke begeleiding. Offerte aanvragen.",
  alternates: pageAlternates("/webdesign"),
  openGraph: {
    images: ["/opengraph-image"],
    title: "Webdesign & nieuwe website | Allesis",
    description: "Moderne websites voor ondernemers — SEO, AVG en hosting onder één dak.",
    url: `${SITE_URL}/webdesign`,
    locale: "nl_NL",
    type: "website",
  },
};

const watKrijgJeFeatures = [
  {
    icon: "🎨",
    titel: "Professioneel design op maat",
    beschrijving: "Geen templates. Elk ontwerp is uniek en afgestemd op uw merk.",
    foto: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&q=70",
  },
  {
    icon: "📱",
    titel: "Mobielvriendelijk",
    beschrijving: "Perfect op telefoon, tablet én desktop. Altijd.",
    foto: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&q=70",
  },
  {
    icon: "🔍",
    titel: "SEO vanaf dag één",
    beschrijving: "Gevonden worden in Google vanaf het moment van lancering.",
    foto: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=600&q=70",
  },
  {
    icon: "🔒",
    titel: "AVG-compliant",
    beschrijving: "Privacybeleid, cookiebanner en verwerkersregister standaard inbegrepen.",
    foto: "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=600&q=70",
  },
  {
    icon: "⚡",
    titel: "Razendsnel",
    beschrijving: "Next.js geeft PageSpeed scores boven de 95. Geen trage laadtijden.",
    foto: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&q=70",
  },
  {
    icon: "🛠️",
    titel: "Helpdesk & onderhoud",
    beschrijving: "Na oplevering staan wij klaar voor updates, vragen en kleine aanpassingen.",
    foto: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&q=70",
  },
];

const integraties = [
  { emoji: "💳", naam: "Mollie betalingen" },
  { emoji: "📊", naam: "Google Analytics" },
  { emoji: "📅", naam: "Calendly afspraken" },
  { emoji: "📧", naam: "E-mail notificaties" },
  { emoji: "🗺️", naam: "Google Maps" },
  { emoji: "⭐", naam: "Google Reviews" },
  { emoji: "📱", naam: "PWA Ready" },
  { emoji: "🌍", naam: "Meertalig mogelijk" },
  { emoji: "♿", naam: "Toegankelijk (WCAG)" },
];

const serviceSchema = buildServiceSchema({
  id: `${SITE_URL}/webdesign#service`,
  name: "Webdesign & nieuwe website",
  description:
    "Professioneel webdesign voor het MKB in Haarlem: responsive websites met SEO-basis en AVG-compliance.",
  url: `${SITE_URL}/webdesign`,
});

export default function WebdesignPage() {
  return (
    <>
      <JsonLd data={[serviceSchema, buildFaqPageSchema(WEBDESIGN_FAQ)]} />

      <SubpageHero
        eyebrow="Webdesign"
        title="Nieuwe website laten maken?"
        subtitle="Allesis bouwt snelle, moderne websites voor het MKB — inclusief SEO, hosting en AVG-compliant privacybeleid."
        imageSrc="/hero-webdesign.jpg"
        accentColor="#0B4FD0"
      />

      <FeatureGrid
        titel="Wat krijgt u bij Allesis?"
        gradient="from-[rgba(17,24,39,0.35)] via-[rgba(17,24,39,0.35)] to-[rgba(17,24,39,0.35)]"
        features={watKrijgJeFeatures}
      />

      <section className="px-6 py-16 md:px-16" style={{ backgroundColor: "#f9fafb" }}>
        <div className="mx-auto max-w-6xl">
          <h2 className="font-sora mb-3 text-center text-3xl font-black text-neutral-dark md:text-4xl">
            Integraties &amp; extra&apos;s — standaard inbegrepen
          </h2>
          <p className="font-lato mb-10 text-center text-gray-500">Geen extra kosten, geen verrassingen</p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {integraties.map((item) => (
              <div
                key={item.naam}
                className="flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2.5 shadow-sm"
              >
                <span className="text-base leading-none" aria-hidden>
                  {item.emoji}
                </span>
                <span className="font-lato text-sm font-medium text-gray-700">{item.naam}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <RenJiTangSpotlight />

      <FaqSection items={WEBDESIGN_FAQ} id="webdesign-faq" />
    </>
  );
}
