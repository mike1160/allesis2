import type { Metadata } from "next";
import BrancheHero from "@/components/BrancheHero";
import FAQGrid from "@/components/FAQGrid";
import BrancheCTA from "@/components/BrancheCTA";
import FeatureGrid from "@/components/FeatureGrid";
import { pageAlternates, SITE_URL } from "@/lib/seo-config";

export const metadata: Metadata = {
  title: "Website voor vastgoed & makelaars",
  description:
    "Professionele websites voor vastgoed en makelaars met woningpresentatie, plattegronden, contactformulieren en lokale SEO.",
  alternates: pageAlternates("/vastgoed"),
  openGraph: {
    images: ["/opengraph-image"],
    title: "Vastgoed & makelaars | Allesis",
    description: "Presenteer panden professioneel online en genereer meer leads.",
    url: `${SITE_URL}/vastgoed`,
    locale: "nl_NL",
    type: "website",
  },
};

export default function VastgoedPage() {
  return (
    <main>
      <BrancheHero
        eyebrow="🏠 Branche · Vastgoed & makelaars"
        title="Uw panden."
        titleAccent="Online gepresenteerd."
        description="Kopers en huurders zoeken online. Een professionele website met mooie foto's, plattegronden en contactformulier maakt het verschil."
        foto="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200&q=75"
        gradient="from-stone-900 via-stone-800/80 to-stone-700/20"
      />
      <FeatureGrid
        titel="Wat zit er in uw vastgoedwebsite?"
        gradient="from-stone-900/90 via-stone-900/50 to-transparent"
        features={[
          {
            icon: "🏠",
            titel: "Woningpresentatie",
            beschrijving: "Prachtige fotogalerijen per woning of pand.",
            foto: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&q=70",
          },
          {
            icon: "📐",
            titel: "Plattegronden",
            beschrijving: "Overzichtelijke plattegronden bij elk object.",
            foto: "https://images.unsplash.com/photo-1524661135-423995f22d0b?w=600&q=70",
          },
          {
            icon: "📞",
            titel: "Direct contact",
            beschrijving: "Bezoekers nemen direct contact op via formulier of telefoon.",
            foto: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&q=70",
          },
          {
            icon: "🔍",
            titel: "Lokale SEO",
            beschrijving: 'Gevonden worden op "makelaar [stad]" in Google.',
            foto: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=600&q=70",
          },
          {
            icon: "⭐",
            titel: "Reviews & referenties",
            beschrijving: "Tevreden klanten zijn uw beste visitekaartje.",
            foto: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&q=70",
          },
          {
            icon: "🔒",
            titel: "AVG-compliant",
            beschrijving: "Privacybeleid, cookiebanner en SSL standaard inbegrepen.",
            foto: "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=600&q=70",
          },
        ]}
      />
      <FAQGrid
        gradient="from-stone-900/95 via-stone-900/80 to-stone-800/60"
        items={[
          {
            vraag: "Kan ik zelf objecten toevoegen?",
            antwoord: "Ja. Via het CMS voegt u eenvoudig nieuwe woningen, foto's en details toe.",
            foto: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&q=70",
          },
          {
            vraag: "Werkt de site ook op mobiel?",
            antwoord: "Absoluut. Kopers zoeken vaak op telefoon. Uw site is volledig mobielvriendelijk.",
            foto: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&q=70",
          },
          {
            vraag: "Is er een gratis optie?",
            antwoord: "Ja. Wij bouwen elke website gratis bij hosting Zorgeloos, tot 80 uur werk. Het eerste jaar hosting kost €99 excl. btw voor de eerste 50 aanmeldingen, daarna €20 per maand excl. btw.*",
            foto: "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=600&q=70",
          },
          {
            vraag: "Wat kost een vastgoedwebsite?",
            antwoord: "Het bouwen is gratis, tot 80 uur werk. U betaalt alleen de hosting: het eerste jaar €99 excl. btw voor de eerste 50 aanmeldingen, daarna €20 per maand excl. btw. Mailhosting €15 per jaar.",
            foto: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&q=70",
          },
        ]}
      />
      <BrancheCTA branche="vastgoed" />
    </main>
  );
}
