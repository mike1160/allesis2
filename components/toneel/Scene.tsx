"use client";

import dynamic from "next/dynamic";
import type { RegelBranche } from "@/lib/regels-2027";
import type { ToneelTaal } from "@/lib/toneel-teksten";

const laden = () => <div className="absolute inset-0 bg-[#1b2230]" />;
const RitSturen = dynamic(() => import("./RitSturen"), { ssr: false, loading: laden });
const DienstSchuif = dynamic(() => import("./DienstSchuif"), { ssr: false, loading: laden });
const RaamVegen = dynamic(() => import("./RaamVegen"), { ssr: false, loading: laden });
const ScriptScene = dynamic(() => import("./ScriptScene"), { ssr: false, loading: laden });

export default function Scene({ slug, taal = "nl" }: { slug: RegelBranche["slug"]; taal?: ToneelTaal }) {
  if (slug === "rijschool") return <RitSturen taal={taal} />;
  if (slug === "uitzendbureau") return <DienstSchuif taal={taal} />;
  if (slug === "schoonmaak") return <RaamVegen taal={taal} />;
  return <ScriptScene naam={slug} taal={taal} />;
}
