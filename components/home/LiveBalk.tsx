"use client";

import { useEffect, useState } from "react";
import {
  Cloud,
  CloudDrizzle,
  CloudFog,
  CloudLightning,
  CloudRain,
  CloudSnow,
  CloudSun,
  Moon,
  Pause,
  Play,
  Sun,
  Wind,
  type LucideIcon,
} from "lucide-react";

type Weer = {
  temp: number | null;
  code?: number | null;
  voelt?: number | null;
  wind?: number | null;
  max?: number | null;
  min?: number | null;
  regenkans?: number | null;
  effect?: string;
};

type NieuwsItem = { titel: string; link: string; bron: string; onderwerp: "Security" | "Web" };

function weerBeeld(w: Weer): { tekst: string; Icoon: LucideIcon } {
  const c = w.code ?? -1;
  if (c === 0) return w.effect === "sterren" ? { tekst: "Helder", Icoon: Moon } : { tekst: "Zonnig", Icoon: Sun };
  if (c === 1 || c === 2) return { tekst: c === 1 ? "Overwegend helder" : "Half bewolkt", Icoon: CloudSun };
  if (c === 3) return { tekst: "Bewolkt", Icoon: Cloud };
  if (c === 45 || c === 48) return { tekst: "Mist", Icoon: CloudFog };
  if (c >= 51 && c <= 57) return { tekst: "Motregen", Icoon: CloudDrizzle };
  if ((c >= 61 && c <= 67) || (c >= 80 && c <= 82)) return { tekst: c >= 80 ? "Buien" : "Regen", Icoon: CloudRain };
  if ((c >= 71 && c <= 77) || c === 85 || c === 86) return { tekst: "Sneeuw", Icoon: CloudSnow };
  if (c >= 95) return { tekst: "Onweer", Icoon: CloudLightning };
  return { tekst: "Haarlem", Icoon: Cloud };
}

/**
 * Smalle livebalk bovenaan de homepage: weerbericht Haarlem + lopende nieuwskoppen
 * over websites en cybersecurity. Pauzeert bij hover/focus en respecteert "minder beweging".
 */
export default function LiveBalk() {
  const [weer, setWeer] = useState<Weer | null>(null);
  const [nieuws, setNieuws] = useState<NieuwsItem[]>([]);
  const [gepauzeerd, setGepauzeerd] = useState(false);

  useEffect(() => {
    let actief = true;
    fetch("/api/weer")
      .then((r) => (r.ok ? (r.json() as Promise<Weer>) : null))
      .then((w) => actief && w && setWeer(w))
      .catch(() => {});
    fetch("/api/nieuws")
      .then((r) => (r.ok ? (r.json() as Promise<{ items: NieuwsItem[] }>) : { items: [] }))
      .then((d) => actief && setNieuws(d.items ?? []))
      .catch(() => {});
    return () => {
      actief = false;
    };
  }, []);

  const beeld = weer ? weerBeeld(weer) : null;
  // Snelheid afhankelijk van de lengte, zodat het rustig blijft lezen.
  const duur = Math.max(40, nieuws.reduce((n, i) => n + i.titel.length, 0) / 9);

  return (
    <div className="border-b border-white/10 bg-[#0b1220] text-[13px] text-slate-300">
      <div className="mx-auto flex h-11 max-w-6xl items-stretch gap-4 px-4 md:px-6">
        {/* Weerbericht */}
        <div
          className="flex shrink-0 items-center gap-2 border-r border-white/10 pr-3 sm:gap-2.5 sm:pr-4"
          aria-label={weer && beeld ? `Weer in Haarlem: ${beeld.tekst}, ${weer.temp ?? "?"} graden` : "Weer in Haarlem"}
        >
          {beeld ? <beeld.Icoon className="h-4 w-4 text-slate-200" aria-hidden /> : <Cloud className="h-4 w-4 opacity-50" aria-hidden />}
          <span className="hidden font-semibold text-white sm:inline">Haarlem</span>
          <span className="tabular-nums text-white">{weer?.temp != null ? `${weer.temp}°` : "–"}</span>
          {beeld && <span className="hidden text-slate-400 md:inline">{beeld.tekst}</span>}
          {weer?.max != null && weer?.min != null && (
            <span className="hidden tabular-nums text-slate-400 lg:inline">
              · {weer.min}°/{weer.max}°
            </span>
          )}
          {weer?.wind != null && (
            <span className="hidden items-center gap-1 tabular-nums text-slate-400 xl:inline-flex">
              · <Wind className="h-3.5 w-3.5" aria-hidden /> {weer.wind} km/u
            </span>
          )}
          {weer?.regenkans != null && weer.regenkans >= 30 && (
            <span className="hidden tabular-nums text-slate-400 xl:inline">· {weer.regenkans}% regen</span>
          )}
        </div>

        {/* Nieuws */}
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <span className="hidden shrink-0 rounded bg-white/10 px-1.5 sm:inline py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-200">
            Nieuws
          </span>
          <div
            className="livebalk-mask relative min-w-0 flex-1 overflow-hidden"
            onMouseEnter={() => setGepauzeerd(true)}
            onMouseLeave={() => setGepauzeerd(false)}
            onFocus={() => setGepauzeerd(true)}
            onBlur={() => setGepauzeerd(false)}
          >
            {nieuws.length === 0 ? (
              <span className="text-slate-500">Laatste nieuws over websites en cybersecurity…</span>
            ) : (
              <ul
                className="livebalk-track flex w-max items-center whitespace-nowrap"
                style={{ animationDuration: `${duur}s`, animationPlayState: gepauzeerd ? "paused" : "running" }}
                aria-label="Nieuws over websites en cybersecurity"
              >
                {[...nieuws, ...nieuws].map((item, i) => (
                  <li key={`${item.link}-${i}`} className="pr-10" aria-hidden={i >= nieuws.length ? true : undefined}>
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer nofollow"
                      tabIndex={i >= nieuws.length ? -1 : undefined}
                      className="group inline-flex items-center gap-2 text-slate-300 no-underline transition hover:text-white"
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${item.onderwerp === "Security" ? "bg-amber-400/80" : "bg-sky-400/80"}`}
                        aria-hidden
                      />
                      <span className="hidden text-slate-500 sm:inline">{item.onderwerp === "Security" ? "Security" : "Web"}</span>
                      <span className="group-hover:underline">{item.titel}</span>
                      <span className="text-[11px] text-slate-500">— {item.bron}</span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
          {nieuws.length > 0 && (
            <button
              type="button"
              onClick={() => setGepauzeerd((p) => !p)}
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded text-slate-400 transition hover:bg-white/10 hover:text-white"
              aria-label={gepauzeerd ? "Nieuws laten lopen" : "Nieuws pauzeren"}
            >
              {gepauzeerd ? <Play className="h-3.5 w-3.5" aria-hidden /> : <Pause className="h-3.5 w-3.5" aria-hidden />}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
