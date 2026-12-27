"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { ArrowRight, Check, Loader2, Sparkles } from "lucide-react";
import Gordijn from "./Gordijn";

type Uitslag = { sleutel: Sleutel; score: number | null };
type Sleutel = "vindbaar" | "ai" | "seo" | "avg" | "veilig" | "snel";

const ONDERDELEN: Record<Sleutel, { naam: string; uitleg: string; beter: string }> = {
  vindbaar: { naam: "Vindbaarheid", uitleg: "Kunnen mensen en zoekmachines uw site vinden?", beter: "Zoekmachines makkelijker de weg wijzen" },
  ai: { naam: "AI-zoekers (ChatGPT e.d.)", uitleg: "Begrijpen slimme zoekprogramma's wat u doet?", beter: "Zorgen dat ChatGPT en andere AI u begrijpen" },
  seo: { naam: "SEO (Google)", uitleg: "Is uw site netjes opgebouwd voor Google?", beter: "De pagina's netter opbouwen voor Google" },
  avg: { naam: "Privacy (AVG)", uitleg: "Gaat u goed om met gegevens van bezoekers?", beter: "Privacytekst en cookies goed regelen" },
  veilig: { naam: "Veiligheid", uitleg: "Zit de voordeur goed op slot?", beter: "Extra sloten op de voordeur" },
  snel: { naam: "Snelheid op mobiel", uitleg: "Hoe snel staat de pagina op een telefoon?", beter: "De site sneller maken op de telefoon" },
};
const VOLGORDE: Sleutel[] = ["vindbaar", "ai", "seo", "avg", "veilig", "snel"];

async function vraag(pad: string, body: object) {
  try {
    const r = await fetch(pad, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    return r.ok ? await r.json() : null;
  } catch {
    return null;
  }
}

type Props = { titel: ReactNode; bestelHref: string; bestelTekst: string; voorwaarden: ReactNode; vertrouwen: ReactNode; film?: ReactNode };

/** Kop van de homepage: het aanbod met alle gratis checks, en daarnaast de film. */
export default function WebsiteCheck({ titel, bestelHref, bestelTekst, voorwaarden, vertrouwen, film }: Props) {
  const [url, setUrl] = useState("");
  const [bezig, setBezig] = useState(false);
  const [fout, setFout] = useState("");
  const [domein, setDomein] = useState("");
  const [uitslag, setUitslag] = useState<Partial<Record<Sleutel, number | null>>>({});
  const [onbereikbaar, setOnbereikbaar] = useState(false);
  const gestart = domein !== "";
  const klaar = gestart && !bezig;

  async function start(e?: FormEvent, adres = url) {
    e?.preventDefault();
    if (bezig) return;
    const d = adres.trim().toLowerCase().replace(/^https?:\/\//, "").replace(/\/.*$/, "");
    if (!/^[a-z0-9.-]+\.[a-z]{2,}$/.test(d)) { setFout("Typ uw webadres, bijvoorbeeld uwbedrijf.nl"); return; }
    setFout(""); setDomein(d); setUitslag({}); setOnbereikbaar(false); setBezig(true);
    const zet = (x: Uitslag[]) => setUitslag((u) => ({ ...u, ...Object.fromEntries(x.map((i) => [i.sleutel, i.score])) }));

    const avgVraag = vraag("/api/avg-check", { domain: d });
    const aiVraag = vraag("/api/ai-vindbaarheid-check", { domain: d });
    const taken = [
      avgVraag.then((r) => zet([{ sleutel: "avg", score: r?.score ?? null }])),
      aiVraag.then((r) => zet([{ sleutel: "ai", score: r?.score ?? null }])),
      vraag("/api/beveiligingscheck", { domein: d }).then((r) => zet([{ sleutel: "veilig", score: r?.score ?? null }])),
      vraag("/api/pagespeed-check", { domain: d }).then((r) => zet([{ sleutel: "snel", score: r?.mobile?.score ?? null }, { sleutel: "seo", score: r?.mobile?.seo ?? null }])),
      Promise.all([avgVraag, aiVraag]).then(([a, i]) => {
        const ai = (id: string) => i?.checks?.find((c: { id: string; ok: boolean }) => c.id === id)?.ok;
        if (ai("homepage-reachability") === false) setOnbereikbaar(true);
        const punten = [ai("homepage-reachability"), ai("schema-org"), a?.checks?.sitemap?.ok, a?.checks?.httpsRedirect?.ok].filter((x) => typeof x === "boolean");
        zet([{ sleutel: "vindbaar", score: punten.length ? Math.round((punten.filter(Boolean).length / punten.length) * 100) : null }]);
      }),
    ];
    await Promise.all(taken);
    setBezig(false);
  }

  /* het tweede invulvak (bij de cartoon) start dezelfde check */
  const startRef = useRef(start);
  startRef.current = start;
  useEffect(() => {
    const opVraag = (e: Event) => {
      const adres = (e as CustomEvent<string>).detail;
      setUrl(adres);
      void startRef.current(undefined, adres);
      window.setTimeout(() => document.getElementById("check-uitslag")?.scrollIntoView({ behavior: "smooth", block: "start" }), 150);
    };
    window.addEventListener("allesis-check", opVraag);
    return () => window.removeEventListener("allesis-check", opVraag);
  }, []);

  const gemeten = VOLGORDE.filter((s) => typeof uitslag[s] === "number");
  const gemiddeld = gemeten.length ? Math.round(gemeten.reduce((t, s) => t + (uitslag[s] as number), 0) / gemeten.length) : 0;
  const winst = gemeten.filter((s) => (uitslag[s] as number) < 80).sort((a, b) => (uitslag[a] as number) - (uitslag[b] as number)).slice(0, 3);
  const oordeel =
    gemiddeld >= 80
      ? { kop: "Knap gedaan! Uw site staat er goed bij.", twist: "Eerlijk is eerlijk: veel hoeft er niet. Bij ons houdt u dat zo, voor een vaste lage prijs." }
      : gemiddeld >= 55
        ? { kop: "Een mooie basis! Hier zit nog winst.", twist: "U bent verder dan u denkt. De laatste stappen zetten wij graag voor u." }
        : { kop: "Het moeilijkste heeft u al gedaan: u bent online!", twist: "Nu is het tijd voor een opfrisbeurt. Daar hoeft u niets van te weten, dat doen wij." };

  const gelukt = gemeten.length > 0 && !onbereikbaar;

  return (
    <section id="websitecheck" aria-labelledby="check-titel" className="scroll-mt-20 bg-gradient-to-b from-[#FFF7EC] to-white px-6 py-8 md:px-10 md:py-14">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <div>
            <p className="font-lato text-xs font-bold uppercase tracking-[0.16em] text-[#b45309]">Hosting met gratis website · Haarlem</p>
            <h1 id="check-titel" className="font-sora mt-3 text-[clamp(2rem,4.2vw,3.3rem)] font-extrabold leading-tight tracking-tight text-[#0b1220]">{titel}*</h1>
            <p className="font-lato mt-4 text-lg text-slate-700">Hebt u al een website? Typ het adres. Wij kijken gratis hoe hij ervoor staat.</p>
            <form onSubmit={start} className="mt-4 flex flex-col gap-3 sm:flex-row" noValidate>
              <label htmlFor="check-url" className="sr-only">Uw webadres</label>
              <input id="check-url" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="uwbedrijf.nl" inputMode="url" autoCapitalize="none" autoCorrect="off" className="font-lato min-h-[56px] w-full rounded-xl border-2 border-slate-300 bg-white px-4 text-lg text-[#0b1220] focus:border-[#ef8030] focus:outline-none" />
              <button type="submit" disabled={bezig} className="font-lato inline-flex min-h-[56px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[#ef8030] px-7 text-lg font-bold text-[#0b1220] transition hover:brightness-105 disabled:opacity-60">
                {bezig ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden /> : <Sparkles className="h-5 w-5" aria-hidden />}
                {bezig ? "Even kijken…" : "Check mijn site"}
              </button>
            </form>
            {fout && <p role="alert" className="font-lato mt-2 font-bold text-[#b91c1c]">{fout}</p>}
            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link href={bestelHref} className="font-lato inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-[#ffd400] px-7 font-bold text-[#0b1220] transition hover:bg-[#ffe04d]">
                {bestelTekst} <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <Link href="/particulier" className="font-lato py-2 text-center font-bold text-[#0b1220] underline underline-offset-4">Particulier? Vanaf €9 p/m</Link>
            </div>
            <p className="font-lato mt-4 text-[13px] leading-relaxed text-slate-600">{voorwaarden}</p>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">{vertrouwen}</ul>
          </div>
          {film && <div className="mx-auto w-full max-w-[560px]">{film}</div>}
        </div>

        {gestart && (
          <div id="check-uitslag" className="mt-10 scroll-mt-24" aria-live="polite">
            {!onbereikbaar && <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {VOLGORDE.map((s) => {
                const score = uitslag[s];
                const kleur = typeof score !== "number" ? "#94a3b8" : score >= 80 ? "#15803d" : score >= 55 ? "#b45309" : "#c2410c";
                return (
                  <li key={s} className="rounded-2xl border border-slate-200 bg-white p-4">
                    <div className="flex items-baseline justify-between gap-3">
                      <p className="font-sora font-bold text-[#0b1220]">{ONDERDELEN[s].naam}</p>
                      <p className="font-sora text-2xl font-extrabold" style={{ color: kleur }}>{score === undefined ? "…" : score === null ? "–" : score}</p>
                    </div>
                    <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full transition-all duration-700" style={{ width: `${typeof score === "number" ? score : 0}%`, background: kleur }} /></div>
                    <p className="font-lato mt-2 text-sm text-slate-600">{score === null ? "Kon nu niet worden gemeten." : ONDERDELEN[s].uitleg}</p>
                  </li>
                );
              })}
            </ul>}

            {klaar && !gelukt && <p className="font-lato mt-6 text-lg font-bold text-[#0b1220]">Wij konden {domein} nu niet controleren. Kijk of het adres klopt en probeer het later nog eens.</p>}

            {klaar && gelukt && (
              <div className="mt-6 grid gap-6 rounded-3xl bg-[#0b1220] p-6 text-white md:p-8 lg:grid-cols-[1.4fr_1fr] lg:items-center">
                <div>
                <p className="font-lato text-sm font-bold text-white/70">{domein} · gemiddeld {gemiddeld} van 100</p>
                <p className="font-sora mt-2 text-2xl font-extrabold md:text-3xl">{oordeel.kop}</p>
                <p className="font-lato mt-2 text-lg text-white/85">{oordeel.twist}</p>
                {winst.length > 0 && (
                  <ul className="mt-5 space-y-2">
                    {winst.map((s) => (
                      <li key={s} className="font-lato flex items-center gap-3"><Check className="h-5 w-5 shrink-0 text-[#f6c453]" aria-hidden />{ONDERDELEN[s].beter}</li>
                    ))}
                  </ul>
                )}
                <p className="font-lato mt-6 text-lg font-bold">Wij regelen de overstap. U hoeft alleen één code op te vragen.</p>
                <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                  <Link href={`/overstappen?domein=${encodeURIComponent(domein)}`} className="font-lato inline-flex min-h-[54px] items-center justify-center gap-2 rounded-xl bg-[#ef8030] px-7 font-bold text-[#0b1220]">
                    Zo makkelijk stapt u over <ArrowRight className="h-4 w-4" aria-hidden />
                  </Link>
                  <Link href="/contact#offerte" className="font-lato inline-flex min-h-[54px] items-center justify-center rounded-xl border border-white/40 px-7 font-bold">Liever eerst een vraag</Link>
                </div>
                <p className="font-lato mt-4 text-xs text-white/60">Een snelle, automatische controle van uw homepage. Geen juridisch advies of volledig onderzoek.</p>
                </div>
                <div className="mx-auto w-full max-w-[360px] overflow-hidden rounded-2xl"><Gordijn beeld={3} /></div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
