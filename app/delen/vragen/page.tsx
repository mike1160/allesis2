import Link from "next/link";
import BijdrageKaart from "@/components/delen/BijdrageKaart";
import Kruimels from "@/components/delen/Kruimels";
import MeetBezoek from "@/components/delen/MeetBezoek";
import { KNOP, KOP1, KOP2, PAGINA } from "@/components/delen/stijl";
import { delenMeta } from "@/lib/delen/meta";
import { aantalAntwoorden, openbareBijdragen } from "@/lib/delen/opslag";

export const revalidate = 300;
export const metadata = delenMeta({ pad: "/delen/vragen", titel: "Vragen van anderen", omschrijving: "Stel zonder naam een vraag of help iemand met wat jij al hebt meegemaakt. Elke vraag en elk antwoord wordt eerst door een mens gelezen." });

export default async function VragenPagina() {
  const vragen = await openbareBijdragen({ soorten: ["vraag"], max: 60 });
  const aantallen = await aantalAntwoorden(vragen.map((v) => v.id));
  const open = vragen.filter((v) => !aantallen.get(v.id));
  const beantwoord = vragen.filter((v) => aantallen.get(v.id));
  const lijst = (l: typeof vragen) => (
    <ul className="mt-6 grid gap-4 md:grid-cols-2">
      {l.map((v) => { const n = aantallen.get(v.id) ?? 0; return <li key={v.id}><BijdrageKaart b={v} metThema onder={n ? `${n} ${n === 1 ? "antwoord" : "antwoorden"}` : "Nog geen antwoord"} /></li>; })}
    </ul>
  );
  return (
    <div className={PAGINA}>
      <MeetBezoek route="lezen" />
      <div className="mx-auto max-w-6xl">
        <Kruimels items={[]} />
        <div className="max-w-2xl">
          <h1 className={KOP1}>Iemand heeft dit al meegemaakt</h1>
          <p className="font-lato mt-5 text-lg leading-relaxed text-slate-700">Stel een vraag zonder naam, of help iemand met wat jij al weet. We lezen elke vraag en elk antwoord voordat het hier staat.</p>
          <Link href="/delen/vraag/stellen" className={`${KNOP} mt-7`}>Stel een vraag</Link>
        </div>
        <section className="mt-14" aria-labelledby="open"><h2 id="open" className={KOP2}>Wacht op iemand die het weet</h2>{open.length ? lijst(open) : <p className="font-lato mt-3 text-lg text-slate-700">{vragen.length ? "Elke vraag heeft een antwoord. Mooi zo." : "Er staan nog geen vragen. Die van jou kan de eerste zijn."}</p>}</section>
        {beantwoord.length > 0 && <section className="mt-14" aria-labelledby="klaar"><h2 id="klaar" className={KOP2}>Beantwoord</h2>{lijst(beantwoord)}</section>}
      </div>
    </div>
  );
}
