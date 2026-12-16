import Link from "next/link";
import { aanbieder } from "@/lib/delen/moderatie";
import { GEEN_BETALING } from "@/lib/delen/toestemming";

/*
 * Aanvulling op de privacyverklaring en de voorwaarden. Alleen zichtbaar als Allesis Delen aan staat.
 * Nog niet door een jurist beoordeeld. Wijzig je de voorwaarden inhoudelijk, verhoog dan VOORWAARDEN_VERSIE.
 */
const LINK = "font-semibold text-primary underline underline-offset-2";
const UITLEG = <Link href="/delen/wat-gebeurt-er-met-mijn-tekst" className={LINK}>Wat gebeurt er met mijn tekst?</Link>;
const MAIL = <a href="mailto:info@allesis.nl" className={LINK}>info@allesis.nl</a>;

function Kop({ children }: { children: React.ReactNode }) { return <h3 className="font-sora mt-6 text-base font-bold text-neutral-dark">{children}</h3>; }
function P({ children }: { children: React.ReactNode }) { return <p className="font-lato mt-3 text-[15px] leading-relaxed text-neutral-mid">{children}</p>; }
function Lijst({ items }: { items: React.ReactNode[] }) {
  return <ul className="font-lato mt-3 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-neutral-mid">{items.map((x, i) => <li key={i}>{x}</li>)}</ul>;
}

export function PrivacyDelen() {
  const dienst = aanbieder();
  return (
    <section id="delen" className="scroll-mt-28 rounded-2xl border border-neutral-light bg-white p-6">
      <h2 className="font-sora text-lg font-bold text-neutral-dark">10. Allesis Delen</h2>
      <P>Op allesis.nl/delen kunt u zonder naam, account of e-mailadres een ervaring delen. Dit artikel geldt daar naast de rest van deze verklaring, en gaat voor als het iets anders zegt. Dat is van belang bij artikel 6: wij verkopen geen gegevens van klanten of bezoekers, maar geven teksten van Allesis Delen wel tegen betaling in licentie als de schrijver daar apart voor koos. In gewone taal staat het op {UITLEG}</P>

      <Kop>Wat wij verwerken</Kop>
      <Lijst items={[
        "De tekst die u instuurt, het onderwerp, uw keuzes bij de twee vinkjes, de versie van de toestemmingstekst en het moment waarop u koos. Een tekst zonder naam kan toch iets over u zeggen. Daarom behandelen wij hem als persoonsgegeven zolang wij hem bewaren.",
        "Een onleesbare controlewaarde van uw intrekcode. De code zelf bewaren wij niet.",
        "Aantallen per dag, zoals hoe vaak een pagina is geopend. Zonder cookies en zonder gegevens per bezoeker.",
        "Bij een melding: de reden en uw toelichting. Wij vragen niet wie u bent.",
        "Alleen als u zich daarvoor aanmeldt: uw e-mailadres voor de themamail. Dat staat los van bijdragen.",
        "Bij de bijdrage slaan wij geen IP-adres of browsergegevens op. Onze hostingpartij Vercel en de robotcontrole Turnstile van Cloudflare verwerken die kort om de site te laten werken en misbruik tegen te gaan. Om te veel verzoeken achter elkaar tegen te houden, houden wij een versleutelde waarde van uw IP-adres korte tijd in het werkgeheugen.",
      ]} />

      <Kop>Waarvoor en op welke grondslag</Kop>
      <Lijst items={[
        "Uw tekst openbaar tonen: uw toestemming (eerste vinkje).",
        "Uw geanonimiseerde tekst opnemen in een dataset die wij in licentie geven aan AI-ontwikkelaars: uw aparte toestemming (tweede vinkje). Zonder dat vinkje gebeurt dit niet.",
        "Schrijft u iets gevoeligs over uzelf, bijvoorbeeld over uw gezondheid of geloof, dan verwerken wij dat alleen op basis van uw uitdrukkelijke toestemming met het vinkje. In een dataset nemen wij zulke teksten niet op als onze controle ze herkent.",
        "Teksten controleren, meldingen behandelen en misbruik tegengaan: ons gerechtvaardigd belang bij een veilige site.",
        "Vastleggen wie wat goedkeurde en aan wie een dataset is geleverd: ons gerechtvaardigd belang om dit te kunnen verantwoorden.",
        "De themamail: uw toestemming, die u via een link in een mail bevestigt.",
      ]} />

      <Kop>Wie de tekst te zien krijgt</Kop>
      <Lijst items={[
        "Een medewerker van Allesis leest elke tekst voordat er iets mee gebeurt.",
        ...(dienst ? [`Voor een automatische controle gaat de tekst naar ${dienst === "openai" ? "OpenAI" : "Anthropic"} in de Verenigde Staten, zonder gegevens over u.`] : []),
        "Kiest u voor het gesprek met AI, dan gaan uw antwoorden naar Anthropic in de Verenigde Staten om een volgende vraag en een tekstvoorstel te maken. Wij bewaren het gesprek niet. U kunt ook zonder AI schrijven.",
        "Bij Inspreken zet uw eigen browser spraak om in tekst. Sommige browsers sturen het geluid daarvoor naar hun maker. Wij ontvangen geen geluid.",
        "Is uw tekst openbaar, dan kan iedereen hem lezen, ook zoekmachines en AI-assistenten.",
        "Gaf u toestemming voor de AI-licentie, dan krijgen afnemers van de dataset uw tekst met soort en thema. Geen datum, code of andere gegevens. Wie de afnemers zijn, staat minstens 14 dagen voor de eerste levering op onze pagina met cijfers, zodat u zich nog kunt bedenken.",
        "Wij gebruiken Supabase voor de database, Vercel voor hosting, Cloudflare voor beveiliging en Resend voor mail. Voor verwerking buiten de EU geldt artikel 6.",
      ]} />

      <Kop>Hoe lang</Kop>
      <Lijst items={[
        "Goedgekeurde teksten: tot u ze intrekt of tot wij Allesis Delen stoppen.",
        "Afgekeurde teksten: wij wissen de inhoud 30 dagen na de beoordeling.",
        "Teksten die de automatische controle weigert: die slaan wij niet op.",
        "Ingetrokken teksten: wij wissen de inhoud direct. Er blijft een lege regel over met de keuzes en tijdstippen, voor onze cijfers en om te kunnen aantonen wat er is gebeurd. Back-ups van de database verlopen daarna vanzelf.",
        "Het logboek van onze beoordelingen en leveringen: zolang Allesis Delen bestaat. Daarin staat niet de tekst van uw bijdrage.",
        "De toelichting bij een melding: tot 90 dagen nadat wij de melding hebben afgehandeld.",
        "Uw e-mailadres voor de themamail: tot u zich afmeldt. Bevestigt u de aanmelding niet, dan wissen wij het na 7 dagen.",
      ]} />

      <Kop>Intrekken en uw rechten</Kop>
      <P>Met uw intrekcode kunt u uw bijdrage op elk moment bekijken of intrekken via <Link href="/delen/mijn" className={LINK}>Mijn bijdragen</Link>. Wat al in een geleverde dataset zit, kunnen wij niet terughalen. Een AI-model dat er al mee is getraind, vergeet de tekst niet. Wij houden wel bij welke teksten zijn ingetrokken en vragen afnemers die te verwijderen.</P>
      <P>Omdat wij niet weten wie u bent, kunnen wij zonder code meestal niet nagaan welke tekst van u is. Bent u uw code kwijt, of staat er iets over u in een tekst van een ander? Gebruik de meldknop bij de tekst of mail naar {MAIL}.</P>
      <P>Uw overige rechten en de mogelijkheid om een klacht in te dienen bij de Autoriteit Persoonsgegevens staan in artikel 7. Weigert de automatische controle uw tekst en bent u het daar niet mee eens, mail ons dan. Een medewerker kijkt er dan naar.</P>
    </section>
  );
}

export function VoorwaardenDelen() {
  return (
    <section id="delen" className="scroll-mt-28">
      <h2 className="font-sora text-2xl font-extrabold text-neutral-dark">10. Allesis Delen</h2>
      <P>Deze spelregels gelden voor wie iets instuurt op allesis.nl/delen. Voor de rest van onze diensten gelden ze niet.</P>
      <Kop>10.1 Wie mag meedoen</Kop>
      <P>Iedereen van 16 jaar of ouder. Meedoen is gratis en verplicht u tot niets.</P>
      <Kop>10.2 Wat u instuurt</Kop>
      <Lijst items={[
        "U schrijft de tekst zelf en vertelt iets dat u zelf heeft meegemaakt of geleerd. Hulp van onze AI bij het formuleren mag.",
        "U laat weg wat uzelf of een ander herkenbaar maakt, zoals namen, adressen, telefoonnummers en herkenbare details over iemands gezondheid, geloof, afkomst of seksualiteit.",
        "Haat, discriminatie, bedreiging, reclame, illegale inhoud en teksten van anderen zonder toestemming plaatsen wij niet.",
      ]} />
      <Kop>10.3 Wat wij ermee mogen</Kop>
      <Lijst items={[
        "U blijft de maker. U geeft ons alleen toestemming voor wat u aanvinkt, niet exclusief en voor gebruik wereldwijd.",
        "Vinkt u openbaar aan, dan mogen wij de tekst tonen op Allesis Delen en op kaarten en overzichten die daarnaar verwijzen.",
        "Vinkt u de AI-licentie aan, dan mogen wij de geanonimiseerde tekst opnemen in datasets en die in licentie geven aan AI-ontwikkelaars, om modellen te trainen en te testen.",
        "Voordat wij aan een afnemer leveren, staat die minstens 14 dagen op onze pagina met cijfers. Wij spreken met afnemers af dat zij niet proberen te achterhalen wie iets schreef.",
        "Wij mogen een tekst weigeren, weghalen of terugzetten in de wachtrij, bijvoorbeeld na een melding. Wij veranderen niets aan de inhoud.",
      ]} />
      <Kop>10.4 Geen betaling</Kop>
      <P>{GEEN_BETALING.replace("Je krijgt", "U krijgt").replace("helpt je bijdrage", "helpt uw bijdrage").replace("jouw toestemming", "uw toestemming")}</P>
      <Kop>10.5 Intrekken</Kop>
      <P>Met uw intrekcode trekt u een toestemming of uw hele bijdrage in, zonder opgave van reden. Vanaf dat moment gebruiken wij de tekst niet meer. Datasets die al geleverd zijn, kunnen wij niet terughalen. Bewaar de code goed: wij kunnen hem niet opnieuw geven.</P>
      <Kop>10.6 Ervaringen, geen advies</Kop>
      <P>Op Allesis Delen staan persoonlijke ervaringen van bezoekers en van ons team. Het is geen medisch, juridisch of financieel advies. Bent u in nood? Bel 112. Denkt u aan zelfdoding, bel dan 113 of gratis 0800-0113, of chat op <a href="https://www.113.nl" className={LINK}>113.nl</a>.</P>
      <Kop>10.7 Hoe wij controleren</Kop>
      <P>Een automatische controle houdt duidelijk verboden teksten en noodsignalen tegen. Alle andere teksten leest een medewerker voordat wij ze plaatsen of gebruiken. Keurt een medewerker uw tekst af, dan leest u met uw intrekcode waarom.</P>
      <Kop>10.8 Iets melden of het oneens zijn</Kop>
      <P>Ziet u iets dat volgens u verboden is of waarin u te herkennen bent? Gebruik de meldknop bij de tekst of mail naar {MAIL}, met het adres van de pagina en de reden. Mailt u, dan laten wij u weten wat wij besluiten. Wordt een tekst drie keer gemeld, dan halen wij hem van de site tot iemand van ons ernaar heeft gekeken.</P>
      <P>Bent u het niet eens met een weigering of verwijdering? Mail ons dan uw uitleg. Een medewerker bekijkt het opnieuw en antwoordt met een reden. Ook autoriteiten kunnen ons op dit adres bereiken, in het Nederlands of Engels. U kunt altijd naar de rechter.</P>
    </section>
  );
}
