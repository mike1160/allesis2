import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import JsonLd from "@/components/seo/JsonLd";
import { buildFaqPageSchema, type FaqItem } from "@/lib/json-ld";
import { CONTACT_EMAIL, WHATSAPP_LINK } from "@/lib/contact-kanalen";
import { pageAlternates, SITE_URL } from "@/lib/seo-config";

export const metadata: Metadata = {
  title: "Datalek: uitleg, gevolgen, wat u doet en wie verantwoordelijk is",
  description:
    "Wat is een datalek, wat zijn de gevolgen en wat doet u in de eerste 72 uur? Plus wie verantwoordelijk is: u als eigenaar van de website, of uw webbouwer en hostingpartij.",
  alternates: pageAlternates("/datalek"),
  openGraph: {
    images: ["/datalek/deur.webp"],
    title: "Datalek: wat nu? | Allesis",
    description: "Uitleg, gevolgen, stappenplan en wie verantwoordelijk is.",
    url: `${SITE_URL}/datalek`,
    locale: "nl_NL",
    type: "article",
  },
};

const AVG = "https://eur-lex.europa.eu/legal-content/NL/TXT/?uri=CELEX:32016R0679";

const voorbeelden = [
  "Iemand breekt in op de website of de webshop en kopieert klantgegevens.",
  "Een formulier of bestand met namen en adressen staat per ongeluk openbaar.",
  "Een mail met gegevens gaat naar de verkeerde ontvanger, of iedereen staat zichtbaar in het cc-veld.",
  "Een laptop of telefoon met klantgegevens wordt gestolen, zonder wachtwoord of versleuteling.",
  "Gegevens raken kwijt doordat er geen werkende back-up is.",
];

const gevolgenMensen = [
  "Nepmails en nepberichten die er echt uitzien, omdat de oplichter naam en klantnummer kent.",
  "Misbruik van iemands identiteit, bijvoorbeeld om op zijn naam iets te bestellen.",
  "Schaamte of schade als gevoelige gegevens op straat komen te liggen.",
];

const gevolgenBedrijf = [
  "Een meldplicht met een korte termijn, midden in de drukte van het lek zelf.",
  "Een mogelijke boete van de Autoriteit Persoonsgegevens, vooral als er niet of te laat gemeld is.",
  "Schadeclaims van klanten of andere betrokkenen.",
  "Minder vertrouwen bij klanten, en tijd en geld om alles te herstellen.",
];

const stappen: [string, string][] = [
  ["Dicht het lek", "Wijzig wachtwoorden, trek toegang in, haal het bestand offline of zet de instelling terug. Wis geen sporen: die zijn nodig om uit te zoeken wat er gebeurde."],
  ["Zoek uit wat er gebeurde", "Welke gegevens, van hoeveel mensen, sinds wanneer en wie kon erbij? Schrijf het meteen op, met tijden."],
  ["Schat het risico in", "Kan iemand er last van krijgen, zoals oplichting of schade? Hoe gevoeliger de gegevens en hoe meer mensen, hoe groter het risico."],
  ["Meld het binnen 72 uur", "Is er een risico voor mensen, dan meldt u het datalek binnen 72 uur na ontdekking bij de Autoriteit Persoonsgegevens. Weet u nog niet alles? Meld dan wat u weet en vul het later aan."],
  ["Informeer de mensen zelf bij een hoog risico", "Leg in gewone taal uit wat er gebeurde en wat zij kunnen doen, zoals een wachtwoord wijzigen of extra letten op nepmails."],
  ["Leg alles vast", "Houd een eigen overzicht bij van elk datalek, ook als u het niet hoefde te melden: wat er gebeurde, de gevolgen en wat u eraan deed."],
  ["Voorkom herhaling", "Werk software bij, zet inloggen in twee stappen aan, geef minder mensen toegang en bewaar geen gegevens die u niet meer nodig heeft."],
];

const voorkomen = [
  "Houd de website, plug-ins en de webshop altijd bijgewerkt.",
  "Zet inloggen in twee stappen aan voor beheer, mail en hosting.",
  "Gebruik voor elk account een eigen, lang wachtwoord en een wachtwoordmanager.",
  "Vraag alleen gegevens die u echt nodig heeft, en verwijder ze als u ze niet meer gebruikt.",
  "Zorg voor back-ups die u ook echt kunt terugzetten.",
  "Leg in een verwerkersovereenkomst vast wat uw webbouwer of hostingpartij doet bij een datalek.",
];

const FAQ: FaqItem[] = [
  {
    question: "Wie is verantwoordelijk bij een datalek op mijn website?",
    answer:
      "U als eigenaar van de website. U bepaalt welke gegevens u verzamelt en waarvoor, en daarmee bent u volgens de AVG de verwerkingsverantwoordelijke. U meldt het datalek bij de Autoriteit Persoonsgegevens en informeert zo nodig de betrokkenen.",
  },
  {
    question: "Is mijn webbouwer of hostingpartij dan nergens voor verantwoordelijk?",
    answer:
      "Wel voor de eigen taken. Een partij die gegevens voor u bewaart of verwerkt, is een verwerker. Die moet de gegevens goed beveiligen, alleen doen wat u afspreekt en u zonder onredelijke vertraging laten weten als er een datalek is.",
  },
  {
    question: "Moet ik elk datalek melden?",
    answer:
      "Nee. U meldt het bij de Autoriteit Persoonsgegevens als het datalek een risico vormt voor mensen. Is dat risico onwaarschijnlijk, dan hoeft u niet te melden. U legt elk datalek wel vast in uw eigen overzicht.",
  },
  {
    question: "Hoe snel moet ik een datalek melden?",
    answer:
      "Binnen 72 uur nadat u het ontdekt. Weet u dan nog niet alles, meld dan wat u weet en vul de melding later aan.",
  },
  {
    question: "Wat riskeer ik als ik een datalek niet meld?",
    answer:
      "De Autoriteit Persoonsgegevens kan een boete opleggen. Voor het niet nakomen van de meldplicht kan die in theorie oplopen tot 10 miljoen euro of 2% van de wereldwijde jaaromzet, als dat hoger is. Daarnaast kunnen betrokkenen schadevergoeding eisen.",
  },
];

const P = "font-lato mt-4 text-lg leading-relaxed text-slate-300";
const H2 = "font-sora text-[clamp(1.6rem,3.4vw,2.3rem)] font-bold leading-tight tracking-tight text-white";
const LINK = "font-bold text-[#FF9A3D] underline underline-offset-4 hover:text-white";

function Lijst({ items, teken = "•" }: { items: string[]; teken?: string }) {
  return (
    <ul className="font-lato mt-5 space-y-3 text-lg leading-relaxed text-slate-300">
      {items.map((x) => (
        <li key={x} className="flex gap-3">
          <span className="shrink-0 font-bold text-[#FF9A3D]" aria-hidden>{teken}</span>
          <span>{x}</span>
        </li>
      ))}
    </ul>
  );
}

export default function DatalekPagina() {
  return (
    <div className="bg-black text-white">
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Article",
            "@id": `${SITE_URL}/datalek#artikel`,
            headline: "Datalek: uitleg, gevolgen, wat u doet en wie verantwoordelijk is",
            inLanguage: "nl",
            image: `${SITE_URL}/datalek/deur.webp`,
            url: `${SITE_URL}/datalek`,
            publisher: { "@id": `${SITE_URL}/#organization` },
            author: { "@id": `${SITE_URL}/#organization` },
          },
          buildFaqPageSchema(FAQ),
        ]}
      />

      <section className="px-6 pb-12 pt-28 md:px-10 md:pt-36">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <p className="font-lato font-bold text-[#FF9A3D]">Privacy en beveiliging</p>
            <h1 className="font-sora mt-3 text-[clamp(2.2rem,5.5vw,3.6rem)] font-bold leading-[1.08] tracking-tight">
              Datalek: wat is het en wat doet u eraan?
            </h1>
            <p className="font-lato mt-6 max-w-xl text-xl leading-relaxed text-slate-300">
              Een lek is snel gebeurd, en dan telt elk uur. Lees wat een datalek is, wat de gevolgen zijn, wat u in de
              eerste 72 uur doet en wie waarvoor verantwoordelijk is.
            </p>
            <a href="#stappen" className="font-lato mt-8 inline-flex min-h-[52px] items-center rounded-xl bg-[#FF9A3D] px-7 font-bold text-black transition hover:bg-white">
              Naar het stappenplan
            </a>
          </div>
          <Image
            src="/datalek/deur.webp"
            alt="Een geschrokken gezichtje probeert een deur dicht te duwen waar cijfers en een alarmlicht doorheen naar buiten stromen."
            width={924}
            height={1010}
            priority
            sizes="(min-width: 1024px) 460px, 90vw"
            className="mx-auto w-full max-w-[460px]"
          />
        </div>
      </section>

      <section className="border-t border-white/10 px-6 py-16 md:px-10">
        <div className="mx-auto max-w-3xl">
          <h2 className={H2}>Wat is een datalek?</h2>
          <p className={P}>
            Een datalek is elke beveiligingsfout waardoor persoonsgegevens kwijtraken, worden veranderd of bij iemand
            terechtkomen die ze niet mag zien. Dat hoeft geen hack te zijn. Een mail naar de verkeerde persoon telt ook.
          </p>
          <Lijst items={voorbeelden} />
        </div>
      </section>

      <section className="border-t border-white/10 px-6 py-16 md:px-10">
        <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
          <div className="rounded-3xl border border-white/15 bg-white/[0.04] p-7">
            <h2 className="font-sora text-2xl font-bold">Gevolgen voor de mensen in de gegevens</h2>
            <Lijst items={gevolgenMensen} />
          </div>
          <div className="rounded-3xl border border-white/15 bg-white/[0.04] p-7">
            <h2 className="font-sora text-2xl font-bold">Gevolgen voor uw bedrijf</h2>
            <Lijst items={gevolgenBedrijf} />
          </div>
        </div>
      </section>

      <section id="stappen" className="scroll-mt-24 border-t border-white/10 px-6 py-16 md:px-10">
        <div className="mx-auto max-w-3xl">
          <h2 className={H2}>Wat doet u bij een datalek?</h2>
          <ol className="mt-8 space-y-4">
            {stappen.map(([kop, tekst], i) => (
              <li key={kop} className="flex gap-5 rounded-2xl border border-white/15 bg-white/[0.04] p-6">
                <span className="font-sora flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FF9A3D] text-lg font-bold text-black" aria-hidden>{i + 1}</span>
                <div>
                  <h3 className="font-sora text-xl font-bold">{kop}</h3>
                  <p className="font-lato mt-2 text-lg leading-relaxed text-slate-300">{tekst}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className={P}>
            U meldt een datalek via de website van de{" "}
            <a href="https://www.autoriteitpersoonsgegevens.nl" className={LINK} rel="noopener" target="_blank">Autoriteit Persoonsgegevens</a>.
            Is er geld gestolen of geprobeerd te stelen, waarschuw dan ook de bank en meld het bij de{" "}
            <a href="https://www.fraudehelpdesk.nl/" className={LINK} rel="noopener" target="_blank">Fraudehelpdesk</a> of de politie.
          </p>
        </div>
      </section>

      <section className="border-t border-white/10 px-6 py-16 md:px-10">
        <div className="mx-auto max-w-5xl">
          <h2 className={H2}>Wie is verantwoordelijk?</h2>
          <p className={`${P} max-w-3xl`}>
            De AVG kent twee rollen. Wie bepaalt welke gegevens worden verzameld en waarvoor, is de
            verwerkingsverantwoordelijke. Wie de gegevens in opdracht bewaart of verwerkt, is de verwerker.
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="min-w-0 rounded-3xl bg-white p-6 text-black sm:p-7">
              <p className="font-lato text-sm font-bold uppercase tracking-wide text-slate-600">U, de eigenaar van de website</p>
              <h3 lang="nl" className="font-sora mt-2 hyphens-auto break-words text-xl font-bold sm:text-2xl">Verwerkingsverantwoordelijke</h3>
              <ul className="font-lato mt-4 list-disc space-y-2 pl-5 text-lg leading-relaxed text-slate-800">
                <li>Bepaalt welke gegevens de website vraagt en wat ermee gebeurt.</li>
                <li>Meldt een datalek bij de Autoriteit Persoonsgegevens en informeert zo nodig de betrokkenen.</li>
                <li>Houdt een overzicht bij van alle datalekken.</li>
                <li>Kiest partijen die de gegevens goed beveiligen, en sluit met hen een verwerkersovereenkomst.</li>
              </ul>
            </div>
            <div className="min-w-0 rounded-3xl border border-white/20 p-6 sm:p-7">
              <p className="font-lato text-sm font-bold uppercase tracking-wide text-slate-400">Uw webbouwer of hostingpartij</p>
              <h3 lang="nl" className="font-sora mt-2 hyphens-auto break-words text-xl font-bold sm:text-2xl">Verwerker</h3>
              <ul className="font-lato mt-4 list-disc space-y-2 pl-5 text-lg leading-relaxed text-slate-300">
                <li>Beveiligt de gegevens die hij voor u bewaart of verwerkt.</li>
                <li>Gebruikt de gegevens alleen zoals met u is afgesproken.</li>
                <li>Laat u zonder onredelijke vertraging weten dat er een datalek is, en helpt u met de melding.</li>
              </ul>
            </div>
          </div>
          <p className={`${P} max-w-3xl`}>
            De eindverantwoordelijkheid ligt dus bij u als eigenaar. Maar de verwerker blijft verantwoordelijk voor zijn
            eigen taken. Heeft die zijn werk niet goed gedaan, dan kan ook hij aansprakelijk zijn. Zo staat het in de{" "}
            <a href={AVG} className={LINK} rel="noopener" target="_blank">AVG</a>, artikel 28, 33 en 82. Bent u klant van Allesis? Dan staan de afspraken in{" "}
            <Link href="/voorwaarden#aansprakelijkheid" className={LINK}>artikel 9 en 10 van onze voorwaarden</Link>.
          </p>
        </div>
      </section>

      <section className="border-t border-white/10 px-6 py-16 md:px-10">
        <div className="mx-auto max-w-3xl">
          <h2 className={H2}>Een datalek voorkomen</h2>
          <Lijst items={voorkomen} teken="✓" />
          <p className={P}>
            Meer over de melding zelf leest u in{" "}
            <Link href="/cybersecurity/datalek-melden" className={LINK}>Datalek? Zo handelt u volgens de AVG</Link>.
          </p>
        </div>
      </section>

      <section className="border-t border-white/10 px-6 py-16 md:px-10" aria-labelledby="faq-heading">
        <div className="mx-auto max-w-3xl">
          <h2 id="faq-heading" className={H2}>Veelgestelde vragen</h2>
          <div className="mt-8 space-y-4">
            {FAQ.map((f) => (
              <div key={f.question} className="rounded-2xl border border-white/15 bg-white/[0.04] p-6">
                <h3 className="font-sora text-xl font-bold">{f.question}</h3>
                <p className="font-lato mt-3 text-lg leading-relaxed text-slate-300">{f.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 px-6 py-16 md:px-10">
        <div className="mx-auto max-w-3xl rounded-3xl bg-[#FF9A3D] p-8 text-black md:p-10">
          <h2 className="font-sora text-3xl font-bold leading-tight">Twijfelt u of er iets is gelekt?</h2>
          <p className="font-lato mt-3 text-lg leading-relaxed">
            Stuur ons een bericht. We kijken met u mee wat er gebeurde en wat u moet doen. Dit is algemene informatie en
            geen juridisch advies.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a href={WHATSAPP_LINK} className="font-lato inline-flex min-h-[52px] items-center justify-center rounded-xl bg-black px-7 font-bold text-white hover:bg-slate-800">WhatsApp</a>
            <a href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Vraag over een datalek")}`} className="font-lato inline-flex min-h-[52px] items-center justify-center rounded-xl border-2 border-black px-7 font-bold text-black hover:bg-black hover:text-white">Mail {CONTACT_EMAIL}</a>
          </div>
        </div>
      </section>
    </div>
  );
}
