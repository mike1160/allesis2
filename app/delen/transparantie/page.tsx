import Link from "next/link";
import MeetBezoek from "@/components/delen/MeetBezoek";
import { KOP1, LINK, PAGINA } from "@/components/delen/stijl";
import { delenMeta } from "@/lib/delen/meta";
import { goed, leesDb } from "@/lib/delen/opslag";
import { AFNEMERS, WACHTDAGEN } from "@/lib/delen/toestemming";

export const revalidate = 3600;
export const metadata = delenMeta({ pad: "/delen/transparantie", titel: "Onze cijfers per kwartaal", omschrijving: "Hoeveel teksten Allesis Delen kreeg, plaatste, afwees, in een dataset leverde en op verzoek introk. Per kwartaal, rechtstreeks uit de database." });

type Kwartaal = { jaar: number; kwartaal: number; ontvangen: number; automatisch_geweigerd: number; goedgekeurd: number; afgewezen: number; geexporteerd: number; ingetrokken: number };
const KOLOMMEN: [keyof Kwartaal, string][] = [
  ["ontvangen", "Ontvangen"], ["automatisch_geweigerd", "Direct geweigerd"], ["goedgekeurd", "Goedgekeurd"], ["afgewezen", "Afgewezen"], ["geexporteerd", "In een dataset geleverd"], ["ingetrokken", "Ingetrokken"],
];

export default async function TransparantiePagina() {
  const rijen = goed<Kwartaal[]>(await leesDb().rpc("delen_transparantie"));
  return (
    <div className={PAGINA}>
      <MeetBezoek route="lezen" />
      <div className="mx-auto max-w-5xl">
        <div className="max-w-2xl">
          <h1 className={KOP1}>Wat er met alle teksten gebeurde</h1>
          <p className="font-lato mt-5 text-lg leading-relaxed text-slate-700">Deze cijfers komen rechtstreeks uit onze database. Teksten van ons eigen team tellen niet mee. Een tekst kan in het ene kwartaal binnenkomen en in het volgende worden beoordeeld.</p>
        </div>
        {rijen.length ? (
          <div className="mt-10 space-y-10">
            {rijen.map((k) => (
              <section key={`${k.jaar}${k.kwartaal}`} aria-labelledby={`k${k.jaar}${k.kwartaal}`}>
                <h2 id={`k${k.jaar}${k.kwartaal}`} className="font-sora text-2xl font-bold text-[#0b1220]">{["Januari tot en met maart", "April tot en met juni", "Juli tot en met september", "Oktober tot en met december"][k.kwartaal - 1]} {k.jaar}</h2>
                <dl className="mt-4 grid grid-cols-2 gap-x-8 border-t border-slate-200 md:grid-cols-3">
                  {KOLOMMEN.map(([sleutel, naam]) => (
                    <div key={sleutel} className="flex flex-col-reverse border-b border-slate-200 py-4">
                      <dt className="font-lato text-slate-700">{naam}</dt>
                      <dd className="font-sora text-3xl font-bold tabular-nums text-[#0b1220]">{Number(k[sleutel]).toLocaleString("nl-NL")}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            ))}
          </div>
        ) : <p className="font-lato mt-10 text-lg text-slate-700">Er is nog geen cijfer om te laten zien. Zodra de eerste tekst binnen is, staat hij hier in de telling.</p>}
        <section id="afnemers" className="mt-14 max-w-2xl scroll-mt-28" aria-labelledby="afnemers-kop">
          <h2 id="afnemers-kop" className="font-sora text-2xl font-bold text-[#0b1220]">Wie krijgt een dataset?</h2>
          {AFNEMERS.length ? (
            <ul className="font-lato mt-4 space-y-3 text-lg leading-relaxed text-slate-700">{AFNEMERS.map((a) => <li key={a.naam}><strong>{a.naam}</strong>: {a.doel}. Staat hier sinds {new Date(a.bekendSinds).toLocaleDateString("nl-NL", { day: "numeric", month: "long", year: "numeric" })}.</li>)}</ul>
          ) : <p className="font-lato mt-4 text-lg leading-relaxed text-slate-700">Op dit moment niemand.</p>}
          <p className="font-lato mt-3 text-lg leading-relaxed text-slate-700">Komt er een afnemer bij, dan staat die hier minstens {WACHTDAGEN} dagen voordat we iets leveren. Wil je dat niet, trek dan je toestemming in <Link href="/delen/mijn" className={LINK}>met je intrekcode</Link>.</p>
        </section>
        <p className="font-lato mt-10 max-w-2xl leading-relaxed text-slate-700">&quot;Direct geweigerd&quot; zijn teksten die de automatische controle tegenhield, ook als iemand schreef in nood te zijn. Die bewaren we niet, we tellen ze alleen. <Link href="/delen/wat-gebeurt-er-met-mijn-tekst" className={LINK}>Wat gebeurt er met mijn tekst?</Link></p>
      </div>
    </div>
  );
}
