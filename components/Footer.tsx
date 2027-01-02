import Image from "next/image";
import Link from "next/link";
import TechIcon from "@/components/TechIcon";
import CookieKnop from "@/components/CookieKnop";
import { GROEP_LABEL, techPerGroep, type TechGroep } from "@/lib/technologie";
import { delenAan } from "@/lib/delen/aan";
import { BLUR_DATA_URL } from "@/lib/image-placeholders";

const TECH_GROEPEN: TechGroep[] = ["gebouwd", "ai", "standaard"];

const branchLinks: [string, string][] = [
  ["Horeca", "/horeca"],
  ["Beauty", "/beauty"],
  ["Bouw", "/bouw"],
  ["Zorg & coaches", "/zorg"],
  ["ZZP'ers", "/zzp"],
  ["Non-profit", "/non-profit"],
  ["Webshops", "/webshop"],
  ["Tandartsen", "/tandarts"],
  ["Vastgoed", "/vastgoed"],
  ["Sport", "/sport"],
  ["Advocaten", "/advocaat"],
  ["Uitvaart", "/uitvaart"],
  ["Binnenvaart & rederijen", "/binnenvaart"],
  ["Havens", "/havens"],
  ["Alle branches →", "/branches"],
  ["Thaise ondernemers", "/thai"],
  ["Phuket & Thailand · ไทย 🇹🇭", "/th"],
  ["Verhuizen naar Thailand met huisdier", "/verhuizen-naar-thailand"],
];

const dienstLinks: [string, string][] = [
  ["Webdesign", "/webdesign"],
  ["App-ontwerp & distributie", "/app-ontwerp"],
  ["WordPress migratie", "/wordpress-naar-nextjs"],
  ["Migratie aanvragen", "/migratie-aanvragen"],
  ["Hosting", "/hosting"],
  ["Gratis website bij hosting", "/gratis-website-bij-hosting"],
  ["Vragen over de gratis website", "/vragen"],
  ["Voor thuis: thema-sites", "/particulier"],
  ["Bouw uw site in 1 minuut", "/website-bouwer"],
  ["ZZP-tariefcheck 2027", "/zzp-tariefcheck"],
  ["Voorbeeld: meertalige menukaart", "/voorbeeld/menukaart"],
  ["SEO", "/seo"],
  ["Domeinen", "/domeinen"],
  ["Vertaling", "/vertaling"],
  ["Thaise webdiensten", "/thai"],
  ["VaarApp", "/vaarapp"],
  ["WaiAir", "/waiair"],
  ["Stuk Vuil", "/stukvuil"],
  ["Regels 2027 per branche", "/regels-2027"],
  ["Artikelen", "/artikelen"],
];

const avgLinks: [string, string][] = [
  ["Cybersecurity", "/cybersecurity"],
  ["Gratis beveiligingscheck", "/beveiligingscheck"],
  ["Onze techniek", "/techniek"],
  ["AVG-compliance", "/avg"],
  ["AVG Regelgeving", "/avg-regelgeving"],
  ["AVG Boetes", "/avg-boetes"],
  ["Gratis AVG Check", "/avg-check"],
  ["Disclaimer", "/disclaimer"],
  ["Privacyverklaring", "/privacy"],
  ["Voorwaarden*", "/voorwaarden"],
  ["Mijn Allesis (inloggen)", "/login"],
  ["Dienst opzeggen", "/opzeggen"],
];

const bottomLinks: [string, string][] = [
  ["Privacyverklaring", "/privacy"],
  ["Disclaimer", "/disclaimer"],
  ["Voorwaarden", "/voorwaarden"],
  ["Opzeggen", "/opzeggen"],
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden">
      {/* SSF BANNER — foto achtergrond */}
      <div className="relative overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=1200&q=75"
          alt="Saved Souls Foundation"
          fill
          loading="lazy"
          placeholder="blur"
          blurDataURL={BLUR_DATA_URL}
          priority={false}
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-green-900/95 via-green-900/85 to-green-800/70" />

        <div className="relative z-10 px-6 py-12 md:px-16">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-8">
            <Image
              src="/images/logo1024x1024.png"
              alt="Saved Souls Foundation"
              width={80}
              height={80}
              loading="lazy"
              placeholder="blur"
              blurDataURL={BLUR_DATA_URL}
              priority={false}
              className="h-20 w-20 flex-shrink-0 object-contain"
            />
            <div className="flex-1">
              <h3 className="font-sora mb-2 text-xl font-black text-white">Saved Souls Foundation</h3>
              <p className="font-lato max-w-xl text-sm leading-relaxed text-white/60">
                Wij redden honden en katten in Thailand — ook verlamde en gehandicapte dieren die andere opvangen
                weigeren. Allesis steunt deze missie actief.
              </p>
            </div>
            <div className="flex flex-shrink-0 flex-wrap gap-3">
              <a
                href="https://www.savedsouls-foundation.org/nl/donate"
                target="_blank"
                rel="noopener noreferrer"
                className="font-lato rounded-xl bg-green-500 px-5 py-3 text-sm font-black text-white transition-colors hover:bg-green-400"
              >
                Doneer nu →
              </a>
              <a
                href="https://www.savedsouls-foundation.org/nl"
                target="_blank"
                rel="noopener noreferrer"
                className="font-lato rounded-xl border border-white/30 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-white/60"
              >
                Bezoek website →
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* FOOTER LINKS — lichtgrijs */}
      <div className="border-t border-gray-200 bg-gray-50 px-6 pb-8 pt-14 md:px-16">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 grid grid-cols-2 gap-10 md:grid-cols-5">
            {/* Brand kolom */}
            <div className="col-span-2 md:col-span-1">
              <Link href="/" className="mb-4 flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg text-sm font-black text-white" style={{ backgroundColor: "#0B4FD0" }}>
                  A
                </div>
                <span className="font-sora text-lg font-black text-gray-900">
                  Allesis<span style={{ color: "#0B4FD0" }}>.nl</span>
                </span>
              </Link>
              <p className="font-lato mb-4 text-sm leading-relaxed text-gray-500">
                Webdesign, hosting en AVG-compliance voor het MKB — duidelijk, snel en betrouwbaar.
              </p>
              <address className="font-lato text-xs not-italic leading-relaxed text-gray-400">
                Spaarndamseweg 103
                <br />
                2025 AM Haarlem
                <br />
                KvK 52339831
              </address>
              <a
                href="mailto:info@allesis.nl"
                className="font-lato mt-3 block text-sm transition-colors hover:opacity-80"
                style={{ color: "#0B4FD0" }}
              >
                info@allesis.nl
              </a>
            </div>

            {/* Branches */}
            <div>
              <p className="font-lato mb-4 text-xs font-bold uppercase tracking-widest text-gray-400">Branches</p>
              <div className="flex flex-col gap-2">
                {branchLinks.map(([label, href]) => (
                  <Link key={href} href={href} className="font-lato text-sm text-gray-500 transition-colors hover:text-gray-900">
                    {label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Diensten */}
            <div>
              <p className="font-lato mb-4 text-xs font-bold uppercase tracking-widest text-gray-400">Diensten</p>
              <div className="flex flex-col gap-2">
                {[...dienstLinks, ...(delenAan() ? [["Allesis Delen", "/delen"] as [string, string]] : [])].map(([label, href]) => (
                  <Link key={href} href={href} className="font-lato text-sm text-gray-500 transition-colors hover:text-gray-900">
                    {label}
                  </Link>
                ))}
              </div>
            </div>

            {/* AVG */}
            <div>
              <p className="font-lato mb-4 text-xs font-bold uppercase tracking-widest text-gray-400">AVG &amp; Juridisch</p>
              <div className="flex flex-col gap-2">
                {avgLinks.map(([label, href]) => (
                  <Link key={href} href={href} className="font-lato text-sm text-gray-500 transition-colors hover:text-gray-900">
                    {label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Contact */}
            <div>
              <p className="font-lato mb-4 text-xs font-bold uppercase tracking-widest text-gray-400">Contact</p>
              <div className="flex flex-col gap-2">
                <a href="mailto:info@allesis.nl" className="font-lato text-sm text-gray-500 transition-colors hover:text-gray-900">
                  info@allesis.nl
                </a>
                <Link href="/contact" className="font-lato text-sm font-bold transition-colors hover:opacity-80" style={{ color: "#0B4FD0" }}>
                  Contactpagina →
                </Link>
                <Link
                  href="/gratis-website-bij-hosting/aanvragen"
                  className="font-lato mt-2 text-sm font-bold text-green-600 transition-colors hover:text-green-700"
                >
                  Gratis website*
                </Link>
              </div>

              {/* Google reviews link */}
              <a
                href="https://g.page/r/CX7W-V38xbWnEBM/review"
                target="_blank"
                rel="noopener noreferrer"
                className="font-lato mt-6 inline-flex items-center gap-1.5 rounded-xl border border-gray-200 bg-white px-4 py-3 text-xs font-semibold text-gray-600 transition-colors hover:border-gray-300"
              >
                <span aria-hidden className="text-amber-400">★</span> Beoordeel ons op Google
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Trust badges — lichtgrijs, elke badge linkt naar een uitlegpagina */}
      <div className="border-t border-gray-200 bg-gray-100 px-6 py-10 md:px-16">
        <div className="mx-auto max-w-6xl">
          <p className="mb-6 text-center italic" style={{ fontSize: 13, color: "#6b7280" }}>
            Meer dan 20 technologieën, standaarden en certificeringen — inbegrepen bij elk project.{" "}
            <Link href="/technologie" className="not-italic font-semibold text-primary hover:underline">
              Wat betekenen ze? →
            </Link>
          </p>

          {TECH_GROEPEN.map((groep, i) => (
            <div key={groep}>
              {i > 0 && <div className="mb-6 border-t border-gray-200" />}
              <div className={`flex flex-wrap items-center justify-center gap-2 ${i < TECH_GROEPEN.length - 1 ? "mb-6" : ""}`}>
                <span className="mr-2 text-xs font-semibold uppercase tracking-widest text-gray-400">
                  {GROEP_LABEL[groep]}
                </span>
                {techPerGroep(groep).map((t) => (
                  <Link
                    key={t.slug}
                    href={`/technologie/${t.slug}`}
                    title={t.kort}
                    className="flex items-center gap-1.5 rounded-full border border-gray-200 bg-white px-3 py-1 text-xs transition hover:-translate-y-0.5 hover:border-primary hover:shadow-sm"
                  >
                    <TechIcon tech={t} />
                    <span className="text-xs font-medium text-gray-500">{t.naam}</span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom balk */}
      <div className="border-t border-gray-200 bg-gray-100 px-6 py-5 md:px-16">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-gray-400">
            © {new Date().getFullYear()} Allesis.nl · KvK 52339831 · Haarlem
          </p>
          <div className="flex flex-wrap gap-6">
            {bottomLinks.map(([label, href]) => (
              <Link key={href} href={href} className="text-xs text-gray-400 transition-colors hover:text-gray-700">
                {label}
              </Link>
            ))}
            <span className="text-xs text-gray-400 hover:text-gray-700"><CookieKnop /></span>
          </div>
        </div>
      </div>
    </footer>
  );
}
