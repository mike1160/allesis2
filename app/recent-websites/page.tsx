import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { ExternalLink } from "lucide-react";
import RenJiTangSpotlight from "@/components/RenJiTangSpotlight";
import PremiumCard from "@/components/subpage/PremiumCard";
import { Reveal } from "@/components/subpage/Reveal";
import SubpageHero from "@/components/subpage/SubpageHero";
import { CASES, CASE_VOLGORDE, LOPENDE_PROJECTEN, type KlantCase } from "@/lib/klantcases";
import { pageAlternates, SITE_URL } from "@/lib/seo-config";
import { BLUR_DATA_URL } from "@/lib/image-placeholders";

export const metadata: Metadata = {
  title: "Recent gemaakte websites — SEO & AI-vindbaar",
  description:
    "Portfolio met als recentste werk Ren Ji Tang, een praktijksite met eigen AI-assistent, en de gids Belastingsupport. Allesis bouwt toekomstbestendige sites voor het MKB.",
  alternates: pageAlternates("/recent-websites"),
  openGraph: {
    images: ["/opengraph-image"],
    title: "Recent websites | Allesis",
    description: "Cases en technische aanpak — vindbaar in zoekmachines en AI.",
    url: `${SITE_URL}/recent-websites`,
    locale: "nl_NL",
    type: "website",
  },
};

const nieuw: KlantCase = CASES.belastingsupport;

// Ren Ji Tang en Belastingsupport staan hierboven al uitgelicht.
const projects = [
  ...CASE_VOLGORDE.filter((id) => id !== "renjitang" && id !== "belastingsupport").map((id) => {
    const c: KlantCase = CASES[id];
    return { title: c.naam, subtitle: `${c.branche} — ${c.plaats}`, url: c.casePagina ?? c.url, image: c.foto, description: c.omschrijving };
  }),
  {
    title: "Saved Souls Foundation",
    subtitle: "Dierenopvang Thailand",
    url: "https://www.savedsouls-foundation.com/nl",
    image: "/savedsouls-screenshot.png",
    description:
      "Non-profit in Khon Kaen, Thailand, voor geredde en gehandicapte honden. Content en structuur zijn zo opgezet dat zoekmachines en AI-tools de missie en acties correct kunnen weergeven.",
  },
];

export default function RecentWebsitesPage() {
  return (
    <>
      <SubpageHero
        eyebrow="Portfolio & cases"
        title="Recent gemaakte websites aangepast aan vindbaarheid in AI en large language models"
        subtitle="Steeds vaker zoeken mensen via AI-assistenten en grote taalmodellen. Wij bouwen en optimaliseren websites zodat ze niet alleen goed scoren in Google, maar ook correct worden weergegeven in ChatGPT, Perplexity en vergelijkbare tools. Hieronder ons nieuwste werk, de projecten waar we nu aan werken en meer recente sites."
        accentColor="#0B4FD0"
        imageSrc="/hero-portfolio.jpg"
        imageLayout="cloud"
        compact
      />

      <RenJiTangSpotlight />

      <section aria-labelledby="nieuw-titel" className="bg-white px-6 pt-12 md:px-10 md:pt-16">
        <div className="mx-auto max-w-6xl">
          <h2 id="nieuw-titel" className="font-sora text-center text-2xl font-bold text-neutral-dark">Ook nieuw opgeleverd</h2>
          <Link href={nieuw.url} target="_blank" rel="noopener noreferrer" className="group mt-10 block no-underline">
            <PremiumCard className="grid overflow-hidden !p-0 md:grid-cols-[3fr_2fr]">
              <div className="relative aspect-[16/10] w-full bg-neutral-light">
                <Image
                  src={nieuw.foto}
                  alt={`Screenshot van ${nieuw.naam}`}
                  fill
                  placeholder="blur"
                  blurDataURL={BLUR_DATA_URL}
                  className="object-cover object-top transition duration-300 group-hover:scale-[1.02]"
                  sizes="(max-width: 768px) 100vw, 690px"
                />
              </div>
              <div className="flex flex-col justify-center p-6 md:p-8">
                <h3 className="font-sora text-2xl font-bold text-neutral-dark">{nieuw.naam}</h3>
                <p className="font-lato mt-1 text-sm font-semibold" style={{ color: "#0B4FD0" }}>{`${nieuw.branche} — ${nieuw.plaats}`}</p>
                <p className="font-lato mt-3 leading-relaxed text-neutral-mid">{nieuw.omschrijving}</p>
                <span className="font-lato mt-5 inline-flex items-center gap-2 text-sm font-bold group-hover:underline" style={{ color: "#0B4FD0" }}>
                  Bezoek website <ExternalLink className="h-4 w-4" aria-hidden />
                </span>
              </div>
            </PremiumCard>
          </Link>
        </div>
      </section>

      <section id="lopend" className="scroll-mt-24 bg-white px-6 pt-12 md:px-10 md:pt-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-sora text-center text-2xl font-bold text-neutral-dark">Lopende projecten</h2>
          <p className="font-lato mx-auto mt-3 max-w-xl text-center text-neutral-mid">Hier werken we nu aan. U kunt alvast meekijken.</p>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {LOPENDE_PROJECTEN.map((p) => (
              <Link key={p.url} href={p.url} {...(p.url.startsWith("/") ? {} : { target: "_blank", rel: "noopener noreferrer" })} className="group block no-underline">
                <PremiumCard className="flex h-full flex-col overflow-hidden !p-0">
                  <div className="relative aspect-[16/10] w-full bg-neutral-light">
                    <Image
                      src={p.foto}
                      alt={`Screenshot van ${p.naam}`}
                      fill
                      loading="lazy"
                      placeholder="blur"
                      blurDataURL={BLUR_DATA_URL}
                      className="object-cover object-top transition duration-300 group-hover:scale-[1.02]"
                      sizes="(max-width: 768px) 100vw, 560px"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-sora text-xl font-bold text-neutral-dark">{p.naam}</h3>
                    <p className="font-lato mt-1 text-sm font-semibold" style={{ color: "#0B4FD0" }}>{`${p.branche} — ${p.plaats}`}</p>
                    <p className="font-lato mt-3 text-sm leading-relaxed text-neutral-mid">{p.omschrijving}</p>
                    <span className="font-lato mt-auto inline-flex items-center gap-2 pt-4 text-sm font-bold group-hover:underline" style={{ color: "#0B4FD0" }}>
                      {p.linkTekst} <ExternalLink className="h-4 w-4" aria-hidden />
                    </span>
                  </div>
                </PremiumCard>
              </Link>
            ))}
          </div>
        </div>
      </section>

      

      <Reveal className="bg-neutral-light/40 px-6 py-16 md:px-10 md:py-20">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-sora text-center text-2xl font-bold text-neutral-dark">Meer recente sites</h2>
          <div className="mt-10 flex flex-col gap-10">
            {projects.map((project) => (
              <Link
                key={project.url}
                href={project.url}
                target={project.url.startsWith("/") ? undefined : "_blank"}
                rel={project.url.startsWith("/") ? undefined : "noopener noreferrer"}
                className="group block no-underline"
              >
                <PremiumCard className="!p-0 overflow-hidden">
                  <div className="relative aspect-[16/10] w-full bg-neutral-light">
                    <Image
                      src={project.image}
                      alt={`Screenshot van ${project.title}`}
                      fill
                      loading="lazy"
                      placeholder="blur"
                      blurDataURL={BLUR_DATA_URL}
                      priority={false}
                      className="object-cover object-top transition duration-300 group-hover:scale-[1.02]"
                      sizes="(max-width: 768px) 100vw, 896px"
                    />
                  </div>
                  <div className="p-8">
                    <h3 className="font-sora text-xl font-bold text-neutral-dark">{project.title}</h3>
                    <p className="font-lato mt-1 text-sm font-semibold" style={{ color: "#0B4FD0" }}>{project.subtitle}</p>
                    <p className="font-lato mt-3 text-sm leading-relaxed text-neutral-mid">{project.description}</p>
                    <span className="font-lato mt-4 inline-flex items-center gap-2 text-sm font-bold group-hover:underline" style={{ color: "#0B4FD0" }}>
                      {project.url.startsWith("/") ? "Bekijk de case →" : <>Bezoek website <ExternalLink className="h-4 w-4" aria-hidden /></>}
                    </span>
                  </div>
                </PremiumCard>
              </Link>
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal className="bg-white px-6 py-16 md:px-10 md:py-20">
        <div className="mx-auto max-w-lg text-center">
          <p className="font-lato text-neutral-mid">Ook uw site toekomstbestendig maken voor zoekmachines én AI? Wij helpen graag.</p>
          <Link
            href="/contact"
            className="font-lato mt-8 inline-flex min-h-[52px] items-center justify-center rounded-xl px-10 font-bold text-white transition hover:opacity-90"
            style={{ backgroundColor: "#0B4FD0" }}
          >
            Neem contact op →
          </Link>
        </div>
      </Reveal>
    </>
  );
}
