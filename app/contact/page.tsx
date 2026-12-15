import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { Mail, MapPin, MessageCircle } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import OfferteForm from "@/components/OfferteForm";
import PremiumCard from "@/components/subpage/PremiumCard";
import { Reveal } from "@/components/subpage/Reveal";
import FotoAchtergrond from "@/components/FotoAchtergrond";
import { AANVRAAG_PAD, CONTACT_EMAIL, WHATSAPP_LINK } from "@/lib/contact-kanalen";
import { FOTOS } from "@/lib/fotos";
import { pageAlternates, SITE_URL } from "@/lib/seo-config";

const contactFaqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Hoe neem ik contact op met Allesis?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Stuur een WhatsApp-bericht of mail naar info@allesis.nl, of vul het formulier in op allesis.nl/contact. Contact gaat schriftelijk, niet telefonisch.",
      },
    },
    {
      "@type": "Question",
      name: "Binnen hoeveel tijd reageren jullie?",
      acceptedAnswer: { "@type": "Answer", text: "Meestal binnen één werkdag op werkdagen." },
    },
    {
      "@type": "Question",
      name: "Do you offer Thai language services?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes — websites, translation and interpretation in Thai, Dutch and English. See allesis.nl/thai.",
      },
    },
    {
      "@type": "Question",
      name: "Waar is Allesis gevestigd?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Allesis is gevestigd aan de Spaarndamseweg 103, 2025 AM Haarlem (KvK 52339831), en werkt voor klanten in heel Nederland en internationaal.",
      },
    },
  ],
};

export const metadata: Metadata = {
  title: "Contact & offerte — webdesign Haarlem",
  description:
    "Neem contact op voor webdesign, hosting, SEO, AVG of Thaise web- en vertaaldiensten. Offerte binnen één werkdag. info@allesis.nl",
  alternates: pageAlternates("/contact"),
  openGraph: {
    title: "Contact | Allesis Haarlem",
    description: "Offerte aanvragen of een vraag stellen — wij helpen u graag.",
    url: `${SITE_URL}/contact`,
    locale: "nl_NL",
    type: "website",
  },
};

function FormSkeleton() {
  return (
    <div className="font-lato min-h-[200px] rounded-2xl border border-neutral-light bg-white px-8 py-10 text-center text-neutral-mid">
      Formulier laden…
    </div>
  );
}

export default function ContactPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(contactFaqLd) }} />

      <section className="relative overflow-hidden bg-[#0b1220] px-6 pt-36 pb-20 text-white md:px-10 md:pt-44 md:pb-24">
        <FotoAchtergrond foto={FOTOS.haarlem} sterkte="midden" prioriteit />
        <div className="relative mx-auto max-w-5xl">
          <h1 className="font-sora text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">App of mail ons</h1>
          <p className="font-lato mt-5 max-w-xl text-lg leading-relaxed text-white/85">
            Wij werken vanuit Haarlem en reageren binnen één werkdag. Alles gaat schriftelijk, zodat u het rustig kunt nalezen.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="font-lato inline-flex min-h-[52px] items-center gap-2 rounded-xl bg-white px-7 font-bold text-[#0b1220] transition hover:bg-white/90">
              <MessageCircle className="h-5 w-5" aria-hidden /> WhatsApp
            </a>
            <a href={`mailto:${CONTACT_EMAIL}`} className="font-lato inline-flex min-h-[52px] items-center gap-2 rounded-xl border border-white/50 px-7 font-bold text-white transition hover:border-white">
              <Mail className="h-5 w-5" aria-hidden /> {CONTACT_EMAIL}
            </a>
          </div>
        </div>
      </section>

      <Reveal className="bg-white px-6 py-16 md:px-10 md:py-20">
        <div className="mx-auto max-w-3xl">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <PremiumCard className="!p-6">
              <div
                className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl"
                style={{ backgroundColor: "#EAF3DE", color: "#3B6D11" }}
              >
                <Mail className="h-5 w-5" strokeWidth={1.75} aria-hidden />
              </div>
              <div className="font-lato text-xs font-bold uppercase tracking-wider text-neutral-mid">E-mail</div>
              <a
                href="mailto:info@allesis.nl"
                className="font-sora mt-1 inline-block text-sm font-semibold hover:underline"
                style={{ color: "#3B6D11" }}
              >
                info@allesis.nl
              </a>
            </PremiumCard>
            <PremiumCard className="!p-6">
              <div
                className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl"
                style={{ backgroundColor: "#EAF3DE", color: "#3B6D11" }}
              >
                <MapPin className="h-5 w-5" strokeWidth={1.75} aria-hidden />
              </div>
              <div className="font-lato text-xs font-bold uppercase tracking-wider text-neutral-mid">Locatie</div>
              <span className="font-sora mt-1 block text-sm font-semibold text-neutral-dark">
                Spaarndamseweg 103
                <br />
                2025 AM Haarlem
              </span>
              <span className="font-lato mt-1 block text-xs text-neutral-mid">KvK 52339831</span>
            </PremiumCard>
          </div>

          <p className="font-lato mt-8 rounded-2xl bg-[#EAF3DE] p-6 text-neutral-dark">
            Wilt u een gratis website bij hosting?{" "}
            <Link href={AANVRAAG_PAD} className="font-bold text-primary underline">Geef uw wensen, eerste teksten en foto&apos;s door</Link>.
          </p>

          <section id="offerte" className="mt-14 scroll-mt-28">
            <h2 className="font-sora text-xl font-bold text-neutral-dark">Offerte aanvragen</h2>
            <div className="mt-4">
              <Suspense fallback={<FormSkeleton />}>
                <OfferteForm />
              </Suspense>
            </div>
          </section>

          <section id="contact-form" className="mt-14 scroll-mt-28">
            <h2 className="font-sora text-xl font-bold text-neutral-dark">Algemeen contact</h2>
            <div className="mt-4">
              <ContactForm />
            </div>
          </section>
        </div>
      </Reveal>
    </>
  );
}
