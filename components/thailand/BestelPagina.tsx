import { randomBytes } from "node:crypto";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { testModus, verstuurOrder } from "@/lib/ing-checkout";
import { SITE_URL } from "@/lib/seo-config";
import { DATUM_ISO, WA } from "@/lib/thailand-huisdier";
import { BESTEL_PAD, BRONNEN, HAVENS, isoDag, isTaal, LAND_CODES, LANDEN, landNaam, leesDatum, maakReferentie, PAKKET_PAD, PRIJS_CENTEN, TALEN, TEKSTEN, toon, vandaag, vul, type Bestelling, type Haven, type Land, type Taal } from "@/lib/thailand-pakket/pakket";
import "@/app/verhuizen-naar-thailand/thailand.css";
import "./pakket.css";

const STANDAARD_LAND: Record<Taal, Land> = { nl: "NL", en: "GB", de: "DE", fr: "FR", sv: "SE", da: "DK", no: "NO", th: "NL" };
const FOTO = "/thailand-huisdier/hond-strand";

export function bestelMetadata(taal: Taal): Metadata {
  const t = TEKSTEN[taal];
  const url = `${SITE_URL}${BESTEL_PAD[taal]}`;
  const images = [`${SITE_URL}/thailand-huisdier/og.jpg`];
  return {
    title: { absolute: t.metaTitel },
    description: t.metaTekst,
    keywords: null,
    alternates: { canonical: url, languages: { ...Object.fromEntries(TALEN.map((x) => [x, `${SITE_URL}${BESTEL_PAD[x]}`])), "x-default": `${SITE_URL}${BESTEL_PAD.en}` } },
    openGraph: { title: t.metaTitel, description: t.metaTekst, url, type: "website", locale: t.locale.slice(0, 5).replace("-", "_"), images },
    twitter: { card: "summary_large_image", title: t.metaTitel, description: t.metaTekst, images },
  };
}

async function bestel(form: FormData) {
  "use server";
  const v = (k: string) => String(form.get(k) ?? "").trim();
  const taal: Taal = isTaal(v("taal")) ? (v("taal") as Taal) : "nl";
  const b: Bestelling = {
    taal, land: v("land") as Land, dier: v("dier") === "kat" ? "kat" : "hond", vracht: v("manier") === "vracht",
    haven: v("haven") as Haven, datum: v("datum"), volg: randomBytes(5).toString("hex").toUpperCase(),
  };
  const email = v("email").slice(0, 200);
  // Keuzes (zonder e-mailadres) gaan mee terug, zodat niemand opnieuw hoeft in te vullen.
  const terug = (fout: string) => redirect(`${BESTEL_PAD[taal]}?${new URLSearchParams({ fout, dier: b.dier, land: b.land, haven: b.haven, manier: b.vracht ? "vracht" : "mee", datum: b.datum })}#bestellen`);
  if (!LANDEN[b.land] || !HAVENS[b.haven] || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || v("akkoord") !== "ja") terug("leeg");
  const d = leesDatum(b.datum);
  if (!d || d <= vandaag() || d.getTime() > vandaag().getTime() + 3 * 365 * 864e5) terug("datum");

  const ref = maakReferentie(b);
  let naar = "";
  try {
    const r = await verstuurOrder({
      serviceId: process.env.ING_SL_CODE!.trim(),
      description: "Allesis Thailand",
      reference: ref,
      amount: { value: PRIJS_CENTEN, currency: "EUR" },
      returnUrl: `${SITE_URL}${PAKKET_PAD}?taal=${taal}`,
      exchangeUrl: `${SITE_URL}/api/betalen/exchange`,
      customer: { email },
      ...(testModus() ? { integration: { test: true } } : {}),
    });
    if (r.ok) naar = r.data.links!.redirect!;
    else console.error("[thailand-pakket] order mislukt", JSON.stringify(r.pogingen));
  } catch (e) {
    console.error("[thailand-pakket] order mislukt", e instanceof Error ? e.message : e);
  }
  if (!naar) terug("betaal");
  redirect(naar);
}

/**
 * Voor Google. Het pakket is digitaal: geen verzendkosten en dezelfde dag binnen.
 * De koper vraagt bij het bestellen om directe levering en ziet daarmee af van herroepen (zie `akkoord` in de teksten).
 */
const LEVERLANDEN = ["NL", "BE", "LU", "DE", "AT", "CH", "FR", "SE", "DK", "NO", "GB", "IE"];
const NUL_DAGEN = { "@type": "QuantitativeValue", minValue: 0, maxValue: 0, unitCode: "DAY" };
const LEVERING = {
  "@type": "OfferShippingDetails",
  shippingRate: { "@type": "MonetaryAmount", value: 0, currency: "EUR" },
  shippingDestination: LEVERLANDEN.map((addressCountry) => ({ "@type": "DefinedRegion", addressCountry })),
  deliveryTime: { "@type": "ShippingDeliveryTime", handlingTime: NUL_DAGEN, transitTime: NUL_DAGEN },
};
const RETOUR = { "@type": "MerchantReturnPolicy", applicableCountry: LEVERLANDEN, returnPolicyCategory: "https://schema.org/MerchantReturnNotPermitted" };

export type BestelProps = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export default async function BestelPagina({ taal, searchParams }: BestelProps & { taal: Taal }) {
  const t = TEKSTEN[taal];
  const sp = await searchParams;
  const q = (k: string) => (typeof sp[k] === "string" ? (sp[k] as string) : "");
  const url = `${SITE_URL}${BESTEL_PAD[taal]}`;
  const org = { "@id": `${SITE_URL}/#organization` };
  const fout = q("fout") === "datum" ? t.foutDatum : q("fout") === "betaal" ? t.foutBetaal : q("fout") ? t.fout : "";
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebPage", "@id": url, url, name: t.metaTitel, description: t.metaTekst, inLanguage: taal, dateModified: DATUM_ISO, publisher: org },
      { "@type": "Product", name: t.h1, description: t.metaTekst, image: `${SITE_URL}/thailand-huisdier/og.jpg`, brand: { "@type": "Brand", name: "Allesis" }, offers: { "@type": "Offer", price: "39.00", priceCurrency: "EUR", availability: "https://schema.org/InStock", url, seller: org, shippingDetails: LEVERING, hasMerchantReturnPolicy: RETOUR } },
      { "@type": "FAQPage", inLanguage: taal, mainEntity: t.vragen.map(([v, a]) => ({ "@type": "Question", name: v, acceptedAnswer: { "@type": "Answer", text: a } })) },
    ],
  };

  const keus = (naam: string, opties: [string, string][], gekozen: string) => (
    <div className="keus">
      {opties.map(([w, l]) => (
        <label key={w}><input type="radio" name={naam} value={w} defaultChecked={w === gekozen} required /><span>{l}</span></label>
      ))}
    </div>
  );

  return (
    <div className="mnt tp" lang={taal}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <nav className="subnav" aria-label={t.talen}>
        <div className="in">
          <ul className="talen">
            {TALEN.map((x) => <li key={x}><a href={BESTEL_PAD[x]} lang={x} hrefLang={x} aria-current={x === taal ? "page" : undefined}>{TEKSTEN[x].naamTaal}</a></li>)}
          </ul>
        </div>
      </nav>

      <section className="in hero">
        <div>
          <h1>{t.h1}</h1>
          <p className="lead">{t.lead}</p>
          <div className="acties"><a className="knop" href="#bestellen">{t.knopBestel}</a></div>
          <p className="prijsregel">{t.prijsRegel}</p>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`${FOTO}-800.webp`} srcSet={`${FOTO}-800.webp 800w, ${FOTO}-1600.webp 1600w`} sizes="(min-width:800px) 500px, 92vw" width={800} height={800} alt="" />
      </section>

      <section className="sec vlak"><div className="in">
        <h2>{t.krijgTitel}</h2>
        <dl className="krijg">{t.krijg.map(([k, x]) => <div key={k}><dt>{k}</dt><dd>{x}</dd></div>)}</dl>
      </div></section>

      <section className="sec"><div className="in twee" style={{ alignItems: "start" }}>
        <div><h2>{t.hoeTitel}</h2><ol className="hoe">{t.hoe.map((x) => <li key={x}>{x}</li>)}</ol></div>
        <div><h2>{t.waaromTitel}</h2><p>{t.waarom}</p></div>
      </div></section>

      <section className="sec vlak" id="bestellen" style={{ scrollMarginTop: "4rem" }}><div className="in">
        <h2>{t.formTitel}</h2>
        {fout ? <p className="fout" role="alert">{fout}</p> : null}
        <form action={bestel} className="bestel">
          <input type="hidden" name="taal" value={taal} />
          <fieldset><legend>{t.dier}</legend>{keus("dier", [["hond", t.hond], ["kat", t.kat]], q("dier") || "hond")}</fieldset>
          <div><label className="l" htmlFor="land">{t.land}</label>
            <select id="land" name="land" defaultValue={q("land") in LANDEN ? q("land") : STANDAARD_LAND[taal]}>{LAND_CODES.map((l) => <option key={l} value={l}>{landNaam(l, t)}</option>)}</select></div>
          <div><label className="l" htmlFor="datum">{t.datum}</label>
            <input id="datum" name="datum" type="date" required min={isoDag(new Date(vandaag().getTime() + 864e5))} defaultValue={leesDatum(q("datum")) ? q("datum") : undefined} aria-describedby="datum-hulp" />
            <p className="hulp" id="datum-hulp">{t.datumHulp}</p></div>
          <div><label className="l" htmlFor="haven">{t.luchthaven}</label>
            <select id="haven" name="haven" defaultValue={q("haven") in HAVENS ? q("haven") : "B"}>{Object.entries(HAVENS).map(([k, h]) => <option key={k} value={k}>{h.naam}</option>)}</select></div>
          <fieldset><legend>{t.manier}</legend>{keus("manier", [["mee", t.mee], ["vracht", t.vracht]], q("manier") || "mee")}</fieldset>
          <div><label className="l" htmlFor="email">{t.email}</label>
            <input id="email" name="email" type="email" required autoComplete="email" maxLength={200} aria-describedby="email-hulp" />
            <p className="hulp" id="email-hulp">{t.emailHulp}</p></div>
          <label className="akkoord"><input type="checkbox" name="akkoord" value="ja" required /><span>{t.akkoord}</span></label>
          <div><button className="knop" type="submit">{t.betaal}</button><p className="hulp">iDEAL · Bancontact</p></div>
        </form>
        <h3 style={{ marginTop: "2.4rem" }}>{t.andersTitel}</h3>
        <p>{t.anders}</p>
        <div className="acties"><a className="knop" href={`https://wa.me/${WA}?text=${encodeURIComponent(t.andersWa)}`}>{t.andersKnop}</a><a href="mailto:info@allesis.nl">info@allesis.nl</a></div>
      </div></section>

      <section className="sec"><div className="in artikel" style={{ marginInline: "auto", maxWidth: 1120 }}>
        <h2 style={{ marginTop: 0 }}>{t.vragenTitel}</h2>
        {t.vragen.map(([v, a]) => <details key={v}><summary>{v}</summary><p>{a}</p></details>)}
        <h2>{t.nietTitel}</h2>
        <ul>{t.niet.map((x) => <li key={x}>{x}</li>)}</ul>
        <h2>{t.bronnen}</h2>
        <ul>{BRONNEN.map(([n, u]) => <li key={u}><a href={u} rel="noopener">{n}</a></li>)}</ul>
        <p className="klein">{vul(t.nagekeken, { datum: toon(leesDatum(DATUM_ISO)!, t.locale) })} {t.disclaimer}</p>
      </div></section>
    </div>
  );
}
