import Link from "next/link";
import Cijfers from "@/components/delen/beheer/Cijfers";
import Export from "@/components/delen/beheer/Export";
import MailVersturen from "@/components/delen/beheer/MailVersturen";
import TeamImport from "@/components/delen/beheer/TeamImport";
import Wachtrij from "@/components/delen/beheer/Wachtrij";
import type { BeheerRij } from "@/components/delen/beheer/types";
import { eisBeheerder } from "@/lib/delen/beheer";
import { beheerDb, goed } from "@/lib/delen/opslag";
import { themaMail } from "@/lib/delen/themamail";
import { nederlandseDatum, themaVanDeMaand } from "@/lib/delen/themas";

export const dynamic = "force-dynamic";

const KOLOMMEN = "id, slug, soort, thema, titel, tekst, vraag_id, herkomst, status, openbaar, ai_licentie, kwaliteit, moderatie, signalen, reden, ontvangen_op";
const PER_PAGINA = 50;

const TABS = [
  { id: "wachtrij", naam: "Wachtrij" },
  { id: "meldingen", naam: "Meldingen" },
  { id: "goedgekeurd", naam: "Goedgekeurd" },
  { id: "afgewezen", naam: "Afgewezen" },
  { id: "cijfers", naam: "Cijfers" },
  { id: "team", naam: "Team" },
  { id: "export", naam: "Export" },
  { id: "themamail", naam: "Themamail" },
  { id: "logboek", naam: "Logboek" },
] as const;
type Tab = (typeof TABS)[number]["id"];

type Lijst = "wachtrij" | "meldingen" | "goedgekeurd" | "afgewezen";
const ACTIES: Record<Lijst, ("goedgekeurd" | "afgewezen" | "in_wacht")[]> = {
  wachtrij: ["goedgekeurd", "afgewezen"],
  meldingen: ["goedgekeurd", "in_wacht", "afgewezen"],
  goedgekeurd: ["in_wacht", "afgewezen"],
  afgewezen: ["in_wacht"],
};

type Rauw = BeheerRij & { vraag_id: string | null };
type Melding = { bijdrage_id: string; reden: string; toelichting: string | null; gemeld_op: string };
type Logregel = { id: number; tijdstip: string; actor: string; actie: string; bijdrage_id: string | null; details: Record<string, unknown> };

async function openMeldingen(): Promise<Melding[]> {
  return goed(await beheerDb().from("delen_meldingen").select("bijdrage_id, reden, toelichting, gemeld_op").is("afgehandeld_op", null).order("gemeld_op").limit(500)) as Melding[];
}

/** Haalt een lijst op met bij elke rij de open meldingen en, bij een antwoord, de vraag. */
async function lijst(zoek: { status?: string; ids?: string[]; nieuwEerst?: boolean; pagina: number }): Promise<BeheerRij[]> {
  if (zoek.ids && !zoek.ids.length) return [];
  let q = beheerDb().from("delen_bijdragen").select(KOLOMMEN);
  if (zoek.status) q = q.eq("status", zoek.status);
  if (zoek.ids) q = q.in("id", zoek.ids).neq("status", "ingetrokken");
  const van = (zoek.pagina - 1) * PER_PAGINA;
  const rijen = goed(await q.order("ontvangen_op", { ascending: !zoek.nieuwEerst }).range(van, van + PER_PAGINA - 1)) as unknown as Rauw[];
  const vraagIds = [...new Set(rijen.map((r) => r.vraag_id).filter((x): x is string => !!x))];
  const vragen = vraagIds.length ? (goed(await beheerDb().from("delen_bijdragen").select("id, titel").in("id", vraagIds)) as { id: string; titel: string }[]) : [];
  const meldingen = await openMeldingen();
  return rijen.map(({ vraag_id, ...r }) => ({ ...r, vraag: vragen.find((v) => v.id === vraag_id) ?? null, meldingen: meldingen.filter((m) => m.bijdrage_id === r.id).map(({ reden, toelichting, gemeld_op }) => ({ reden, toelichting, gemeld_op })) }));
}

async function tel(status: string): Promise<number> {
  const r = await beheerDb().from("delen_bijdragen").select("id", { count: "exact", head: true }).eq("status", status);
  if (r.error) throw new Error("Tellen mislukt");
  return r.count ?? 0;
}

type Props = { searchParams: Promise<{ tab?: string; p?: string; dagen?: string }> };

export default async function DelenBeheer({ searchParams }: Props) {
  await eisBeheerder();
  const sp = await searchParams;
  const tab: Tab = TABS.find((t) => t.id === sp.tab)?.id ?? "wachtrij";
  const pagina = Math.max(1, Number.parseInt(sp.p ?? "1", 10) || 1);
  const [inWacht, meldingen] = await Promise.all([tel("in_wacht"), openMeldingen()]);
  const gemeld = [...new Set(meldingen.map((m) => m.bijdrage_id))];
  const tellers: Partial<Record<Tab, number>> = { wachtrij: inWacht, meldingen: gemeld.length };

  return (
    <>
      <nav aria-label="Onderdelen" className="font-lato mt-6 flex flex-wrap gap-2 border-b border-slate-300 pb-4">
        {TABS.map((t) => (
          <Link key={t.id} href={`/admin/delen?tab=${t.id}`} aria-current={t.id === tab ? "page" : undefined} className={`inline-flex min-h-[44px] items-center rounded-lg px-4 font-bold ${t.id === tab ? "bg-[#0b1220] text-white" : "text-[#0b1220] hover:bg-slate-200"}`}>
            {t.naam}{tellers[t.id] ? ` (${tellers[t.id]})` : ""}
          </Link>
        ))}
      </nav>
      <div className="mt-6"><Inhoud tab={tab} pagina={pagina} gemeld={gemeld} dagen={[7, 30, 90, 365].find((x) => String(x) === sp.dagen) ?? 30} /></div>
    </>
  );
}

async function Inhoud({ tab, pagina, gemeld, dagen }: { tab: Tab; pagina: number; gemeld: string[]; dagen: number }) {
  if (tab === "cijfers") return <Cijfers dagen={dagen} />;
  if (tab === "team") return <TeamImport />;
  if (tab === "export") return <ExportTab />;
  if (tab === "themamail") return <MailTab />;
  if (tab === "logboek") return <Logboek pagina={pagina} />;
  const rijen =
    tab === "wachtrij" ? await lijst({ status: "in_wacht", pagina })
    : tab === "meldingen" ? await lijst({ ids: gemeld, pagina })
    : await lijst({ status: tab, nieuwEerst: true, pagina });
  const leeg = { wachtrij: "De wachtrij is leeg.", meldingen: "Geen open meldingen.", goedgekeurd: "Nog niets goedgekeurd.", afgewezen: "Niets afgewezen." }[tab];
  return (
    <>
      <Wachtrij key={`${tab}${pagina}`} rijen={rijen} leeg={leeg} acties={ACTIES[tab]} />
      <Bladeren tab={tab} pagina={pagina} meer={rijen.length === PER_PAGINA} />
    </>
  );
}

function Bladeren({ tab, pagina, meer }: { tab: Tab; pagina: number; meer: boolean }) {
  if (pagina === 1 && !meer) return null;
  const stijl = "inline-flex min-h-[44px] items-center font-bold text-primary underline underline-offset-4";
  return (
    <nav aria-label="Bladeren" className="font-lato mt-6 flex gap-6">
      {pagina > 1 && <Link href={`/admin/delen?tab=${tab}&p=${pagina - 1}`} className={stijl}>Vorige</Link>}
      {meer && <Link href={`/admin/delen?tab=${tab}&p=${pagina + 1}`} className={stijl}>Volgende</Link>}
    </nav>
  );
}

async function Logboek({ pagina }: { pagina: number }) {
  const van = (pagina - 1) * 100;
  const regels = goed(await beheerDb().from("delen_auditlog").select("*").order("tijdstip", { ascending: false }).range(van, van + 99)) as Logregel[];
  return (
    <>
      <p className="font-lato mb-4 max-w-3xl leading-relaxed text-slate-700">Alles wat er met bijdragen gebeurt, zonder de tekst zelf. Dit logboek kan niemand aanpassen, ook wij niet via deze site.</p>
      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white" tabIndex={0} role="region" aria-label="Logboek">
        <table className="font-lato w-full min-w-[640px] text-left text-[15px]">
          <thead><tr className="border-b border-slate-200 text-slate-700"><th className="p-3">Wanneer</th><th className="p-3">Wie</th><th className="p-3">Wat</th><th className="p-3">Bijdrage</th><th className="p-3">Details</th></tr></thead>
          <tbody>
            {regels.map((r) => (
              <tr key={r.id} className="border-b border-slate-100 align-top text-[#0b1220] last:border-0">
                <td className="whitespace-nowrap p-3">{new Date(r.tijdstip).toLocaleString("nl-NL", { dateStyle: "short", timeStyle: "short", timeZone: "Europe/Amsterdam" })}</td>
                <td className="p-3">{r.actor}</td><td className="p-3">{r.actie.replace(/_/g, " ")}</td>
                <td className="p-3 font-mono text-sm">{r.bijdrage_id?.slice(0, 8)}</td>
                <td className="p-3">{Object.entries(r.details).map(([k, v]) => `${k.replace(/_/g, " ")}: ${String(v)}`).join(", ")}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {!regels.length && <p className="font-lato p-4 text-slate-700">Nog niets gebeurd.</p>}
      </div>
      <Bladeren tab="logboek" pagina={pagina} meer={regels.length === 100} />
    </>
  );
}

const moment = (t: string) => new Date(t).toLocaleString("nl-NL", { dateStyle: "medium", timeStyle: "short", timeZone: "Europe/Amsterdam" });

async function ExportTab() {
  const db = beheerDb();
  const exports = goed(await db.from("delen_exports").select("*").order("gemaakt_op", { ascending: false }).limit(100)) as { id: string; gemaakt_op: string; actor: string; afnemer: string; doel: string; aantal: number; sha256: string }[];
  const ingetrokken = goed<{ export_id: string; nrs: number[] }[]>(await db.rpc("delen_export_ingetrokken"));
  return (
    <>
      <Export />
      <h2 className="font-sora mt-10 text-xl font-bold text-[#0b1220]">Eerdere exports</h2>
      {!exports.length && <p className="font-lato mt-2 text-slate-700">Nog niets geleverd.</p>}
      <ul className="font-lato mt-4 space-y-4">
        {exports.map((e) => {
          const weg = ingetrokken.find((i) => i.export_id === e.id)?.nrs ?? [];
          return (
            <li key={e.id} className="rounded-2xl border border-slate-200 bg-white p-5 text-[#0b1220]">
              <p><strong>{e.afnemer}</strong>, {e.aantal} {e.aantal === 1 ? "tekst" : "teksten"}. {moment(e.gemaakt_op)}, door {e.actor}</p>
              <p className="mt-1 text-slate-700">Doel: {e.doel}</p>
              {weg.length > 0 && <p className="mt-2 rounded-lg bg-amber-100 px-3 py-2 text-amber-950">Later ingetrokken: nummer {weg.join(", ")}. Vraag de afnemer deze nummers te verwijderen en niet meer te gebruiken.</p>}
              <p className="mt-2 break-all font-mono text-xs text-slate-600">allesis-delen-{e.id.slice(0, 8)}.jsonl, SHA-256 {e.sha256}</p>
            </li>
          );
        })}
      </ul>
    </>
  );
}

async function MailTab() {
  const db = beheerDb();
  const [jaar, m] = nederlandseDatum();
  const maand = `${jaar}-${String(m).padStart(2, "0")}`;
  const lezers = goed(await db.from("delen_themamail").select("laatste_maand").not("bevestigd_op", "is", null).limit(10_000)) as { laatste_maand: string | null }[];
  const nog = lezers.filter((l) => l.laatste_maand !== maand).length;
  const mail = themaMail(themaVanDeMaand(), "00000000-0000-4000-8000-000000000000");
  return (
    <div className="font-lato rounded-2xl border border-slate-200 bg-white p-5 md:p-7">
      <h2 className="font-sora text-xl font-bold text-[#0b1220]">Themamail van deze maand</h2>
      <p className="mt-2 text-slate-700">{lezers.length} {lezers.length === 1 ? "bevestigde lezer" : "bevestigde lezers"}. {nog} kregen deze maand nog geen mail.</p>
      <MailVersturen maand={maand} nog={nog} />
      <div className="mt-6 max-w-2xl rounded-xl border border-slate-200 p-5"><p className="font-bold text-[#0b1220]">Onderwerp: {mail.onderwerp}</p><p className="mt-3 whitespace-pre-line break-words text-slate-700">{mail.tekst.replace(/https:\S*doel=afmelden\S*/, "[persoonlijke afmeldlink]")}</p></div>
    </div>
  );
}
