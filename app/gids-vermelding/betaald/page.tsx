import type { Metadata } from "next";
import Herladen from "@/app/hosting/betaald/Herladen";
import { gidsTekst, gidsVan, isGidsRef, isTaal, soortVan, type Taal } from "@/lib/gids";
import { haalOrderStatus, ingGeconfigureerd, isBetaald } from "@/lib/ing-checkout";
import "../gids.css";

export const metadata: Metadata = { title: { absolute: "Betaling | Allesis" }, robots: { index: false, follow: false }, alternates: { canonical: null } };
export const dynamic = "force-dynamic";

export default async function Betaald({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const q = (k: string) => (typeof sp[k] === "string" ? (sp[k] as string) : "");
  const taal: Taal = isTaal(q("taal")) ? (q("taal") as Taal) : "nl";
  const id = q("id") || q("orderId");
  const order = id && ingGeconfigureerd() ? await haalOrderStatus(id).catch(() => null) : null;
  const ref = order?.reference || q("gids");
  const t = gidsTekst(taal, soortVan(order?.amount?.value), ref);
  const bekend = isGidsRef(order?.reference ?? "");
  const staat = !id || (order && !bekend) ? "ongeldig" : order && isBetaald(order.status) ? "ok" : order && order.status.code < 0 ? "mis" : "bezig";
  const [kop, tekst] = { ok: [t.ok, t.okTekst], mis: [t.mis, t.misTekst], bezig: [t.bezig, t.bezigTekst], ongeldig: [t.titel, t.ongeldig] }[staat];
  return (
    <div className="gids" lang={taal} role="status">
      {staat === "bezig" && <Herladen />}
      <h1>{kop}</h1>
      <p>{tekst}</p>
      {staat !== "bezig" && <p><a href={gidsVan(ref).url}>{t.naarGids}</a></p>}
    </div>
  );
}
