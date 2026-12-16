import Link from "next/link";
import { SOORT_INFO, padVan, titelUit, WIJSHEID_DELEN } from "@/lib/delen/soorten";
import { themaVan } from "@/lib/delen/themas";
import type { Bijdrage } from "@/lib/delen/opslag";

export function TeamLabel() {
  return <span className="font-lato inline-flex rounded-full bg-[#0b1220] px-3 py-1 text-sm font-bold text-white">Van het Allesis-team</span>;
}

/** Aantal "Dit hielp mij". Bij nul laten we niets zien. */
export const hielpTekst = (n: number) => (n === 1 ? "Hielp 1 keer iemand" : `Hielp ${n} keer iemand`);

export default function BijdrageKaart({ b, metThema = false, onder, kop: Kop = "h3" }: { b: Bijdrage; metThema?: boolean; onder?: string; kop?: "h2" | "h3" | "h4" }) {
  const koppen: string[] = WIJSHEID_DELEN.map((d) => d.kop);
  const tekst = b.tekst.split("\n").filter((r) => r.trim() && !koppen.includes(r.trim())).join(" ");
  // Bij een korte tip is de titel het begin van de tekst zelf: dan één keer laten zien.
  const dubbel = b.titel === titelUit(b.tekst) || tekst.startsWith(b.titel.replace(/…$/, ""));
  const kort = tekst.length > 240 ? `${tekst.slice(0, 240).replace(/\s+\S*$/, "")}…` : tekst;
  return (
    <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-slate-400 md:p-6">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <span className="font-lato text-sm font-bold text-slate-600">{SOORT_INFO[b.soort].naam}{metThema ? ` over ${themaVan(b.thema)?.over ?? b.thema}` : ""}</span>
        {b.herkomst === "team" && <TeamLabel />}
      </div>
      <Kop className={dubbel ? "font-lato text-lg leading-relaxed text-[#0b1220]" : "font-sora text-xl font-bold leading-snug text-[#0b1220]"}>
        <Link href={padVan(b)} className="text-inherit no-underline hover:underline">{dubbel ? kort : b.titel}</Link>
      </Kop>
      {!dubbel && kort && <p className="font-lato mt-2 leading-relaxed text-slate-700">{kort}</p>}
      {(onder || b.aantal_hielp > 0) && <p className="font-lato mt-auto pt-4 text-sm text-slate-600">{onder ?? hielpTekst(b.aantal_hielp)}</p>}
    </article>
  );
}
