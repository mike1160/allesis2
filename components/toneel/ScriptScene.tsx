"use client";

import { useEffect, useRef } from "react";
import type { ToneelTaal } from "@/lib/toneel-teksten";

type Start = (host: HTMLElement, taal?: string, opt?: Record<string, unknown>) => () => void;
const LADEN: Record<"zonnepanelen" | "kinderopvang" | "transport", () => Promise<{ start: Start }>> = {
  zonnepanelen: () => import("./scenes/zon.js") as unknown as Promise<{ start: Start }>,
  kinderopvang: () => import("./scenes/krijt.js") as unknown as Promise<{ start: Start }>,
  transport: () => import("./scenes/route.js") as unknown as Promise<{ start: Start }>,
};

/** Scènes die ook in de voorbeeldsites draaien (~/branche-demos/public/scenes), zonder React geschreven. */
export default function ScriptScene({ naam, taal }: { naam: keyof typeof LADEN; taal: ToneelTaal }) {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let weg = false, stop: (() => void) | undefined;
    LADEN[naam]().then((m) => { if (!weg && host.current) stop = m.start(host.current, taal, { midden: true }); });
    return () => { weg = true; stop?.(); };
  }, [naam, taal]);
  return <div ref={host} className="absolute inset-0 overflow-hidden bg-[#1b2230]" />;
}
