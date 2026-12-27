"use client";

import { useEffect, useState } from "react";
import Gordijn, { GORDIJN_TEKST } from "./Gordijn";

/** De cartoon als doorlopend verhaaltje: van bang achter het gordijn tot de strandstoel. */
export default function CartoonVerhaal() {
  const [beeld, setBeeld] = useState<0 | 1 | 2 | 3>(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setBeeld((v) => ((v + 1) % 4) as 0 | 1 | 2 | 3), 3200);
    return () => clearInterval(id);
  }, []);

  return (
    <figure className="mx-auto w-full max-w-[420px]">
      <div className="overflow-hidden rounded-3xl shadow-xl ring-1 ring-black/5"><Gordijn beeld={beeld} /></div>
      <figcaption className="font-sora mt-3 text-center text-base font-bold text-[#0b1220]">{GORDIJN_TEKST[beeld]}</figcaption>
    </figure>
  );
}
