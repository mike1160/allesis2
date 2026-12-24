import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { bedragen, gidsTekst, gidsVan, isGidsRef, isTaal, type Soort, type Taal } from "@/lib/gids";
import { ingGeconfigureerd, testModus, verstuurOrder } from "@/lib/ing-checkout";
import { SITE_URL } from "@/lib/seo-config";
import "./gids.css";

export const metadata: Metadata = { title: { absolute: "Vermelding verlengen | Allesis" }, robots: { index: false, follow: false }, alternates: { canonical: null } };
export const dynamic = "force-dynamic";
type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

async function betaal(form: FormData) {
  "use server";
  const v = (k: string) => String(form.get(k) ?? "").trim();
  const taal: Taal = isTaal(v("taal")) ? (v("taal") as Taal) : "nl";
  const [ref, zaak, email] = [v("ref"), v("zaak").slice(0, 90), v("email").slice(0, 200)];
  const soort: Soort = v("soort") === "prime" ? "prime" : "basis";
  const terug = (fout: string) => redirect(`/gids-vermelding?${new URLSearchParams({ ref, zaak, taal, soort, fout })}`);
  if (!isGidsRef(ref)) terug("");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) terug("email");
  if (!ingGeconfigureerd()) terug("betaal");
  let naar = "";
  try {
    const r = await verstuurOrder({
      serviceId: process.env.ING_SL_CODE!.trim(),
      description: soort === "prime" ? "Prime in de gids 1 jaar" : "Gidsvermelding 1 jaar",
      reference: ref,
      amount: { value: bedragen(soort).centen, currency: "EUR" },
      returnUrl: `${SITE_URL}/gids-vermelding/betaald?taal=${taal}&gids=${ref.slice(0, 3)}`,
      exchangeUrl: `${SITE_URL}/api/betalen/exchange?taal=${taal}`,
      customer: { email },
      ...(testModus() ? { integration: { test: true } } : {}),
    });
    if (r.ok) naar = r.data.links!.redirect!;
    else console.error("[gids] order mislukt", JSON.stringify(r.pogingen));
  } catch (e) {
    console.error("[gids] order mislukt", e instanceof Error ? e.message : e);
  }
  if (!naar) terug("betaal");
  redirect(naar);
}

export default async function GidsVermelding({ searchParams }: Props) {
  const sp = await searchParams;
  const q = (k: string) => (typeof sp[k] === "string" ? (sp[k] as string) : "");
  const taal: Taal = isTaal(q("taal")) ? (q("taal") as Taal) : "nl";
  const soort: Soort = q("soort") === "prime" ? "prime" : "basis";
  const [ref, zaak] = [q("ref"), q("zaak").slice(0, 90)];
  const t = gidsTekst(taal, soort, ref);
  const b = bedragen(soort);
  return (
    <div className="gids" lang={taal}>
      <h1>{t.titel}</h1>
      {!isGidsRef(ref) || !zaak ? (
        <><p>{t.ongeldig}</p><p><a href={gidsVan(ref).url}>{t.naarGids}</a></p></>
      ) : (
        <>
          <p>{t.voor} <strong>{zaak}</strong>.</p>
          <table><tbody>
            <tr><th scope="row">{t.regel}</th><td>{b.ex}</td></tr>
            <tr><th scope="row">{t.btw}</th><td>{b.btw}</td></tr>
            <tr><th scope="row">{t.totaal}</th><td><strong>{b.totaal}</strong></td></tr>
          </tbody></table>
          <p>{t.stop}</p>
          {q("fout") && <p role="alert" className="fout">{q("fout") === "email" ? t.fout : t.foutBetaal}</p>}
          <form action={betaal}>
            <input type="hidden" name="taal" value={taal} /><input type="hidden" name="soort" value={soort} /><input type="hidden" name="ref" value={ref} /><input type="hidden" name="zaak" value={zaak} />
            <label htmlFor="email">{t.email}</label>
            <input id="email" name="email" type="email" autoComplete="email" required maxLength={200} />
            <button type="submit">{t.knop}</button>
          </form>
          <p className="klein">{t.zakelijk} <a href="/voorwaarden">{t.voorwaarden}</a></p>
        </>
      )}
    </div>
  );
}
