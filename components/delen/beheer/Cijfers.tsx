import Link from "next/link";
import { beheerDb, goed } from "@/lib/delen/opslag";
import { SOORT_INFO, SOORTEN } from "@/lib/delen/soorten";
import { nederlandseDatum } from "@/lib/delen/themas";

type Data = { stappen: { route: string; stap: string; aantal: number }[]; ontvangen: number; beoordeeld: number; goedgekeurd: number; ingetrokken: number; openbaar: number; ai_licentie: number };
const STAPPEN = [["bezoek", "Bezocht"], ["gestart", "Begonnen"], ["tekst_klaar", "Tekst klaar"], ["afgerond", "Ingestuurd"]] as const;
const deel = (a: number, b: number) => (b ? `${Math.round((a / b) * 100)}%` : "–");

export default async function Cijfers({ dagen }: { dagen: number }) {
  const [j, m, d] = nederlandseDatum();
  const vanaf = new Date(Date.UTC(j, m - 1, d - dagen + 1)).toISOString().slice(0, 10);
  const c = goed<Data>(await beheerDb().rpc("delen_cijfers", { p_vanaf: vanaf }));
  const n = (route: string, stap: string) => c.stappen.find((s) => s.route === route && s.stap === stap)?.aantal ?? 0;
  const geweigerd = c.stappen.filter((s) => s.stap.startsWith("niet_geplaatst")).reduce((t, s) => t + s.aantal, 0);
  const kern: [string, string, string][] = [
    ["Startpagina bezocht", String(n("start", "bezoek")), "Aantal keer geopend, niet het aantal mensen"],
    ["Ingestuurd", String(c.ontvangen), `Daarnaast ${geweigerd} direct geweigerd`],
    ["Koos voor openbaar", deel(c.openbaar, c.ontvangen), `${c.openbaar} van ${c.ontvangen}`],
    ["Koos voor AI-licentie", deel(c.ai_licentie, c.ontvangen), `${c.ai_licentie} van ${c.ontvangen}`],
    ["Goedgekeurd", deel(c.goedgekeurd, c.beoordeeld), `${c.goedgekeurd} van ${c.beoordeeld} beoordeeld`],
    ["Ingetrokken", deel(c.ingetrokken, c.ontvangen), `${c.ingetrokken} van ${c.ontvangen}`],
  ];
  return (
    <div className="font-lato">
      <nav aria-label="Periode" className="mb-6 flex gap-5">{[7, 30, 90, 365].map((x) => <Link key={x} href={`/admin/delen?tab=cijfers&dagen=${x}`} aria-current={x === dagen ? "page" : undefined} className={`inline-flex min-h-[44px] items-center font-bold ${x === dagen ? "text-[#0b1220]" : "text-primary underline underline-offset-4"}`}>{x} dagen</Link>)}</nav>
      <dl className="grid grid-cols-2 gap-x-8 rounded-2xl border border-slate-200 bg-white px-6 md:grid-cols-3">
        {kern.map(([naam, waarde, uitleg]) => <div key={naam} className="border-b border-slate-100 py-5"><dt className="font-bold text-slate-700">{naam}</dt><dd><span className="font-sora block text-3xl font-bold tabular-nums text-[#0b1220]">{waarde}</span><span className="text-sm text-slate-600">{uitleg}</span></dd></div>)}
      </dl>
      <h2 className="font-sora mt-10 text-xl font-bold text-[#0b1220]">Waar haken mensen af?</h2>
      <p className="mt-1 text-slate-700">Per manier van delen. Het percentage is het deel dat vanaf de vorige stap verderging.</p>
      <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-200 bg-white" tabIndex={0} role="region" aria-label="Stappen per manier van delen">
        <table className="w-full min-w-[640px] text-left">
          <thead><tr className="border-b border-slate-200 text-slate-700"><th className="p-3">Manier</th>{STAPPEN.map(([s, naam]) => <th key={s} className="p-3">{naam}</th>)}</tr></thead>
          <tbody>
            {SOORTEN.map((s) => {
              const rij = STAPPEN.map(([stap]) => n(s, stap));
              const max = Math.max(1, rij[0]);
              return (
                <tr key={s} className="border-b border-slate-100 last:border-0">
                  <th scope="row" className="p-3 font-bold text-[#0b1220]">{SOORT_INFO[s].naam}</th>
                  {rij.map((v, i) => (
                    <td key={i} className="p-3 align-top tabular-nums text-[#0b1220]">{v}{i > 0 && <span className="ml-2 text-sm text-slate-600">{deel(v, rij[i - 1])}</span>}
                      <span className="mt-1.5 block h-1.5 rounded-full bg-primary" style={{ width: `${Math.min(100, (v / max) * 100)}%` }} aria-hidden /></td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-slate-700">Bij het gesprek kwamen {n("verhaal", "halverwege") + n("brief", "halverwege")} mensen tot en met de tweede vraag. We tellen zonder cookies en bewaren alleen dagtotalen.</p>
    </div>
  );
}
