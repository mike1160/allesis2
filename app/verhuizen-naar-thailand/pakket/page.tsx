import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Herladen from "@/app/hosting/betaald/Herladen";
import { haalOrderStatus, ingGeconfigureerd, isBetaald } from "@/lib/ing-checkout";
import { DATUM_ISO, WA } from "@/lib/thailand-huisdier";
import { bladRegels, MAIL_THAI, MAIL_VLIEG, ZINNEN } from "@/lib/thailand-pakket/brieven";
import { BESTEL_PAD, BRON_GB, BRONNEN, EISEN_URL, FORMULIER_URL, HAVENS, isoDag, isTaal, landInfo, landNaam, leesDatum, leesReferentie, pakketPad, PRIJS_CENTEN, TEKSTEN, termijnTekst, toon, vandaag, vul, type Taal } from "@/lib/thailand-pakket/pakket";
import PakketInhoud, { type PakketData } from "@/components/thailand/PakketInhoud";
import { een, leesLink, planRijen } from "./stel-samen";
import "../thailand.css";
import "@/components/thailand/pakket.css";

export const metadata: Metadata = { title: { absolute: "Thailand | Allesis" }, robots: { index: false, follow: false, nocache: true }, referrer: "no-referrer", alternates: { canonical: null } };
export const dynamic = "force-dynamic";

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export default async function PakketPagina({ searchParams }: Props) {
  const sp = await searchParams;
  const link = leesLink(sp);
  if (!link) return <NaBetaling sp={sp} />;

  const { b, ref, sig, taal } = link;
  const t = TEKSTEN[taal];
  const hond = b.dier === "hond";
  const info = landInfo(b.land);
  const haven = HAVENS[b.haven];
  const { rijen, plan, instantie, land } = planRijen(b, taal);
  const prikken = hond ? (["rabies", "ziekte", "hepatitis", "parvo", "lepto"] as const) : (["rabies", "katziekte"] as const);

  // Engelse mails: land, datum en vervoer staan al ingevuld.
  const en = TEKSTEN.en;
  const vast = { dier: hond ? "dog" : "cat", haven: haven.naam, land: b.land === "XX" ? "____" : landNaam(b.land, en), datum: toon(plan.vertrek, en.locale), vervoer: b.vracht ? "as cargo" : "on the same flight as me" };
  const briefTalen: Exclude<Taal, "th">[] = b.land === "BE" ? (taal === "fr" ? ["fr", "nl"] : ["nl", "fr"]) : [info.taal];
  const brieven = briefTalen.map((bt) => {
    const x = TEKSTEN[bt];
    const klein = (s: string) => (bt === "de" ? s : s.toLowerCase());
    const w = { dier: klein(hond ? x.hond : x.kat), datum: toon(plan.vertrek, x.locale), afspraak: toon(plan.afspraak, x.locale), inenten: toon(plan.inenten, x.locale), prikken: prikken.map((p) => x.prik[p]).join(", ") };
    return { taal: bt, naam: x.naamTaal, overOnderwerp: vul(x.brief.overOnderwerp, w), over: vul(x.brief.over, w), artsOnderwerp: vul(x.brief.artsOnderwerp, w), arts: vul(x.brief.arts, w) };
  });

  const data: PakketData = {
    ref, sig, taal, datum: b.datum, min: isoDag(vandaag()), hond, vracht: b.vracht,
    voor: vul(t.pVoor, { dier: hond ? t.hond : t.kat, land, datum: toon(plan.vertrek, t.locale), haven: haven.naam }),
    rijen: rijen.map(({ id, wanneer, laat, kop, tekst }) => ({ id, wanneer, laat, kop, tekst })),
    prikken: prikken.map((p) => [t.prik[p], p === "lepto" ? t.leptoEis : t.prikEis]),
    haven: { naam: haven.naam, mail: haven.mail, cc: haven.cc },
    formulier: FORMULIER_URL, eisen: EISEN_URL,
    formulierStappen: t.formulierStappen.map((s) => vul(s, { be: String(plan.vertrek.getUTCFullYear() + 543) })),
    overheid: {
      instantie, mail: info.mail, url: info.url, extra: t.extra[b.land],
      intro: vul(t.overIntro, { instantie }),
      termijn: info.termijn ? vul(t.overTermijn, { n: termijnTekst(t, info.termijn) }) : t.overGeenTermijn,
      dier: info.dier === "mee" ? t.dierMee : info.dier === "thuis" ? t.dierThuis : t.dierVraag,
    },
    blad: { regels: bladRegels(hond), soort: hond ? "Dog" : "Cat", van: vast.land, datum: vast.datum, vervoer: b.vracht ? "Cargo" : "With owner" },
    mailThai: { onderwerp: vul(MAIL_THAI.onderwerp, vast), tekst: vul(MAIL_THAI.tekst, vast) },
    mailVlieg: { onderwerp: vul(MAIL_VLIEG.onderwerp, vast), tekst: vul(MAIL_VLIEG.tekst, vast) },
    brieven,
    aankomst: b.haven !== "B" ? vul(t.aanHkt, { haven: haven.naam }) : b.vracht ? t.aanVracht : t.aanBkk,
    zinnen: [...ZINNEN[b.dier]],
    terug: b.land === "GB" ? t.terugGb : t.terugEu,
    lintworm: hond && (b.land === "GB" || b.land === "NO"),
    hulp: vul(t.hulp, { ref }), wa: `https://wa.me/${WA}?text=${encodeURIComponent(`${ref}: `)}`,
    bronnen: [...BRONNEN, ...(info.url ? [[instantie, info.url] as [string, string]] : []), ...(b.land === "GB" ? BRON_GB : [])],
    nagekeken: vul(t.nagekeken, { datum: toon(leesDatum(DATUM_ISO)!, t.locale) }),
    talen: Object.entries(TEKSTEN).map(([k, x]) => [k, x.naamTaal]),
  };
  return <PakketInhoud t={t} d={data} />;
}

/** Terug van ING: betaling controleren en doorsturen naar de vaste, ondertekende link. */
async function NaBetaling({ sp }: { sp: Awaited<Props["searchParams"]> }) {
  const wens = een(sp, "taal");
  let taal: Taal = isTaal(wens) ? wens : "nl";
  const id = een(sp, "id") || een(sp, "orderId");
  let staat: "bezig" | "mislukt" | "ongeldig" = "ongeldig";
  let door = "";
  if (id && ingGeconfigureerd()) {
    const order = await haalOrderStatus(id).catch(() => null);
    const b = order ? leesReferentie(order.reference ?? "") : null;
    if (!order) staat = "bezig";
    else if (b) {
      taal = b.taal;
      const genoeg = (order.amount?.value ?? 0) >= PRIJS_CENTEN;
      if (isBetaald(order.status) && genoeg) door = pakketPad(order.reference!);
      else staat = order.status.code < 0 ? "mislukt" : "bezig";
    }
  }
  if (door) redirect(door);
  const t = TEKSTEN[taal];
  const [kop, tekst] = staat === "bezig" ? [t.bezig, t.bezigTekst] : staat === "mislukt" ? [t.mislukt, t.misluktTekst] : [t.pTitel, t.ongeldig];
  return (
    <div className="mnt tp" lang={taal}>
      {staat === "bezig" ? <Herladen /> : null}
      <div className="wacht" role="status">
        <h1>{kop}</h1>
        <p className="lead">{tekst}</p>
        <div className="acties">
          {staat !== "bezig" ? <a className="knop" href={`${BESTEL_PAD[taal]}#bestellen`}>{staat === "mislukt" ? t.opnieuw : t.knopBestel}</a> : null}
          <a href="mailto:info@allesis.nl">info@allesis.nl</a>
        </div>
      </div>
    </div>
  );
}
