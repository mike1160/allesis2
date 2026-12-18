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
            <p className="font-lato mt-6 leading-relaxed text-neutral-mid">
              Dit artikel geldt voor alle diensten van Allesis: bouw, hosting, mailhosting, onderhoud en advies, betaald of
              zonder vergoeding.
            </p>

            <h3 className="font-sora mt-6 text-base font-bold text-neutral-dark">9.1 Waar u zelf verantwoordelijk voor bent</h3>
            <Bullets
              items={[
                "De inhoud van uw website: teksten, foto's, prijzen, producten en alles wat u aanlevert of laat plaatsen. U zorgt dat u het recht heeft om die inhoud te gebruiken.",
                "Dat uw website voldoet aan de wet, zoals de AVG, de regels voor cookies en webwinkels, en uw eigen voorwaarden en privacyverklaring.",
                "Welke persoonsgegevens uw website verzamelt, waarvoor u ze gebruikt en hoe lang u ze bewaart. U bent daarvoor de verwerkingsverantwoordelijke volgens de AVG.",
                "Het melden van een datalek bij de Autoriteit Persoonsgegevens en het informeren van de betrokkenen, als dat nodig is.",
                "Het geheimhouden van uw wachtwoorden en inlogcodes, en het gebruik van inloggen in twee stappen waar Allesis of een leverancier dat aanbiedt.",
                "Het bewaren van een eigen kopie van gegevens die belangrijk voor u zijn, zoals bestellingen, klantgegevens en teksten.",
                "Het nakijken van uw website bij oplevering en na elke wijziging. Ziet u een fout, meld die dan direct.",
              ]}
            />

            <h3 className="font-sora mt-6 text-base font-bold text-neutral-dark">9.2 Wat Allesis doet</h3>
            <p className="font-lato mt-3 leading-relaxed text-neutral-mid">
              Allesis doet haar werk zo goed als redelijkerwijs mogelijk is en gebruikt daarbij gangbare beveiliging. Dat is
              een inspanningsverplichting: Allesis garandeert niet dat een website of dienst altijd beschikbaar, foutloos of
              onkwetsbaar voor aanvallen en datalekken is.
            </p>

            <h3 className="font-sora mt-6 text-base font-bold text-neutral-dark">9.3 Grens aan de aansprakelijkheid</h3>
            <p className="font-lato mt-3 leading-relaxed text-neutral-mid">
              Is Allesis toch aansprakelijk, dan alleen voor directe schade en tot hoogstens het bedrag dat u in de twaalf
              maanden voor de gebeurtenis aan Allesis heeft betaald voor de dienst waar de schade mee te maken heeft. Bij een
              dienst zonder vergoeding is dat hoogstens € 100. Heeft Allesis een verzekering die de schade dekt, dan is de
              aansprakelijkheid in elk geval beperkt tot wat de verzekeraar in dat geval uitkeert.
            </p>

            <h3 className="font-sora mt-6 text-base font-bold text-neutral-dark">9.4 Schade waarvoor Allesis niet aansprakelijk is</h3>
            <Bullets
              items={[
                "Indirecte schade en gevolgschade, zoals gemiste omzet of winst, gemiste besparingen, stilstand van uw bedrijf en schade aan uw naam.",
                "Verlies of beschadiging van gegevens.",
                "Boetes, dwangsommen en andere maatregelen die een toezichthouder aan u oplegt.",
                "Schade door een aanval, hack of datalek dat ondanks gangbare beveiliging plaatsvindt.",
                "Schade door leveranciers van Allesis, zoals hosting-, domein-, mail- en betaaldiensten, en door software van derden.",
                "Schade die ontstaat door inhoud, gegevens, instructies of handelingen van u of van mensen die namens u werken.",
              ]}
            />

            <h3 className="font-sora mt-6 text-base font-bold text-neutral-dark">9.5 Wanneer de grenzen niet gelden</h3>
            <p className="font-lato mt-3 leading-relaxed text-neutral-mid">
              De grenzen in 9.3 en 9.4 gelden niet bij opzet of bewuste roekeloosheid van de leiding van Allesis. Bent u
              consument, dan gelden ze alleen voor zover de wet dat toestaat.
            </p>

            <h3 className="font-sora mt-6 text-base font-bold text-neutral-dark">9.6 Op tijd melden</h3>
            <p className="font-lato mt-3 leading-relaxed text-neutral-mid">
              Meld schade zo snel mogelijk, en uiterlijk binnen 30 dagen nadat u haar ontdekte, per e-mail aan
              info@allesis.nl. Bent u ondernemer, dan vervalt uw recht op schadevergoeding een jaar nadat de schade is
              ontstaan.
            </p>

            <h3 className="font-sora mt-6 text-base font-bold text-neutral-dark">9.7 Aanspraken van anderen</h3>
            <p className="font-lato mt-3 leading-relaxed text-neutral-mid">
              Bent u ondernemer, dan beschermt u Allesis tegen aanspraken van anderen, zoals uw klanten, rechthebbenden en
              toezichthouders, die te maken hebben met uw inhoud, de gegevens die uw website verzamelt of uw eigen handelen.
              U vergoedt Allesis de redelijke kosten daarvan, ook van juridische hulp. Dit geldt niet als de schade komt door
              opzet of bewuste roekeloosheid van de leiding van Allesis.
            </p>

            <h3 className="font-sora mt-6 text-base font-bold text-neutral-dark">9.8 Overmacht</h3>
            <p className="font-lato mt-3 leading-relaxed text-neutral-mid">
              Allesis is niet aansprakelijk als zij haar werk niet kan doen door omstandigheden buiten haar macht, zoals
              storingen bij leveranciers of internetproviders, grootschalige aanvallen, stroomuitval, ziekte of
              overheidsmaatregelen.
            </p>
          </section>

          <hr className="my-12 border-neutral-light" />

          <section id="persoonsgegevens" className="scroll-mt-28">
            <h2 className="font-sora text-2xl font-extrabold text-neutral-dark">10. Persoonsgegevens die Allesis voor u verwerkt</h2>
            <p className="font-lato mt-6 leading-relaxed text-neutral-mid">
              Komen er via uw website of mail persoonsgegevens binnen, zoals berichten uit een formulier of bestellingen, dan
              bent u de verwerkingsverantwoordelijke en is Allesis uw verwerker. Dit artikel is de verwerkersovereenkomst
              tussen u en Allesis, zoals bedoeld in artikel 28 van de AVG.
            </p>
            <Bullets
              items={[
                "Allesis verwerkt de gegevens alleen om de afgesproken dienst te leveren, of op uw schriftelijke instructie. Is een instructie volgens Allesis in strijd met de wet, dan laat zij u dat weten.",
                "Wie bij Allesis met de gegevens werkt, is verplicht ze geheim te houden.",
                "Allesis neemt passende beveiligingsmaatregelen, zoals versleutelde verbindingen, beperkte toegang en inloggen in twee stappen voor beheer.",
                "U geeft toestemming dat Allesis leveranciers inschakelt, zoals hosting- en maildiensten. Allesis legt hun dezelfde plichten op. Een overzicht krijgt u op verzoek. Bij een nieuwe leverancier kunt u bezwaar maken.",
                "Een leverancier kan gegevens buiten de Europese Unie verwerken. Allesis kiest dan een leverancier met de waarborgen die de AVG vraagt.",
                "Ontdekt Allesis een datalek met uw gegevens, dan laat zij u dat zonder onredelijke vertraging weten, met de informatie die zij heeft. U beslist over een melding bij de Autoriteit Persoonsgegevens en aan de betrokkenen.",
                "Allesis helpt u waar redelijk bij verzoeken van betrokkenen, bij een datalek en bij vragen van de toezichthouder. Werk dat verder gaat dan een paar minuten kan Allesis tegen haar gewone tarief rekenen.",
                "U kunt Allesis vragen te laten zien dat zij zich aan dit artikel houdt. Een controle door een externe partij is op uw kosten.",
                "Na het einde van de dienst verwijdert Allesis de gegevens binnen redelijke tijd, of geeft ze op uw verzoek terug, tenzij de wet bewaren verplicht.",
                "Voor dit artikel gelden dezelfde grenzen aan de aansprakelijkheid als in artikel 9.",
              ]}
            />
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
