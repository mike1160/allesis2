"use client";

import { useEffect, useState, type FormEvent } from "react";
import Gordijn, { GORDIJN_TEKST } from "./Gordijn";

/** De cartoon als doorlopend verhaaltje: van bang achter het gordijn tot de strandstoel. */
export default function CartoonVerhaal() {
  const [beeld, setBeeld] = useState<0 | 1 | 2 | 3>(0);

  const [url, setUrl] = useState("");
  const [fout, setFout] = useState(false);

  function kijk(e: FormEvent) {
    e.preventDefault();
    const d = url.trim().toLowerCase().replace(/^https?:\/\//, "").replace(/\/.*$/, "");
    if (!/^[a-z0-9.-]+\.[a-z]{2,}$/.test(d)) { setFout(true); return; }
    setFout(false);
    window.dispatchEvent(new CustomEvent("allesis-check", { detail: d }));
  }

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setBeeld((v) => ((v + 1) % 4) as 0 | 1 | 2 | 3), 3200);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="mx-auto w-full max-w-[420px]">
    <figure>
      <div className="overflow-hidden rounded-3xl shadow-xl ring-1 ring-black/5"><Gordijn beeld={beeld} /></div>
      <figcaption className="font-sora mt-3 text-center text-base font-bold text-[#0b1220]">{GORDIJN_TEKST[beeld]}</figcaption>
    </figure>
      <form onSubmit={kijk} className="mt-4 flex flex-col gap-2 sm:flex-row" noValidate>
        <label htmlFor="check-url-2" className="sr-only">Uw webadres</label>
        <input id="check-url-2" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="uwbedrijf.nl" inputMode="url" autoCapitalize="none" autoCorrect="off" className="font-lato min-h-[52px] w-full rounded-xl border-2 border-slate-300 bg-white px-4 text-lg text-[#0b1220] focus:border-[#ef8030] focus:outline-none" />
        <button type="submit" className="font-lato min-h-[52px] shrink-0 rounded-xl bg-[#ef8030] px-6 font-bold text-[#0b1220] transition hover:brightness-105">Check mijn site</button>
      </form>
      {fout && <p role="alert" className="font-lato mt-2 font-bold text-[#b91c1c]">Typ uw webadres, bijvoorbeeld uwbedrijf.nl</p>}
    </div>
  );
}
