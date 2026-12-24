import { PARTICULIER_KLEINE_LETTERTJES } from "@/lib/particulier";
import type { Metadata } from "next";
import Link from "next/link";
import { VoorwaardenDelen } from "@/components/delen/Juridisch";
import SubpageHero from "@/components/subpage/SubpageHero";
import { Reveal } from "@/components/subpage/Reveal";
import { delenAan } from "@/lib/delen/aan";
import { pageAlternates, SITE_URL } from "@/lib/seo-config";

export const metadata: Metadata = {
  title: "Voorwaarden & Disclaimer — gratis one-pager",
  description:
    "Voorwaarden van Allesis: gratis pakketten, de 24-uurs belofte, aansprakelijkheid, verwerking van persoonsgegevens en de algemene disclaimer.",
  alternates: pageAlternates("/voorwaarden"),
  openGraph: {
    images: ["/opengraph-image"],
    title: "Voorwaarden & Disclaimer | Allesis",
    description: "Volledige voorwaarden rondom het gratis pakket, de 24-uurs belofte en de algemene disclaimer.",
    url: `${SITE_URL}/voorwaarden`,
    locale: "nl_NL",
    type: "website",
  },
};

function HighlightBox({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border-2 border-[#FED7AA] bg-[#FFF8F0] p-6">
      <h3 className="font-sora text-base font-extrabold text-[#92400E]">{title}</h3>
      <div className="font-lato mt-2 text-sm leading-relaxed text-[#B45309]">{children}</div>
    </div>
  );
}

function BlueBox({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border-2 p-6" style={{ borderColor: "#B5CFFF", backgroundColor: "#EFF5FF" }}>
      <p className="font-lato text-sm leading-relaxed" style={{ color: "#083A9C" }}>{children}</p>
    </div>
  );
}

function Bullets({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="font-lato mt-4 space-y-2.5 text-neutral-mid">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3 leading-relaxed">
          <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function VoorwaardenPage() {
  return (
    <>
      <SubpageHero
        eyebrow="Allesis.nl · KvK 52339831 · Versie december 2026"
        title="Voorwaarden &"
        titleAccent="Disclaimer"
        subtitle="De volledige voorwaarden rondom ons gratis one-pager pakket, de 24-uurs belofte en de algemene disclaimer."
        backgroundImage="https://images.pexels.com/photos/5669602/pexels-photo-5669602.jpeg"
        accentColor="#0B4FD0"
      />

      <Reveal className="bg-white px-6 py-16 md:px-10 md:py-20">
        <div className="mx-auto max-w-3xl">
          {/* 1. GRATIS PAKKET */}
          <section>
            <h2 className="font-sora text-2xl font-extrabold text-neutral-dark">1. Het gratis one-pager pakket*</h2>

            <div className="mt-6">
              <HighlightBox title="* Capaciteitsvoorbehoud — lees dit goed">
                Allesis biedt een gratis one-pager aan onder de volgende voorwaarden. Door een gratis website aan te
                vragen gaat u akkoord met deze voorwaarden. Bij twijfel kunt u contact opnemen via{" "}
                <a href="mailto:info@allesis.nl" className="font-bold text-ssf-orange underline">
                  info@allesis.nl
                </a>
                .
              </HighlightBox>
            </div>

            <h3 className="font-sora mt-8 text-base font-bold text-neutral-dark">1.1 Wat is inbegrepen</h3>
            <Bullets
              items={[
                "Bouw van een professionele one-pager (enkelvoudige pagina)",
                "Mobielvriendelijk en AVG-compliant basisopzet",
                "SSL-certificaat",
                "Contactformulier",
                "Online binnen 24 uur na tijdige aanlevering van content en logo**",
              ]}
            />

            <h3 className="font-sora mt-8 text-base font-bold text-neutral-dark">1.2 Wat op uw site verschijnt</h3>
            <p className="font-lato mt-3 leading-relaxed text-neutral-mid">
              Op elke gratis website van Allesis verschijnt het volgende element, waar u bij de aanvraag mee akkoord gaat:
            </p>
            <Bullets
              items={[
                'Allesis-branding in de footer: "Webdesign door Allesis.nl"',
              ]}
            />
            <p className="font-lato mt-3 leading-relaxed text-neutral-mid">
              Deze vermelding is niet verwijderbaar binnen het gratis pakket. Wenst u een website zonder deze
              vermelding? Kies dan voor het Starter pakket (€299 eenmalig).
            </p>

            <h3 className="font-sora mt-8 text-base font-bold text-neutral-dark">1.3 Hosting</h3>
            <p className="font-lato mt-3 leading-relaxed text-neutral-mid">
              De bouw is gratis. Hosting wordt apart gefactureerd à €20 per maand exclusief btw, inclusief SSL. Mailhosting is optioneel en kost €15 per jaar exclusief btw. Hosting is
              jaarlijks opzegbaar na het eerste jaar.
            </p>

            <div className="mt-8">
              <HighlightBox title="⚠️ Recht tot weigering*">
                Allesis behoudt zich uitdrukkelijk het recht voor om een aanvraag voor een gratis website te weigeren in
                de volgende gevallen:
              </HighlightBox>
            </div>
            <Bullets
              items={[
                <>
                  <strong className="text-neutral-dark">Capaciteit:</strong> Wanneer de beschikbare capaciteit het niet
                  toelaat om binnen een redelijke termijn te leveren
                </>,
                <>
                  <strong className="text-neutral-dark">Inhoud:</strong> Wanneer de gewenste website-inhoud in strijd is
                  met onze waarden, de wet, of de AVG-regelgeving
                </>,
                <>
                  <strong className="text-neutral-dark">Werkwijze:</strong> Wanneer de aanvraag niet past binnen onze
                  werkwijze of kwaliteitsstandaarden
                </>,
                <>
                  <strong className="text-neutral-dark">Misbruik:</strong> Bij herhaalde of misbruik-gerelateerde
                  aanvragen
                </>,
              ]}
            />
            <p className="font-lato mt-3 leading-relaxed text-neutral-mid">
              Bij weigering ontvangt u hiervan bericht per e-mail, zonder verdere opgave van reden. Er bestaat geen recht
              op compensatie bij weigering van het gratis pakket.
            </p>
          </section>

          <hr className="my-12 border-neutral-light" />

          {/* 2. 24 UUR */}
          <section>
            <h2 className="font-sora text-2xl font-extrabold text-neutral-dark">2. Online binnen 24 uur**</h2>
            <div className="mt-6">
              <BlueBox>
                ** &quot;Online binnen 24 uur&quot; is een streefdoel dat geldt onder specifieke voorwaarden. Er kunnen
                geen rechten worden ontleend aan deze termijn.
              </BlueBox>
            </div>
            <p className="font-lato mt-6 leading-relaxed text-neutral-mid">
              De 24-uurs termijn geldt uitsluitend wanneer aan alle volgende voorwaarden is voldaan:
            </p>
            <Bullets
              items={[
                "De aanvraag wordt ingediend op een Nederlandse werkdag (ma–vr, uitgezonderd feestdagen)",
                "Alle benodigde content wordt tijdig aangeleverd: logo (PNG/SVG), teksten, contactgegevens en eventuele foto's",
                "Er zijn geen technische complicaties met domein of hosting",
                "Er is geen wachtrij door hoge capaciteitsvraag",
              ]}
            />
            <p className="font-lato mt-3 leading-relaxed text-neutral-mid">
              Bij aanvragen in het weekend of op feestdagen geldt de eerstvolgende werkdag als startpunt. Bij
              onvolledige aanlevering van content wordt de termijn opgeschort.
            </p>
          </section>

          <hr className="my-12 border-neutral-light" />

          {/* 3. ALGEMEEN */}
          <section>
            <h2 className="font-sora text-2xl font-extrabold text-neutral-dark">3. Algemene disclaimer</h2>

            <h3 className="font-sora mt-6 text-base font-bold text-neutral-dark">3.1 Aansprakelijkheid</h3>
            <p className="font-lato mt-3 leading-relaxed text-neutral-mid">
              Allesis spant zich in om nauwkeurige en actuele informatie op allesis.nl te plaatsen. Ondanks deze
              zorgvuldigheid kan Allesis niet garanderen dat alle informatie te allen tijde correct, volledig of actueel
              is. Allesis aanvaardt geen aansprakelijkheid voor schade die voortvloeit uit het gebruik van of het
              vertrouwen op de informatie op deze website.
            </p>

            <h3 className="font-sora mt-6 text-base font-bold text-neutral-dark">3.2 Externe links</h3>
            <p className="font-lato mt-3 leading-relaxed text-neutral-mid">
              Allesis.nl bevat links naar externe websites, waaronder savedsouls-foundation.org. Allesis is niet
              verantwoordelijk voor de inhoud van externe websites en aanvaardt hiervoor geen aansprakelijkheid.
            </p>

            <h3 className="font-sora mt-6 text-base font-bold text-neutral-dark">3.3 Intellectueel eigendom</h3>
            <p className="font-lato mt-3 leading-relaxed text-neutral-mid">
              Alle inhoud op allesis.nl — teksten, ontwerpen, logo&apos;s en afbeeldingen — is eigendom van Allesis of
              wordt gebruikt met toestemming. Niets mag worden overgenomen zonder schriftelijke toestemming.
            </p>

            <h3 className="font-sora mt-6 text-base font-bold text-neutral-dark">3.4 Beschikbaarheid</h3>
            <p className="font-lato mt-3 leading-relaxed text-neutral-mid">
              Allesis streeft naar maximale beschikbaarheid van haar diensten maar kan geen 100% uptime garanderen.
              Gepland onderhoud wordt waar mogelijk vooraf aangekondigd.
            </p>
          </section>

          <hr className="my-12 border-neutral-light" />

          {/* 4. AVG */}
          <section>
            <h2 className="font-sora text-2xl font-extrabold text-neutral-dark">4. Privacy & AVG</h2>
            <p className="font-lato mt-6 leading-relaxed text-neutral-mid">
              Allesis verwerkt persoonsgegevens conform de Algemene Verordening Gegevensbescherming (AVG). Via het
              contactformulier ingediende gegevens worden uitsluitend gebruikt voor het afhandelen van uw aanvraag en
              worden nooit aan derden verkocht.
            </p>
            <p className="font-lato mt-3 leading-relaxed text-neutral-mid">
              Lees onze volledige{" "}
              <Link href="/privacy" className="font-semibold text-primary hover:underline">
                Privacyverklaring
              </Link>{" "}
              voor meer informatie.
            </p>
          </section>

          <hr className="my-12 border-neutral-light" />

          {/* 5. KERSTACTIE (voorheen Black Friday) — anker #black-friday blijft voor bestaande links */}
          <section id="black-friday" className="scroll-mt-28">
            <h2 className="font-sora text-2xl font-extrabold text-neutral-dark">5. Kerst- en nieuwjaarsactie: gratis website bij overstap</h2>
            <p className="font-lato mt-6 leading-relaxed text-neutral-mid">
              Wie tot en met 31 januari 2027 zijn hosting naar Allesis overzet, krijgt een nieuwe website zonder
              bouwkosten. Hiervoor gelden de volgende voorwaarden:
            </p>
            <Bullets
              items={[
                "Hosting bij Allesis à €20 per maand exclusief btw, met een looptijd van minimaal 1 jaar.",
                "Inbegrepen: een complete website met meerdere pagina's, contactformulier, SSL-certificaat, mobielvriendelijk ontwerp en basis-SEO.",
                "Elke soort website valt onder de actie, ook webshops, betaalintegraties, koppelingen en maatwerk, tot maximaal 80 uur werk. Vraagt de website meer, dan spreken we vooraf een eerlijke prijs af. U zit nergens aan vast voordat u akkoord geeft.",
                "Zegt u de hosting op, dan wordt de website inactief en vervalt deze. In de eerste 24 maanden kan de website niet worden verhuisd of overgedragen, in verband met onze bouwkosten.",
                "De aanvraag moet uiterlijk 31 januari 2027 binnen zijn. Allesis kan een aanvraag zonder opgave van reden weigeren.",
              ]}
            />
          </section>

          <hr className="my-12 border-neutral-light" />

          <section id="gratis-website-bij-hosting" className="scroll-mt-28">
            <h2 className="font-sora text-2xl font-extrabold text-neutral-dark">6. Gratis website bij hosting</h2>
            <p className="font-lato mt-6 leading-relaxed text-neutral-mid">
              Bij de hostingpakketten Zorgeloos en Pro bouwt Allesis uw website zonder bouwkosten. Hiervoor gelden de volgende
              voorwaarden:
            </p>
            <Bullets
              items={[
                "U neemt hosting af bij Allesis à €20 per maand exclusief btw, met een looptijd van minimaal 1 jaar. Daarna is de hosting jaarlijks opzegbaar.",
                "Betalen kan per jaar vooruit of per maand. Bij maandelijkse betaling geldt dezelfde minimale looptijd van 12 maanden: u betaalt bij bestellen de eerste maand en ontvangt daarna elke maand een factuur met betaallink. Bij tussentijds stoppen binnen de eerste 12 maanden blijven de resterende maanden verschuldigd.",
                "De website is onlosmakelijk verbonden aan de hosting. Zegt u de hosting op, dan wordt de website inactief en vervalt deze.",
                "In de eerste 24 maanden na oplevering kan de website niet naar u of een andere partij worden verhuisd of overgedragen, in verband met de bouwkosten die Allesis maakt. Uw domeinnaam blijft altijd van u.",
                "Inbegrepen: elke soort website, zoals een bedrijfssite, webshop, boekingssysteem, koppelingen of ander maatwerk, tot maximaal 80 uur werk. Inclusief SSL-certificaat, mobielvriendelijk ontwerp en basis-SEO.",
                "Mailhosting is niet inbegrepen en kost €15 per jaar exclusief btw (bij het pakket Pro wel inbegrepen).",
                "Vraagt een website meer dan 80 uur werk, dan hoort u dat vooraf en spreken we een eerlijke prijs af voor het meerwerk. U zit nergens aan vast voordat u akkoord geeft.",
                "Allesis kan een aanvraag zonder opgave van reden weigeren.",
              ]}
            />
            <div id="express" className="scroll-mt-28">
              <h3 className="font-sora mt-10 text-xl font-bold text-neutral-dark">Express-aanbieding: eerste 12 maanden voor € 99</h3>
              <p className="font-lato mt-4 leading-relaxed text-neutral-mid">
                Voor de eerste 50 aanmeldingen kost het pakket Zorgeloos, met gratis website, het eerste jaar € 99 exclusief btw. De voorwaarden
                hierboven gelden ook, met deze afwijkingen:
              </p>
              <Bullets
                items={[
                  "U betaalt de eerste 12 maanden ineens: € 99 exclusief btw (€ 119,79 inclusief 21% btw).",
                  "Vanaf maand 13 kost de hosting € 20 exclusief btw per maand (€ 24,20 inclusief btw). U kunt de hosting opzeggen tegen het einde van de eerste 12 maanden en daarna elk jaar.",
                  "De aanbieding geldt voor de eerste 50 aanmeldingen, op volgorde van binnenkomst. Zijn die vergeven, dan halen we de aanbieding van de site.",
                  "Mailhosting is niet inbegrepen. Het mailpakket op uw eigen domeinnaam kunt u erbij nemen voor € 15 exclusief btw per jaar (€ 18,15 inclusief btw).",
                ]}
              />
            </div>
          </section>

          <hr className="my-12 border-neutral-light" />

          <section id="particulier" className="scroll-mt-28">
            <h2 className="font-sora text-2xl font-extrabold text-neutral-dark">7. Thema-sites voor particulieren</h2>
            <p className="font-lato mt-6 leading-relaxed text-neutral-mid">
              Voor particulieren maakt Allesis thema-sites zonder bouwkosten, zoals een huis te koop-site, geboortesite, in
              memoriam-site (ook voor huisdieren) of loterijpot-pagina. Hiervoor gelden de volgende voorwaarden:
            </p>
            <Bullets
              items={PARTICULIER_KLEINE_LETTERTJES}
            />
          </section>

          <hr className="my-12 border-neutral-light" />

          <section id="acceptatie" className="scroll-mt-28">
            <h2 className="font-sora text-2xl font-extrabold text-neutral-dark">8. Acceptatie en inhoud</h2>
            <Bullets
              items={[
                "Alle aanvragen en bestellingen, zakelijk en particulier, gebeuren op basis van acceptatie. Allesis kan een aanvraag altijd weigeren, zonder opgave van reden.",
                "Allesis bouwt en host geen websites met haatdragende, discriminerende of illegale inhoud, of inhoud die aanzet tot geweld of in strijd is met de wet.",
                "Blijkt een website achteraf zulke inhoud te bevatten, dan kan Allesis de website direct offline halen. Reeds betaalde bedragen worden in dat geval niet terugbetaald.",
              ]}
            />
          </section>

          <hr className="my-12 border-neutral-light" />

          <section id="aansprakelijkheid" className="scroll-mt-28">
            <h2 className="font-sora text-2xl font-extrabold text-neutral-dark">9. Verantwoordelijkheid en aansprakelijkheid</h2>
            <h3 className="font-sora mt-6 text-base font-bold text-neutral-dark">9.1 Verantwoordelijkheid van de klant</h3>
            <p className="font-lato mt-3 leading-relaxed text-neutral-mid">De klant is zelf verantwoordelijk voor:</p>
            <ol className="font-lato mt-3 list-[lower-alpha] space-y-2 pl-6 leading-relaxed text-neutral-mid">
                <li>de inhoud van zijn site en het gebruik daarvan;</li>
                <li>naleving van wet- en regelgeving, waaronder de AVG, cookieregels en het consumentenrecht voor webwinkels;</li>
                <li>de gegevens die hij verzamelt en verwerkt, en het melden van een datalek aan de toezichthouder en aan betrokkenen;</li>
                <li>het veilig bewaren van zijn wachtwoorden en inloggegevens;</li>
                <li>een eigen kopie (back-up) van belangrijke gegevens.</li>
            </ol>
            <h3 className="font-sora mt-6 text-base font-bold text-neutral-dark">9.2 Inspanningsverplichting</h3>
            <p className="font-lato mt-3 leading-relaxed text-neutral-mid">
              Allesis voert haar diensten uit met de zorg van een redelijk handelend, vakbekwaam dienstverlener. Allesis garandeert niet dat de dienst ononderbroken of foutloos werkt, of dat de site niet wordt gehackt of misbruikt.
            </p>
            <h3 className="font-sora mt-6 text-base font-bold text-neutral-dark">9.3 Maximum</h3>
            <p className="font-lato mt-3 leading-relaxed text-neutral-mid">
              De totale aansprakelijkheid van Allesis is per gebeurtenis, of reeks samenhangende gebeurtenissen, beperkt tot het bedrag dat de klant in de 12 maanden voorafgaand aan de gebeurtenis voor de betrokken dienst aan Allesis heeft betaald. Bij een gratis dienst is dat maximum € 100.
            </p>
            <h3 className="font-sora mt-6 text-base font-bold text-neutral-dark">9.4 Uitgesloten schade</h3>
            <p className="font-lato mt-3 leading-relaxed text-neutral-mid">Allesis is niet aansprakelijk voor:</p>
            <ol className="font-lato mt-3 list-[lower-alpha] space-y-2 pl-6 leading-relaxed text-neutral-mid">
                <li>gemiste omzet, winst of besparingen, en reputatieschade;</li>
                <li>verlies of beschadiging van gegevens, voor zover de klant geen eigen kopie heeft;</li>
                <li>boetes en andere sancties die een toezichthouder aan de klant oplegt;</li>
                <li>schade door een hack of inbreuk, terwijl Allesis passende beveiligingsmaatregelen had genomen;</li>
                <li>tekortkomingen van derden die Allesis inschakelt, zoals hosting-, e-mail- en betaaldiensten, voor zover Allesis deze met redelijke zorg heeft gekozen;</li>
                <li>handelen of nalaten van de klant of van personen die hij toegang heeft gegeven.</li>
            </ol>
            <h3 className="font-sora mt-6 text-base font-bold text-neutral-dark">9.5 Melding en verval</h3>
            <p className="font-lato mt-3 leading-relaxed text-neutral-mid">
              De klant meldt schade schriftelijk, bijvoorbeeld per e-mail aan info@allesis.nl, binnen 30 dagen nadat hij die heeft ontdekt of had kunnen ontdekken. Een zakelijke klant kan na 12 maanden vanaf het ontstaan van de schade geen vergoeding meer vorderen.
            </p>
            <h3 className="font-sora mt-6 text-base font-bold text-neutral-dark">9.6 Vrijwaring</h3>
            <p className="font-lato mt-3 leading-relaxed text-neutral-mid">
              De zakelijke klant vrijwaart Allesis tegen aanspraken van derden die voortvloeien uit de inhoud van zijn site, zijn gegevens of zijn gebruik van de dienst in strijd met de wet of deze voorwaarden. Hij vergoedt ook de redelijke kosten van verweer. Dit geldt niet voor zover de aanspraak het gevolg is van een verwijtbare fout van Allesis.
            </p>
            <h3 className="font-sora mt-6 text-base font-bold text-neutral-dark">9.7 Overmacht</h3>
            <p className="font-lato mt-3 leading-relaxed text-neutral-mid">
              Allesis is niet aansprakelijk voor een tekortkoming die niet aan haar is toe te rekenen, zoals uitval van internet, stroom of netwerken, storingen bij leveranciers, grootschalige cyberaanvallen die ondanks passende maatregelen optreden, en overheidsmaatregelen.
            </p>
            <h3 className="font-sora mt-6 text-base font-bold text-neutral-dark">9.8 Uitzonderingen</h3>
            <p className="font-lato mt-3 leading-relaxed text-neutral-mid">
              De beperkingen in dit artikel gelden niet bij opzet of bewuste roekeloosheid van Allesis of haar leidinggevenden. Ze gelden ook niet voor zover de wet dat dwingend voorschrijft. Voor een klant die consument is, blijven de wettelijke rechten onverlet.
            </p>
            <h3 className="font-sora mt-6 text-base font-bold text-neutral-dark">9.9 Derden</h3>
            <p className="font-lato mt-3 leading-relaxed text-neutral-mid">
              Medewerkers en door Allesis ingeschakelde derden kunnen zich op dit artikel beroepen.
            </p>
          </section>

          <hr className="my-12 border-neutral-light" />

          <section id="persoonsgegevens" className="scroll-mt-28">
            <h2 className="font-sora text-2xl font-extrabold text-neutral-dark">10. Verwerkersovereenkomst</h2>
            <h3 className="font-sora mt-6 text-base font-bold text-neutral-dark">10.1 Rollen</h3>
            <p className="font-lato mt-3 leading-relaxed text-neutral-mid">
              Verwerkt Allesis bij de uitvoering persoonsgegevens in opdracht van de klant, dan is de klant verwerkingsverantwoordelijke en Allesis verwerker. Dit artikel vormt samen met de <a href="#bijlage-verwerking" className="font-semibold text-primary hover:underline">Bijlage</a> de verwerkersovereenkomst als bedoeld in artikel 28 lid 3 AVG.
            </p>
            <h3 className="font-sora mt-6 text-base font-bold text-neutral-dark">10.2 Instructies</h3>
            <p className="font-lato mt-3 leading-relaxed text-neutral-mid">
              Allesis verwerkt gegevens alleen om de overeengekomen dienst uit te voeren en op instructie van de klant, tenzij de wet iets anders vereist. Onderwerp, duur, aard en doel van de verwerking, de soorten gegevens en de categorieën betrokkenen staan in de Bijlage.
            </p>
            <h3 className="font-sora mt-6 text-base font-bold text-neutral-dark">10.3 Geheimhouding</h3>
            <p className="font-lato mt-3 leading-relaxed text-neutral-mid">
              Allesis zorgt dat iedereen die toegang tot de gegevens heeft, gebonden is aan geheimhouding.
            </p>
            <h3 className="font-sora mt-6 text-base font-bold text-neutral-dark">10.4 Beveiliging</h3>
            <p className="font-lato mt-3 leading-relaxed text-neutral-mid">
              Allesis treft passende technische en organisatorische maatregelen (artikel 32 AVG), zoals beschreven in de Bijlage. De klant beoordeelt zelf of dit niveau past bij de gegevens die hij laat verwerken.
            </p>
            <h3 className="font-sora mt-6 text-base font-bold text-neutral-dark">10.5 Subverwerkers</h3>
            <p className="font-lato mt-3 leading-relaxed text-neutral-mid">
              De klant geeft algemene toestemming voor het inschakelen van subverwerkers, zoals hosting-, e-mail- en betaalpartijen. Op verzoek verstrekt Allesis een lijst. Bij wijzigingen informeert Allesis de klant, die binnen 14 dagen gemotiveerd bezwaar kan maken. Allesis legt subverwerkers dezelfde verplichtingen op.
            </p>
            <h3 className="font-sora mt-6 text-base font-bold text-neutral-dark">10.6 Datalek</h3>
            <p className="font-lato mt-3 leading-relaxed text-neutral-mid">
              De klant beslist of en hoe een datalek wordt gemeld aan de toezichthouder en aan betrokkenen, en doet die melding zelf. Allesis informeert de klant zonder onredelijke vertraging, en streeft naar uiterlijk 48 uur nadat zij van het datalek kennis heeft genomen. Zij verstrekt daarbij de informatie die zij dan heeft.
            </p>
            <h3 className="font-sora mt-6 text-base font-bold text-neutral-dark">10.7 Hulp</h3>
            <p className="font-lato mt-3 leading-relaxed text-neutral-mid">
              Allesis helpt de klant redelijkerwijs bij verzoeken van betrokkenen, bij een gegevensbeschermingseffectbeoordeling en bij het melden van datalekken. Het verstrekken van de informatie over een datalek (10.6) is inbegrepen. Overige hulp wordt vergoed tegen het geldende uurtarief, na voorafgaande melding van Allesis.
            </p>
            <h3 className="font-sora mt-6 text-base font-bold text-neutral-dark">10.8 Einde</h3>
            <p className="font-lato mt-3 leading-relaxed text-neutral-mid">
              Na afloop van de overeenkomst geeft Allesis de gegevens op verzoek terug of verwijdert ze binnen 30 dagen, tenzij de wet bewaring verplicht. Back-ups verdwijnen in de reguliere cyclus.
            </p>
            <h3 className="font-sora mt-6 text-base font-bold text-neutral-dark">10.9 Controle</h3>
            <p className="font-lato mt-3 leading-relaxed text-neutral-mid">
              Allesis stelt de informatie beschikbaar die nodig is om naleving aan te tonen. Een audit is maximaal eens per jaar mogelijk, met 30 dagen aankondiging, op kosten van de klant, onder geheimhouding en zonder onredelijke verstoring van de bedrijfsvoering.
            </p>
            <h3 className="font-sora mt-6 text-base font-bold text-neutral-dark">10.10 Buiten de EER</h3>
            <p className="font-lato mt-3 leading-relaxed text-neutral-mid">
              Allesis geeft gegevens alleen door naar landen buiten de Europese Economische Ruimte met de wettelijk vereiste waarborgen.
            </p>
            <h3 className="font-sora mt-6 text-base font-bold text-neutral-dark">10.11 Aansprakelijkheid</h3>
            <p className="font-lato mt-3 leading-relaxed text-neutral-mid">
              Artikel 9 geldt ook voor deze verwerkersovereenkomst. Rechten van betrokkenen volgens de wet blijven onverlet.
            </p>

            <div id="bijlage-verwerking" className="mt-8 scroll-mt-28 rounded-2xl border border-neutral-light bg-neutral-50 p-6">
              <h3 className="font-sora text-base font-bold text-neutral-dark">Bijlage bij artikel 10: wat Allesis verwerkt en hoe</h3>
              <h4 className="font-sora mt-5 text-sm font-bold text-neutral-dark">Onderwerp, aard en doel</h4>
              <ul className="font-lato mt-2 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-neutral-mid">
                <li>Het bouwen, hosten en onderhouden van de website van de klant en, als de klant dat afneemt, het hosten van zijn e-mail.</li>
                <li>Het opslaan, tonen en doorsturen van gegevens die via de website of e-mail van de klant binnenkomen, alleen om die diensten te leveren.</li>
              </ul>
              <h4 className="font-sora mt-5 text-sm font-bold text-neutral-dark">Duur</h4>
              <ul className="font-lato mt-2 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-neutral-mid">
                <li>Zolang de dienst loopt, plus de termijn uit artikel 10.8.</li>
              </ul>
              <h4 className="font-sora mt-5 text-sm font-bold text-neutral-dark">Soorten persoonsgegevens</h4>
              <ul className="font-lato mt-2 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-neutral-mid">
                <li>Naam en contactgegevens, zoals e-mailadres, telefoonnummer en adres.</li>
                <li>Berichten en andere inhoud die via formulieren of e-mail binnenkomen.</li>
                <li>Bestel- en factuurgegevens, als de site een webwinkel of boekingssysteem heeft.</li>
                <li>Inloggegevens van gebruikers, als de site accounts heeft.</li>
                <li>Technische gegevens, zoals IP-adressen en tijdstippen in logbestanden van de hosting.</li>
              </ul>
              <h4 className="font-sora mt-5 text-sm font-bold text-neutral-dark">Categorieën betrokkenen</h4>
              <ul className="font-lato mt-2 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-neutral-mid">
                <li>Bezoekers van de website van de klant.</li>
                <li>Klanten, leden en contactpersonen van de klant.</li>
                <li>Medewerkers van de klant die toegang hebben tot de site of e-mail.</li>
              </ul>
              <h4 className="font-sora mt-5 text-sm font-bold text-neutral-dark">Beveiligingsmaatregelen</h4>
              <ul className="font-lato mt-2 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-neutral-mid">
                <li>Alle verbindingen met de website lopen versleuteld (HTTPS).</li>
                <li>Gangbare beveiligingsinstellingen in de website, tegen onder meer het inladen in vreemde pagina&apos;s en het onterecht uitvoeren van scripts.</li>
                <li>Alleen mensen die het voor hun werk nodig hebben, krijgen toegang tot beheeromgevingen. Daarvoor gebruikt Allesis inloggen in twee stappen waar de leverancier dat aanbiedt.</li>
                <li>De software van websites wordt regelmatig bijgewerkt als er bekende zwakke plekken zijn.</li>
                <li>Hosting en e-mail lopen via gevestigde leveranciers die zelf beveiligingsmaatregelen en reservekopie&euml;n hebben.</li>
                <li>Iedereen die namens Allesis met de gegevens werkt, is aan geheimhouding gebonden.</li>
                <li>Allesis houdt een overzicht bij van beveiligingsincidenten en datalekken.</li>
              </ul>
            </div>
          </section>

          <hr className="my-12 border-neutral-light" />

          {/* 11. CONTACT */}
          <section>
            <h2 className="font-sora text-2xl font-extrabold text-neutral-dark">11. Contact</h2>
            <p className="font-lato mt-6 leading-relaxed text-neutral-mid">Vragen over deze voorwaarden? Neem contact op:</p>
            <Bullets
              items={[
                <>
                  E-mail:{" "}
                  <a href="mailto:info@allesis.nl" className="font-semibold text-primary hover:underline">
                    info@allesis.nl
                  </a>
                </>,
                "KvK: 52339831",
                "Adres: Spaarndamseweg 103, 2025 AM Haarlem",
              ]}
            />
          </section>

          {delenAan() && (
            <>
              <hr className="my-12 border-neutral-light" />
              <VoorwaardenDelen />
            </>
          )}
        </div>
      </Reveal>
    </>
  );
}
