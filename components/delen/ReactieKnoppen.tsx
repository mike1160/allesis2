"use client";
import { useState, useSyncExternalStore } from "react";
import { Hand, Heart, ThumbsUp } from "lucide-react";
import { stuur } from "@/components/delen/meet";

const REACTIES = [
  { soort: "hielp", naam: "Dit hielp mij", icoon: ThumbsUp },
  { soort: "herken", naam: "Ik herken dit", icoon: Hand },
  { soort: "dank", naam: "Dankjewel", icoon: Heart },
] as const;
type Soort = (typeof REACTIES)[number]["soort"];

const SLEUTEL = "delen-getikt";
const luisteraars = new Set<() => void>();
const lees = () => { try { return localStorage.getItem(SLEUTEL) ?? ""; } catch { return ""; } };
const abonneer = (f: () => void) => { luisteraars.add(f); return () => { luisteraars.delete(f); }; };

/** Drie knoppen, geen reactieveld. Of je al getikt hebt, staat alleen in je eigen browser. */
export default function ReactieKnoppen({ id, aantallen }: { id: string; aantallen: Record<Soort, number> }) {
  const bewaard = useSyncExternalStore(abonneer, lees, () => "");
  const [extra, setExtra] = useState<Partial<Record<Soort, number>>>({});
  const [fout, setFout] = useState("");
  const getikt = (s: Soort) => bewaard.includes(`${id}:${s};`) || extra[s] !== undefined;

  async function tik(soort: Soort) {
    if (getikt(soort)) return;
    setFout("");
    setExtra((e) => ({ ...e, [soort]: aantallen[soort] + 1 }));
    const r = await stuur<{ aantal: number }>("reageer", { id, soort });
    if (!r.ok) { setExtra((e) => ({ ...e, [soort]: undefined })); setFout(r.fout); return; }
    setExtra((e) => ({ ...e, [soort]: r.aantal }));
    // Alleen de laatste tweehonderd of zo onthouden.
    try { localStorage.setItem(SLEUTEL, (`${lees()}${id}:${soort};`).slice(-9000)); } catch {}
    luisteraars.forEach((f) => f());
  }

  return (
    <div className="font-lato" role="group" aria-label="Laat iets weten aan de schrijver">
      <div className="flex flex-wrap gap-2.5">
        {REACTIES.map(({ soort, naam, icoon: Icoon }) => {
          const al = getikt(soort), n = Math.max(extra[soort] ?? 0, aantallen[soort]);
          return (
            <button key={soort} type="button" onClick={() => tik(soort)} aria-pressed={al} className={`inline-flex min-h-[48px] items-center gap-2 rounded-full border px-5 font-bold transition focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary ${al ? "border-primary bg-[#EAF3DE] text-primary-dark" : "cursor-pointer border-slate-300 bg-white text-[#0b1220] hover:border-primary hover:bg-[#F4F8EC]"}`}>
              <Icoon className="h-4 w-4" aria-hidden />{naam}{n > 0 && <span className="tabular-nums">{n}</span>}
            </button>
          );
        })}
      </div>
      {fout && <p role="alert" className="mt-2 text-red-800">{fout}</p>}
    </div>
  );
}
