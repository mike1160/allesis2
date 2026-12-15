"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { TALEN, taalVanPad } from "@/lib/talen";

/* Gewone <a>-links: de keuze voor Nederlands zet een cookie via proxy.ts, dat heeft een echte paginaverversing nodig. */

/** Uitklapmenu voor de header. */
export function TaalDropdown() {
  const huidig = taalVanPad(usePathname() ?? "/");
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const buiten = (e: PointerEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const toets = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("pointerdown", buiten);
    document.addEventListener("keydown", toets);
    return () => { document.removeEventListener("pointerdown", buiten); document.removeEventListener("keydown", toets); };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label="Taal kiezen / Choose language"
        className="font-lato inline-flex min-h-[40px] cursor-pointer items-center gap-1 rounded-lg px-2 text-sm font-bold text-neutral-dark transition hover:bg-neutral-light"
      >
        {huidig.toUpperCase()}
        <ChevronDown className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden />
      </button>
      {open && (
        <ul className="absolute right-0 top-full mt-2 w-44 overflow-hidden rounded-xl border border-slate-200 bg-white py-1 shadow-lg">
          {TALEN.map((t) => (
            <li key={t.code}>
              <a
                href={t.href}
                lang={t.code}
                aria-current={t.code === huidig ? "true" : undefined}
                className={`font-lato flex min-h-[44px] items-center justify-between px-4 text-sm no-underline hover:bg-slate-50 ${t.code === huidig ? "font-bold text-primary" : "text-neutral-dark"}`}
              >
                {t.naam} <span className="text-xs text-slate-500">{t.kort}</span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/** Rij knoppen voor het mobiele menu. */
export function TaalRij() {
  const huidig = taalVanPad(usePathname() ?? "/");
  return (
    <ul className="flex flex-wrap gap-2">
      {TALEN.map((t) => (
        <li key={t.code}>
          <a
            href={t.href}
            lang={t.code}
            aria-current={t.code === huidig ? "true" : undefined}
            className={`font-lato inline-flex min-h-[40px] items-center rounded-full border px-3.5 text-sm font-semibold no-underline ${t.code === huidig ? "border-primary bg-primary text-white" : "border-slate-200 bg-white text-neutral-dark"}`}
          >
            {t.naam}
          </a>
        </li>
      ))}
    </ul>
  );
}
