"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import FormConsentFields from "@/components/forms/FormConsentFields";
import TurnstileWidget from "@/components/forms/TurnstileWidget";
import PageHero from "@/components/PageHero";
import { PRIVACY_CONSENT_ERROR } from "@/lib/form-consent";
import { BLUR_DATA_URL } from "@/lib/image-placeholders";
import WensenVelden, { type GekozenFoto } from "@/components/forms/WensenVelden";
import type { Aanbod } from "@/lib/website-aanvraag";

const VERIFY_SERVER = "Verificatie mislukt. Probeer het opnieuw.";
const VERIFY_CLIENT = "Verificatie mislukt. Vernieuw de pagina en probeer opnieuw.";

const branches = [
  { value: "horeca", label: "🍽️ Horeca & restaurants" },
  { value: "beauty", label: "💆 Beauty & schoonheidssalons" },
  { value: "bouw", label: "🔨 Bouwbedrijven & vakmensen" },
  { value: "zorg", label: "🏥 Zorg & coaches" },
  { value: "zzp", label: "💼 ZZP'er & freelancer" },
  { value: "non-profit", label: "❤️ Non-profit & stichtingen" },
  { value: "webshop", label: "🛒 Webshop & e-commerce" },
  { value: "tandarts", label: "🦷 Tandarts / huisarts" },
  { value: "vastgoed", label: "🏠 Vastgoed & makelaars" },
  { value: "sport", label: "⚽ Sport & fitness" },
  { value: "advocaat", label: "⚖️ Advocaat / juridisch" },
  { value: "thai", label: "🇹🇭 Thaise ondernemer in NL" },
  { value: "anders", label: "🌐 Anders / nog niet zeker" },
];

const inputClass =
  "w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-neutral-dark focus:outline-none focus:ring-2 focus:ring-primary";

export default function GratisWebsiteForm({ aanbod = "goed-doel" }: { aanbod?: Aanbod }) {
  const hosting = aanbod === "hosting";
  const searchParams = useSearchParams();
  const brancheRuw = searchParams.get("branche") || "";
  const brancheParam = /^[a-z0-9-]{2,40}$/.test(brancheRuw) ? brancheRuw : "";
  // Branchepagina's sturen hun eigen slug mee; staat die niet in de lijst, dan voegen we hem toe.
  const extraBranche = brancheParam && !branches.some((b) => b.value === brancheParam) ? brancheParam : "";
  const [fotos, setFotos] = useState<GekozenFoto[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [nieuwsbrief, setNieuwsbrief] = useState(false);
  const [privacyError, setPrivacyError] = useState(false);
  const [akkoordSsf, setAkkoordSsf] = useState(false);
  const [akkoordVoorwaarden, setAkkoordVoorwaarden] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!privacyAccepted) {
      setPrivacyError(true);
      return;
    }
    if ((!hosting && !akkoordSsf) || !akkoordVoorwaarden) {
      setError("Vink de akkoordverklaring aan om door te gaan.");
      return;
    }
    if (!turnstileToken) return;

    setLoading(true);
    setError("");
    const formData = new FormData(e.currentTarget);

    try {
      const res = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "gratis_website",
          turnstileToken,
          privacyAccepted: true,
          nieuwsbrief,
          naam: formData.get("naam"),
          email: formData.get("email"),
          bedrijf: formData.get("bedrijf"),
          branche: formData.get("branche"),
          domein: formData.get("domein"),
          beschrijving: formData.get("beschrijving"),
          aanbod,
          straat: formData.get("straat"),
          postcode: formData.get("postcode"),
          plaats: formData.get("plaats"),
          whatsapp: formData.get("whatsapp"),
          voorkeur: formData.get("voorkeur"),
          functies: formData.getAll("functies"),
          stijl: formData.get("stijl"),
          voorbeelden: formData.get("voorbeelden"),
          tekstWelkom: formData.get("tekstWelkom"),
          tekstDiensten: formData.get("tekstDiensten"),
          tekstOver: formData.get("tekstOver"),
          aiAanvullen: formData.get("aiAanvullen") === "ja",
          fotos: fotos.map(({ naam, data }) => ({ naam, data })),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setTurnstileToken(null);
        if (data.error === PRIVACY_CONSENT_ERROR) {
          setPrivacyError(true);
          setError("");
        } else {
          setError(data.error === VERIFY_SERVER ? VERIFY_CLIENT : data.error || "Er ging iets mis. Probeer het opnieuw.");
        }
        return;
      }
      setSubmitted(true);
    } catch {
      setError("Er ging iets mis. Probeer het opnieuw.");
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center px-6 py-24">
        <div className="max-w-md text-center">
          <div className="mb-6 text-6xl" aria-hidden>
            {hosting ? "✓" : "🐾"}
          </div>
          <h1 className="font-sora mb-4 text-3xl font-black text-neutral-dark">Aanvraag ontvangen!</h1>
          <p className="font-lato mb-6 leading-relaxed text-gray-500">
            Bedankt! U ontvangt direct een bevestiging per e-mail. We reageren binnen één werkdag per e-mail of WhatsApp.
          </p>
          {!hosting && <div className="flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-left">
            <Image
              src="/images/logo1024x1024.png"
              alt="Saved Souls Foundation"
              width={40}
              height={40}
              loading="lazy"
              placeholder="blur"
              blurDataURL={BLUR_DATA_URL}
              priority={false}
              className="h-10 w-10 flex-shrink-0 object-contain"
            />
            <p className="font-lato text-sm leading-relaxed text-green-800">
              Uw gratis website steunt <strong>Saved Souls Foundation</strong> — dierenopvang in Thailand. Bedankt dat u
              bijdraagt! 🐶🐱
            </p>
          </div>}
          <Link href="/" className="font-lato mt-6 inline-block font-semibold text-primary hover:underline">
            ← Terug naar homepage
          </Link>
        </div>
      </div>
    );
  }

  const submitDisabled = loading || !turnstileToken;

  return (
    <div className="min-h-screen bg-gray-50">
      {hosting ? (
        <PageHero
          eyebrow="Gratis website bij hosting"
          title="Vertel ons"
          titleAccent="wat u wilt."
          description="Een paar regels tekst en uw foto's zijn genoeg, de rest van de tekst schrijven wij. U betaalt nu niets. Contact gaat via WhatsApp of e-mail."
          backgroundImage="https://images.unsplash.com/photo-1573495628363-04667cedc587?auto=format&fit=crop&w=1600&q=60"
          accentColor="#3B6D11"
        />
      ) : (
      <PageHero
        eyebrow="🐾 Gratis one-pager aanvragen"
        title="Gratis website."
        titleAccent="Voor een goed doel."
        description="Allesis bouwt uw one-pager gratis. Op uw site komt een donatie-link naar Saved Souls Foundation — dierenopvang in Thailand. Eerlijk en transparant."
        backgroundImage="https://images.pexels.com/photos/6177645/pexels-photo-6177645.jpeg"
        accentColor="#3B6D11"
      >
        <div className="flex max-w-xl items-center gap-4 rounded-2xl border border-green-200 bg-green-50/95 p-5 text-left shadow-sm backdrop-blur-sm">
          <Image
            src="/images/logo1024x1024.png"
            alt="Saved Souls Foundation"
            width={64}
            height={64}
            loading="lazy"
            placeholder="blur"
            blurDataURL={BLUR_DATA_URL}
            priority={false}
            className="h-16 w-16 flex-shrink-0 object-contain"
          />
          <div>
            <p className="mb-1 font-bold text-green-800">Saved Souls Foundation</p>
            <p className="font-lato text-sm leading-relaxed text-green-700">
              Wij redden honden en katten in Thailand — ook verlamde dieren die andere opvangen weigeren. 350+ honden, 98
              katten in zorg.
            </p>
            <a
              href="https://www.savedsouls-foundation.org/nl"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-block text-sm font-bold text-green-600 hover:underline"
            >
              Bezoek savedsouls-foundation.org →
            </a>
          </div>
        </div>
      </PageHero>
      )}

      {/* FORMULIER */}
      <section className="px-6 py-12">
        <div className="mx-auto max-w-2xl">
          {!hosting && <>
          <div className="mb-10 grid grid-cols-2 gap-3 md:grid-cols-4">
            {[
              { icon: "⚡", label: "Online binnen 24u**" },
              { icon: "📱", label: "Mobielvriendelijk" },
              { icon: "🔒", label: "AVG-compliant" },
              { icon: "✉️", label: "Contactformulier" },
            ].map((item) => (
              <div key={item.label} className="rounded-xl border border-gray-200 bg-white p-4 text-center">
                <div className="mb-2 text-2xl" aria-hidden>
                  {item.icon}
                </div>
                <p className="font-lato text-xs font-bold text-gray-600">{item.label}</p>
              </div>
            ))}
          </div>

          <div className="mb-8 rounded-xl border border-amber-200 bg-amber-50 p-5">
            <h3 className="mb-3 font-bold text-amber-800">📋 Wat verschijnt er op uw gratis website?</h3>
            <ul className="space-y-2 text-sm text-amber-700">
              <li className="flex items-start gap-2">
                <span className="flex-shrink-0 font-bold text-amber-500" aria-hidden>
                  🐾
                </span>
                Een donatie-link naar Saved Souls Foundation — als klein bannetje en in de footer
              </li>
              <li className="flex items-start gap-2">
                <span className="flex-shrink-0 font-bold text-primary" aria-hidden>
                  A
                </span>
                Allesis-branding in de footer: &quot;Webdesign door Allesis.nl&quot;
              </li>
            </ul>
            <p className="mt-3 text-xs text-amber-600">
              Wilt u dit niet? Kies dan voor het{" "}
              <Link href="/contact" className="font-bold underline">
                Starter pakket (€299)
              </Link>
              .
            </p>
          </div>

          </>}

          <form onSubmit={handleSubmit} className="space-y-5 rounded-2xl border border-gray-200 bg-white p-5 sm:p-8">
            <h2 className="font-sora mb-6 text-xl font-black text-neutral-dark">Uw gegevens</h2>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <label htmlFor="gratis-naam" className="mb-1 block text-sm font-bold text-gray-700">
                  Naam *
                </label>
                <input id="gratis-naam" name="naam" required placeholder="Jan de Vries" autoComplete="name" className={inputClass} />
              </div>
              <div>
                <label htmlFor="gratis-email" className="mb-1 block text-sm font-bold text-gray-700">
                  E-mailadres *
                </label>
                <input
                  id="gratis-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="jan@uwbedrijf.nl"
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label htmlFor="gratis-bedrijf" className="mb-1 block text-sm font-bold text-gray-700">
                Bedrijfsnaam *
              </label>
              <input id="gratis-bedrijf" name="bedrijf" required placeholder="Uw Bedrijf" autoComplete="organization" className={inputClass} />
            </div>

            <div>
              <label htmlFor="gratis-straat" className="mb-1 block text-sm font-bold text-gray-700">Straat en huisnummer</label>
              <input id="gratis-straat" name="straat" maxLength={120} autoComplete="street-address" className={inputClass} />
            </div>
            <div className="grid grid-cols-[2fr_3fr] gap-4">
              <div>
                <label htmlFor="gratis-postcode" className="mb-1 block text-sm font-bold text-gray-700">Postcode</label>
                <input id="gratis-postcode" name="postcode" maxLength={12} autoComplete="postal-code" className={inputClass} />
              </div>
              <div>
                <label htmlFor="gratis-plaats" className="mb-1 block text-sm font-bold text-gray-700">Plaats *</label>
                <input id="gratis-plaats" name="plaats" required maxLength={80} autoComplete="address-level2" className={inputClass} />
              </div>
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <label htmlFor="gratis-whatsapp" className="mb-1 block text-sm font-bold text-gray-700">WhatsApp-nummer</label>
                <input id="gratis-whatsapp" name="whatsapp" type="tel" maxLength={30} autoComplete="tel" placeholder="Alleen als u WhatsApp prettig vindt" className={inputClass} />
              </div>
              <div>
                <label htmlFor="gratis-voorkeur" className="mb-1 block text-sm font-bold text-gray-700">Ik krijg het liefst antwoord via</label>
                <select id="gratis-voorkeur" name="voorkeur" defaultValue="E-mail" className={inputClass}>
                  <option>E-mail</option>
                  <option>WhatsApp</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="gratis-branche" className="mb-1 block text-sm font-bold text-gray-700">
                Branche *
              </label>
              <select
                id="gratis-branche"
                name="branche"
                required
                defaultValue={brancheParam}
                className={inputClass}
              >
                <option value="">Kies uw branche...</option>
                {extraBranche && <option value={extraBranche}>{extraBranche.charAt(0).toUpperCase() + extraBranche.slice(1).replace(/-/g, " ")}</option>}
                {branches.map((b) => (
                  <option key={b.value} value={b.value}>
                    {b.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="gratis-domein" className="mb-1 block text-sm font-bold text-gray-700">
                Gewenste domeinnaam
              </label>
              <input
                id="gratis-domein"
                name="domein"
                placeholder="uwbedrijf.nl (optioneel, wij kunnen helpen)"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="gratis-beschrijving" className="mb-1 block text-sm font-bold text-gray-700">
                Korte omschrijving van uw bedrijf *
              </label>
              <textarea
                id="gratis-beschrijving"
                name="beschrijving"
                required
                rows={3}
                maxLength={3000}
                placeholder="Wat doet u, en voor wie?"
                className={`${inputClass} resize-none`}
              />
            </div>

            <WensenVelden aanbod={aanbod} inputClass={inputClass} fotos={fotos} onFotos={setFotos} />

            <div className="space-y-3 pt-2">
              {!hosting && <label className="flex cursor-pointer items-start gap-3">
                <input
                  type="checkbox"
                  checked={akkoordSsf}
                  onChange={(e) => setAkkoordSsf(e.target.checked)}
                  required
                  className="mt-1 h-4 w-4 flex-shrink-0 accent-primary"
                />
                <span className="font-lato text-sm text-gray-600">
                  Ik ga akkoord dat op mijn gratis website een{" "}
                  <strong>donatie-link naar Saved Souls Foundation</strong> en Allesis-branding in de footer verschijnt.
                </span>
              </label>}
              <label className="flex cursor-pointer items-start gap-3">
                <input
                  type="checkbox"
                  checked={akkoordVoorwaarden}
                  onChange={(e) => setAkkoordVoorwaarden(e.target.checked)}
                  required
                  className="mt-1 h-4 w-4 flex-shrink-0 accent-primary"
                />
                <span className="font-lato text-sm text-gray-600">
                  Ik heb de{" "}
                  <Link href={hosting ? "/voorwaarden#gratis-website-bij-hosting" : "/voorwaarden"} target="_blank" className="font-bold text-primary hover:underline">
                    voorwaarden
                  </Link>{" "}
                  {hosting ? "gelezen: gratis bij Zorgeloos of Pro, minimaal 12 maanden hosting." : "gelezen, inclusief het capaciteitsvoorbehoud.*"}
                </span>
              </label>
            </div>

            <FormConsentFields
              privacyAccepted={privacyAccepted}
              onPrivacyChange={(v) => {
                setPrivacyAccepted(v);
                if (v) setPrivacyError(false);
              }}
              nieuwsbrief={nieuwsbrief}
              onNieuwsbriefChange={setNieuwsbrief}
              showPrivacyError={privacyError}
            />

            <TurnstileWidget onToken={setTurnstileToken} onVerificationFailed={() => setError(VERIFY_CLIENT)} />

            {error ? (
              <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600" role="alert">
                {error}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={submitDisabled}
              className="w-full rounded-xl bg-primary py-4 text-base font-black text-white transition-colors hover:bg-primary-dark disabled:opacity-60"
            >
              {loading ? "Versturen..." : !turnstileToken ? "Bezig met verificatie..." : hosting ? "Verstuur mijn aanvraag" : "🐾 Gratis website aanvragen →"}
            </button>

            {!hosting && <p className="text-center text-xs text-gray-400">
              ** Online binnen 24 uur bij tijdige aanlevering van content en logo.{" "}
              <Link href="/voorwaarden" className="text-primary hover:underline">
                Volledige voorwaarden →
              </Link>
            </p>}
          </form>
        </div>
      </section>
    </div>
  );
}
