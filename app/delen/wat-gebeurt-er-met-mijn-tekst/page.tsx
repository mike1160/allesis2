import Link from "next/link";
import { BookOpen, Database, PenLine, Undo2, UserCheck } from "lucide-react";
import { KNOP, KOP1, KOP2, LINK, PAGINA } from "@/components/delen/stijl";
import { delenMeta } from "@/lib/delen/meta";
import { aanbieder } from "@/lib/delen/moderatie";
import { GEEN_BETALING, WACHTDAGEN } from "@/lib/delen/toestemming";

export const metadata = delenMeta({
  pad: "/delen/wat-gebeurt-er-met-mijn-tekst",
  titel: "Wat gebeurt er met mijn tekst op Allesis Delen?",
  omschrijving: "Van insturen tot intrekken: wie je tekst leest, wanneer hij openbaar wordt, wat de AI-licentie betekent en wat we niet meer kunnen terugdraaien.",
});

const DIENST = { anthropic: "Anthropic", openai: "OpenAI" } as const;

export default function UitlegPagina() {
  const a = aanbieder();
  const dienst = a && DIENST[a];
  const stappen = [
    { icoon: PenLine, kop: "Je stuurt iets in", tekst: "Zonder account, naam of e-mailadres. Terwijl je schrijft kijkt je eigen browser mee of er een telefoonnummer, adres of naam in staat." },
    { icoon: UserCheck, kop: "Wij controleren het", tekst: `${dienst ? `Eerst een automatische controle, daarna leest iemand van ons het.` : "Iemand van ons leest het."} Er komt niets op de site zonder dat een mens het heeft goedgekeurd.` },
    { icoon: BookOpen, kop: "Vinkte je openbaar aan?", tekst: "Dan krijgt je tekst een eigen pagina die iedereen kan lezen." },
    { icoon: Database, kop: "Vinkte je de AI-licentie aan?", tekst: "Dan kan je tekst zonder metadata in een dataset komen die we in licentie geven. Anders nooit." },
    { icoon: Undo2, kop: "Je kunt het intrekken", tekst: "Met je intrekcode, op elk moment. Wat al geleverd is, kunnen we niet terughalen." },
  ];
  const p = "font-lato mt-4 text-lg leading-relaxed text-slate-700";
  return (
    <div className={PAGINA}>
      <div className="mx-auto max-w-3xl">
        <h1 className={KOP1}>Wat gebeurt er met mijn tekst?</h1>
        <ol className="mt-10">
          {stappen.map((s, i) => (
            <li key={s.kop} className="relative flex gap-5 pb-9 last:pb-0">
              {i < stappen.length - 1 && <span className="absolute bottom-0 left-[27px] top-14 w-0.5 bg-primary/30" aria-hidden />}
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#DCE9FF] text-primary-dark"><s.icoon className="h-6 w-6" aria-hidden /></span>
              <div className="pt-1">
                <h2 className="font-sora text-xl font-bold text-[#0b1220]">{s.kop}</h2>
                <p className="font-lato mt-1 text-lg leading-relaxed text-slate-700">{s.tekst}</p>
              </div>
            </li>
          ))}
        </ol>

        <section id="controle" className="mt-16 scroll-mt-28">
          <h2 className={KOP2}>De controle</h2>
          {dienst && <p className={p}>Je tekst gaat voor de automatische controle naar {dienst}, een bedrijf in de Verenigde Staten. Alleen de tekst, zonder gegevens over jou. De controle let op haat, discriminatie, bedreiging, illegale zaken en seksueel materiaal met minderjarigen. Zo&apos;n tekst weigeren we en bewaren we niet.</p>}
          <p className={p}>Lezen we in je tekst dat je niet meer wilt leven of jezelf pijn doet, dan plaatsen we hem niet en laten we zien waar je direct met iemand kunt praten: <a href="https://www.113.nl" className={LINK}>113.nl</a> (bel 113 of 0800-0113) en <a href="https://mind.nl" className={LINK}>mind.nl</a>.</p>
          <p className={p}>Keuren we je tekst af, dan zie je met je intrekcode waarom. Dertig dagen later wissen we hem.</p>
        </section>

        <section id="openbaar" className="mt-14 scroll-mt-28">
          <h2 className={KOP2}>Als je kiest voor openbaar</h2>
          <p className={p}>Je tekst staat op een eigen pagina, zonder naam. Iedereen kan hem lezen, ook zoekmachines en AI-assistenten. Wij vragen bots die teksten verzamelen om AI te trainen om van deze pagina&apos;s weg te blijven, maar kunnen niet afdwingen dat iedereen zich daaraan houdt. Kopieert iemand je tekst, dan hebben we daar geen grip op.</p>
        </section>

        <section id="ai-licentie" className="mt-14 scroll-mt-28">
          <h2 className={KOP2}>Als je kiest voor de AI-licentie</h2>
          <p className={p}>{GEEN_BETALING}</p>
          <p className={p}>AI-ontwikkelaars kunnen zo&apos;n dataset gebruiken om modellen te trainen of te testen. Vóór levering controleren we de tekst nog een keer op persoonsgegevens. We leveren de tekst, het soort bijdrage en het thema. Geen datum, geen code en niets over jou.</p>
          <p className={p}>Wie een dataset krijgt, zetten we minstens {WACHTDAGEN} dagen van tevoren op <Link href="/delen/transparantie#afnemers" className={LINK}>de pagina met onze cijfers</Link>. Zo kun je je nog bedenken. Teksten over gevoelige onderwerpen, zoals gezondheid of geloof, laten we eruit als onze controle ze herkent.</p>
          <p className={p}>Dit vinkje staat altijd uit tot jij het aanzet. Laat je het uit, dan is je bijdrage net zo welkom.</p>
        </section>

        <section id="intrekken" className="mt-14 scroll-mt-28">
          <h2 className={KOP2}>Als je je bedenkt</h2>
          <p className={p}>Met je intrekcode haal je je tekst zelf weg. Hij verdwijnt direct van de site en uit onze database, en komt niet meer in nieuwe datasets. Zoekmachines kunnen nog een tijdje een oude versie tonen, en back-ups van de database verlopen vanzelf.</p>
          <p className={p}>Een dataset die al geleverd is, kunnen we niet terughalen. Een model dat er al mee is getraind, vergeet je tekst ook niet. Twijfel je daarover, laat het AI-vinkje dan uit.</p>
          <p className="font-lato mt-5 text-lg"><Link href="/delen/mijn" className={LINK}>Naar mijn bijdragen</Link></p>
        </section>

        <section id="wat-we-bewaren" className="mt-14 scroll-mt-28">
          <h2 className={KOP2}>Wat we wel en niet bewaren</h2>
          <p className={p}>Bij je bijdrage bewaren we de tekst, het onderwerp, je keuzes en het moment waarop je ze maakte. We slaan er geen IP-adres, browser of apparaat bij op. Je intrekcode bewaren we alleen als onleesbare controlewaarde.</p>
          <p className={p}>Helemaal onherkenbaar kunnen we je niet beloven. Wie jou goed kent, kan een verhaal soms toch herkennen. En zoals bij elke website verwerken onze hostingpartij Vercel en de robotcontrole van Cloudflare technische gegevens, zoals je IP-adres, om de site te laten werken en misbruik tegen te houden. Laat dus weg wat jou of een ander herkenbaar maakt.</p>
          <p className="font-lato mt-5 flex flex-wrap gap-x-8 text-lg"><Link href="/privacy#delen" className={LINK}>Privacyverklaring</Link><Link href="/voorwaarden#delen" className={LINK}>Voorwaarden</Link><Link href="/delen/transparantie" className={LINK}>Onze cijfers per kwartaal</Link></p>
        </section>

        <div className="mt-16 rounded-3xl bg-[#EFF5FF] p-7 md:p-9">
          <p className="font-sora text-2xl font-bold text-[#0b1220]">Klinkt dat goed?</p>
          <p className="font-lato mt-2 text-lg text-slate-700">Begin met één tip. Je ziet je tekst en je keuzes nog een keer voordat je iets instuurt.</p>
          <Link href="/delen/tip" className={`${KNOP} mt-5`}>Deel een tip</Link>
        </div>
      </div>
    </div>
  );
}
