import Link from "next/link";
import { ArrowRight } from "lucide-react";
import BijdrageKaart from "@/components/delen/BijdrageKaart";
import Checklist from "@/components/delen/Checklist";
import MeetBezoek from "@/components/delen/MeetBezoek";
import { KNOP, KOP1, KOP2, LINK, PAGINA } from "@/components/delen/stijl";
import VoorbeeldKaart from "@/components/delen/VoorbeeldKaart";
import JsonLd from "@/components/seo/JsonLd";
import { delenMeta } from "@/lib/delen/meta";
import { openbareBijdragen } from "@/lib/delen/opslag";
import { ROUTES } from "@/lib/delen/routes";
import { DAGVRAGEN, HOOFDTHEMA, THEMAS, themaVan, themaVanDeMaand, vraagVanDeDag } from "@/lib/delen/themas";
import { GEEN_BETALING } from "@/lib/delen/toestemming";
import { keuzeVoorbeelden } from "@/lib/delen/voorbeelden";
import { SITE_URL } from "@/lib/seo-config";

export const revalidate = 300;
export const metadata = delenMeta({
  pad: "/delen",
  titel: "Allesis Delen: deel wat jij hebt geleerd",
  omschrijving: "Deel een tip of ervaring waar een ander iets aan heeft. Zonder account, naam of e-mailadres. Jij kiest wat er met je tekst mag gebeuren.",
});

/** Onderwerpen waarvan we op de startpagina een eigen tip laten zien. */
const VOORAAN = [HOOFDTHEMA, "online", "geld", "leren", "opvoeden", "verhuizen"];

export default async function DelenPagina() {
  const dag = vraagVanDeDag();
  const maand = themaVanDeMaand();
  const hoofd = themaVan(HOOFDTHEMA)!;
  const nieuw = await openbareBijdragen({ soorten: ["tip", "verhaal", "brief", "wijsheid", "ingesproken"], max: 6 });
  const naarDag = `/delen/tip?vraag=${DAGVRAGEN.indexOf(dag)}`;

  return (
    <div className={PAGINA}>
      <MeetBezoek route="start" />
      <JsonLd data={{ "@type": "CollectionPage", "@id": `${SITE_URL}/delen#pagina`, url: `${SITE_URL}/delen`, name: "Allesis Delen", inLanguage: "nl", isPartOf: { "@id": `${SITE_URL}/#website` } }} />
      <div className="mx-auto max-w-6xl">
        <section className="grid items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <div>
            <h1 className={KOP1}>Jij weet iets waar een ander nog achter moet komen</h1>
            <p className="font-lato mt-5 max-w-xl text-lg leading-relaxed text-slate-700">Een fout die je nooit meer maakt, een truc die altijd werkt. Schrijf het op in een paar zinnen. Iemand die er nu middenin zit, is er blij mee.</p>
            <Checklist className="mt-7" />
          </div>
          <div className="rounded-3xl bg-[#EFF5FF] p-6 md:p-9">
            <h2 className="font-lato font-bold text-slate-700">Hier beginnen we mee: {hoofd.over}</h2>
            <p className="font-sora mt-2 text-[clamp(1.5rem,3.4vw,2.1rem)] font-bold leading-tight tracking-tight text-[#0b1220]">{hoofd.vraag}</p>
            <Link href={`/delen/tip?thema=${hoofd.slug}`} className={`${KNOP} mt-6 w-full sm:w-auto`}>Deel één tip <ArrowRight className="h-4 w-4" aria-hidden /></Link>
            <p className="font-lato mt-3"><Link href={`/delen/verhaal?thema=${hoofd.slug}`} className={`inline-flex min-h-[44px] items-center ${LINK}`}>Of vertel het hele verhaal in vier vragen</Link></p>
            <p className="font-lato mt-4 border-t border-primary/25 pt-4 leading-relaxed text-slate-700">Iets anders te vertellen? Beantwoord de vraag van de dag: <Link href={naarDag} className={LINK}>{dag.vraag}</Link> Of <Link href="/delen/tip" className={LINK}>kies zelf een onderwerp</Link>.</p>
          </div>
        </section>

        {ROUTES.length > 1 && (
          <section className="mt-20" aria-labelledby="manieren">
            <h2 id="manieren" className={KOP2}>Hoe vertel jij het het liefst?</h2>
            <ul className="mt-7 grid gap-x-10 border-t border-slate-200 md:grid-cols-2">
              {ROUTES.map((r) => (
                <li key={r.pad} className="border-b border-slate-200">
                  <Link href={r.pad} className="group flex min-h-[92px] items-center justify-between gap-4 py-5 no-underline focus-visible:outline-3 focus-visible:outline-primary">
                    <span>
                      <span className="font-sora block text-xl font-bold text-[#0b1220] group-hover:text-primary-dark">{r.naam}</span>
                      <span className="font-lato mt-1 block leading-snug text-slate-700">{r.kort}</span>
                      <span className="font-lato mt-1 block text-sm text-slate-600">{r.duur}</span>
                    </span>
                    <ArrowRight className="h-5 w-5 shrink-0 text-slate-500 transition group-hover:translate-x-1 group-hover:text-primary" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="mt-20" aria-labelledby="nieuw">
          <h2 id="nieuw" className={KOP2}>{nieuw.length ? "Pas gedeeld" : "Hier heb je vandaag al iets aan"}</h2>
          {nieuw.length > 0 && (
            <ul className="mt-7 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{nieuw.map((b) => <li key={b.id}><BijdrageKaart b={b} metThema /></li>)}</ul>
          )}
          <p className="font-lato mt-3 max-w-2xl text-lg leading-relaxed text-slate-700">Deze tips komen van Allesis zelf. Weet jij het beter, of heb je er nog een? <Link href="/delen/tip" className={LINK}>Zet de jouwe erbij</Link>.</p>
          <ul className="mt-7 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{keuzeVoorbeelden(VOORAAN).map((v) => <li key={v.thema}><VoorbeeldKaart v={v} thema={v.thema} /></li>)}</ul>
        </section>

        <section className="mt-20 grid gap-10 lg:grid-cols-[1fr_1.4fr]" aria-labelledby="themas">
          <div className="rounded-3xl bg-[#0b1220] p-7 text-white md:p-9">
            <p className="font-lato font-bold text-slate-200">Thema van deze maand</p>
            <p className="font-sora mt-2 text-3xl font-bold leading-tight">{maand.naam}</p>
            <p className="font-lato mt-3 text-lg leading-relaxed text-slate-200">{maand.vraag}</p>
            <Link href={`/delen/thema/${maand.slug}`} className="font-lato mt-6 inline-flex min-h-[52px] items-center rounded-xl bg-white px-6 font-bold text-[#0b1220] hover:bg-slate-100">Naar dit thema</Link>
          </div>
          <div>
            <h2 id="themas" className={KOP2}>Lees per onderwerp</h2>
            <ul className="font-lato mt-5 grid gap-x-8 sm:grid-cols-2">
              {THEMAS.map((t) => <li key={t.slug}><Link href={`/delen/thema/${t.slug}`} className="inline-flex min-h-[48px] items-center text-lg font-bold text-[#0b1220] underline-offset-4 hover:underline">{themaVan(t.slug)!.naam}</Link></li>)}
            </ul>
          </div>
        </section>

        <section className="mt-20 max-w-3xl" aria-labelledby="eerlijk">
          <h2 id="eerlijk" className={KOP2}>Eerlijk over geld en je tekst</h2>
          <p className="font-lato mt-4 text-lg leading-relaxed text-slate-700">{GEEN_BETALING}</p>
          <ul className="font-lato mt-5 flex flex-col gap-x-8 sm:flex-row sm:flex-wrap">
            <li><Link href="/delen/wat-gebeurt-er-met-mijn-tekst" className={`inline-flex min-h-[44px] items-center ${LINK}`}>Wat gebeurt er met mijn tekst?</Link></li>
            <li><Link href="/delen/transparantie" className={`inline-flex min-h-[44px] items-center ${LINK}`}>Onze cijfers per kwartaal</Link></li>
            <li><Link href="/delen/themamail" className={`inline-flex min-h-[44px] items-center ${LINK}`}>Elke maand het thema in je mail</Link></li>
            <li><Link href="/delen/mijn" className={`inline-flex min-h-[44px] items-center ${LINK}`}>Ik heb een intrekcode</Link></li>
          </ul>
        </section>
      </div>
    </div>
  );
}
