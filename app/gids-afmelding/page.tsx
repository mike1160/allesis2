import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { GIDS_URL } from "@/lib/gids";
import { besluitMelding, haalMelding, isKenmerk } from "@/lib/gids-melding";
import "../gids-vermelding/gids.css";

export const metadata: Metadata = { title: { absolute: "Afmelding gids | Allesis" }, robots: { index: false, follow: false }, alternates: { canonical: null }, referrer: "no-referrer" };
export const dynamic = "force-dynamic";

async function beslis(f: FormData) {
  "use server";
  const id = f.get("id");
  const keuze = f.get("besluit");
  if (!isKenmerk(id) || (keuze !== "ja" && keuze !== "nee")) return;
  const ok = await besluitMelding(id, keuze).then(() => true, (e) => { console.error("[gids] besluit mislukt", e); return false; });
  redirect(`/gids-afmelding?id=${id}${ok ? "" : "&fout=1"}`);
}

/** Alleen bereikbaar met de link uit de mail aan info@allesis.nl. Openen verandert niets, pas de knop doet dat. */
export default async function Afmelding({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const { id, fout } = await searchParams;
  const m = isKenmerk(id) ? await haalMelding(id).catch(() => null) : null;
  if (!m || m.soort !== "afmelding") return <div className="gids"><h1>Afmelding niet gevonden</h1><p>Deze link klopt niet of de aanvraag is al opgeruimd.</p></div>;
  const g = m.gegevens;
  const rijen = [["Zaak", `${g.zaak}, ${g.plaats}`], ["Van de eigenaar", g.eigenaar], ["Naam", g.naam], ["E-mail", g.email], ["Website", g.website], ["Telefoon", g.telefoon], ["Toelichting", g.tekst], ["Aangevraagd", new Date(m.gemaakt).toLocaleString("nl-NL", { dateStyle: "long", timeStyle: "short", timeZone: "Europe/Amsterdam" })]].filter(([, v]) => v);
  return (
    <div className="gids">
      <h1>{m.besluit === "ja" ? "Afgemeld" : m.besluit === "nee" ? "Afmelding afgewezen" : `${g.zaak} afmelden?`}</h1>
      {m.besluit && <p role="status">{m.besluit === "ja" ? "De vermelding is uit de gids gehaald." : "De vermelding blijft in de gids staan."} De aanvrager krijgt hier geen mail over.</p>}
      {fout && !m.besluit && <p className="fout" role="alert">Dat lukte niet. Probeer het nog eens.</p>}
      <table className="gegevens"><tbody>{rijen.map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}</tbody></table>
      {!m.besluit && (
        <form action={beslis}>
          <input type="hidden" name="id" value={id as string} />
          <p className="klein">{g.bron === "eigen" ? "Goedkeuren wist de pagina en alle gegevens. Dat kun je niet terugdraaien." : "Goedkeuren haalt de pagina weg. Deze zaak hebben we zelf opgezocht, dus terugzetten kan later nog."}</p>
          <div className="knoppen"><button name="besluit" value="ja">Goedkeuren en weghalen</button><button name="besluit" value="nee" className="licht">Afwijzen en laten staan</button></div>
        </form>
      )}
      <p><a href={m.besluit === "ja" ? GIDS_URL : `${GIDS_URL}/praktijk/${g.slug}`}>{m.besluit === "ja" ? "Naar de gids" : "Bekijk de vermelding"}</a></p>
    </div>
  );
}
