import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { besluitBsMelding, BS_URL, bsRijen, haalBsMelding, isKenmerk } from "@/lib/belastingsupport";
import "../gids-vermelding/gids.css";

export const metadata: Metadata = { title: { absolute: "Melding Belastingsupport | Allesis" }, robots: { index: false, follow: false }, alternates: { canonical: null }, referrer: "no-referrer" };
export const dynamic = "force-dynamic";

async function beslis(f: FormData) {
  "use server";
  const id = f.get("id");
  const keuze = f.get("besluit");
  if (!isKenmerk(id) || (keuze !== "ja" && keuze !== "nee")) return;
  const ok = await besluitBsMelding(id, keuze).then(() => true, (e) => { console.error("[belastingsupport] besluit mislukt", e instanceof Error ? e.message : e); return false; });
  redirect(`/belastingsupport-melding?id=${id}${ok ? "" : "&fout=1"}`);
}

/** Alleen bereikbaar met de link uit de mail aan info@allesis.nl. Openen verandert niets, pas de knop doet dat. */
export default async function Melding({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const { id, fout } = await searchParams;
  const m = isKenmerk(id) ? await haalBsMelding(id).catch(() => null) : null;
  if (!m || (m.soort !== "aanmelding" && m.soort !== "afmelding")) return <div className="gids"><h1>Melding niet gevonden</h1><p>Deze link klopt niet of de aanvraag is al opgeruimd.</p></div>;
  const nieuw = m.soort === "aanmelding";
  const g = m.gegevens;
  const klaar = m.besluit === "ja" ? (nieuw ? "Het kantoor staat op de site." : "Het kantoor is van de site gehaald.") : nieuw ? "Het kantoor komt niet op de site." : "Het kantoor blijft op de site staan.";
  const uitleg = nieuw ? "Na goedkeuren staat het kantoor meteen op de site." : g.bron === "eigen" ? "Goedkeuren wist de pagina en alle gegevens. Dat kun je niet terugdraaien." : "Goedkeuren haalt de pagina weg. Dit kantoor hebben we zelf opgezocht, dus terugzetten kan later nog.";
  return (
    <div className="gids">
      <h1>{m.besluit ? (m.besluit === "ja" ? "Goedgekeurd" : "Afgewezen") : nieuw ? `${g.zaak} op de site zetten?` : `${g.zaak} afmelden?`}</h1>
      {m.besluit && <p role="status">{klaar} De aanvrager krijgt hier geen mail over.</p>}
      {fout && !m.besluit && <p className="fout" role="alert">Dat lukte niet. Probeer het nog eens.</p>}
      <table className="gegevens"><tbody>{bsRijen(g).map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}</tbody></table>
      {!m.besluit && (
        <form action={beslis}>
          <input type="hidden" name="id" value={id as string} />
          <p className="klein">{uitleg}</p>
          <div className="knoppen"><button name="besluit" value="ja">Goedkeuren</button><button name="besluit" value="nee" className="licht">Afwijzen</button></div>
        </form>
      )}
      <p><a href={BS_URL}>Naar Belastingsupport</a></p>
    </div>
  );
}
