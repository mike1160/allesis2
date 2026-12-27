"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { ArrowRight, Check, Loader2, Sparkles } from "lucide-react";
import Gordijn, { GORDIJN_TEKST } from "./Gordijn";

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

type Props = { titel: ReactNode; bestelHref: string; bestelTekst: string; voorwaarden: ReactNode; vertrouwen: ReactNode };

/** Kop van de homepage: het aanbod, het mannetje als blikvanger en de gratis check. */
export default function WebsiteCheck({ titel, bestelHref, bestelTekst, voorwaarden, vertrouwen }: Props) {
  const [url, setUrl] = useState("");
  const [bezig, setBezig] = useState(false);
  const [fout, setFout] = useState("");
  const [domein, setDomein] = useState("");
  const [uitslag, setUitslag] = useState<Partial<Record<Sleutel, number | null>>>({});
  const [onbereikbaar, setOnbereikbaar] = useState(false);
  const [deels, setDeels] = useState(false);
  const gestart = domein !== "";
  const klaar = gestart && !bezig;

  const [verhaal, setVerhaal] = useState<0 | 1 | 2 | 3>(0);

  /* het tekenfilmpje loopt rond zolang er nog niets gecontroleerd is */
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setVerhaal(1); return; }
    const id = window.setInterval(() => setVerhaal((v) => ((v + 1) % 4) as 0 | 1 | 2 | 3), 2800);
    return () => window.clearInterval(id);
  }, []);

  async function start(e: FormEvent) {
    e.preventDefault();
    const d = url.trim().toLowerCase().replace(/^https?:\/\//, "").replace(/\/.*$/, "");
    if (!/^[a-z0-9.-]+\.[a-z]{2,}$/.test(d)) { setFout("Typ uw webadres, bijvoorbeeld uwbedrijf.nl"); return; }
    setFout(""); setDomein(d); setUitslag({}); setOnbereikbaar(false); setDeels(false); setBezig(true);
    const zet = (x: Uitslag[]) => setUitslag((u) => ({ ...u, ...Object.fromEntries(x.map((i) => [i.sleutel, i.score])) }));

    const avgVraag = vraag("/api/avg-check", { domain: d });
    const aiVraag = vraag("/api/ai-vindbaarheid-check", { domain: d });
    const veiligVraag = vraag("/api/beveiligingscheck", { domein: d });
    const taken = [
      avgVraag.then((r) => zet([{ sleutel: "avg", score: r?.score ?? null }])),
      aiVraag.then((r) => zet([{ sleutel: "ai", score: r?.score ?? null }])),
      veiligVraag.then((r) => zet([{ sleutel: "veilig", score: r?.score ?? null }])),
      vraag("/api/pagespeed-check", { domain: d }).then((r) => zet([{ sleutel: "snel", score: r?.mobile?.score ?? null }, { sleutel: "seo", score: r?.mobile?.seo ?? null }])),
      Promise.all([avgVraag, aiVraag]).then(([a, i]) => {
        const ai = (id: string) => i?.checks?.find((c: { id: string; ok: boolean }) => c.id === id)?.ok;
        const punten = [ai("homepage-reachability"), ai("schema-org"), a?.checks?.sitemap?.ok, a?.checks?.httpsRedirect?.ok].filter((x) => typeof x === "boolean");
        zet([{ sleutel: "vindbaar", score: punten.length ? Math.round((punten.filter(Boolean).length / punten.length) * 100) : null }]);
      }),
    ];
    await Promise.all(taken);

    /* Kon onze robot de homepage niet lezen, dan zeggen privacy, AI en vindbaarheid niets: liever niets tonen dan iets onwaars. */
    const [avg, ai, veilig] = await Promise.all([avgVraag, aiVraag, veiligVraag]);
    const nietGelezen = ai?.checks?.find((c: { id: string; ok: boolean }) => c.id === "homepage-reachability")?.ok === false || avg?.checks?.ssl?.ok === false;
    if (nietGelezen) {
      if (typeof veilig?.score === "number") {
        setDeels(true);
        zet([{ sleutel: "avg", score: null }, { sleutel: "ai", score: null }, { sleutel: "vindbaar", score: null }]);
      } else setOnbereikbaar(true);
    }
    setBezig(false);
  }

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
  const beeld: 0 | 1 | 2 | 3 = bezig ? 1 : klaar ? (gelukt ? 3 : 1) : verhaal;

  return (
    <section id="websitecheck" aria-labelledby="check-titel" className="scroll-mt-20 bg-gradient-to-b from-[#FFF1DC] to-white px-5 py-5 md:px-10 md:py-12">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-4 lg:grid-cols-2 lg:gap-x-12">
          <h1 id="check-titel" className="font-sora self-end text-center text-[clamp(1.6rem,4vw,3.2rem)] font-extrabold leading-tight tracking-tight text-[#0b1220] lg:col-start-1 lg:row-start-1 lg:text-left">{titel}*</h1>

          <figure className="mx-auto flex w-full max-w-[340px] flex-col lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:max-w-[520px] lg:self-center">
            <figcaption className="font-sora relative mb-3 flex min-h-[52px] items-center justify-center rounded-2xl bg-white px-4 py-2 text-center text-sm font-bold text-[#0b1220] shadow-md lg:text-lg">
              {GORDIJN_TEKST[beeld]}
              <span aria-hidden className="absolute -bottom-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 bg-white" />
            </figcaption>
            <div className="overflow-hidden rounded-3xl shadow-xl ring-4 ring-white"><Gordijn beeld={beeld} /></div>
          </figure>

          <div className="self-start lg:col-start-1 lg:row-start-2">
            <p className="font-lato text-center text-lg font-bold text-[#0b1220] lg:text-left">Hoe staat uw website ervoor? Kijk gratis:</p>
            <form onSubmit={start} className="mt-3 flex flex-col gap-2 sm:flex-row" noValidate>
              <label htmlFor="check-url" className="sr-only">Uw webadres</label>
              <input id="check-url" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="uwbedrijf.nl" inputMode="url" autoCapitalize="none" autoCorrect="off" className="font-lato min-h-[56px] w-full rounded-xl border-2 border-[#ef8030] bg-white px-4 text-lg text-[#0b1220] focus:outline-none focus:ring-4 focus:ring-[#ef8030]/30" />
              <button type="submit" disabled={bezig} className="font-lato inline-flex min-h-[56px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[#ef8030] px-7 text-lg font-bold text-[#0b1220] transition hover:brightness-105 disabled:opacity-60">
                {bezig ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden /> : <Sparkles className="h-5 w-5" aria-hidden />}
                {bezig ? "Even kijken…" : "Check mijn site"}
              </button>
            </form>
            {fout && <p role="alert" className="font-lato mt-2 font-bold text-[#b91c1c]">{fout}</p>}
            <div className="mt-3 flex flex-col items-center lg:items-start">
              <Link href={bestelHref} className="font-lato inline-flex items-center gap-2 py-2 font-bold text-primary underline underline-offset-4">
                <span className="text-balance text-center">Nog geen website? <span className="whitespace-nowrap">{bestelTekst}</span></span> <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
              </Link>
              <Link href="/particulier" className="font-lato whitespace-nowrap py-2 text-sm text-slate-600 underline underline-offset-4">Particulier? Vanaf € 9 p/m</Link>
            </div>
            <p className="font-lato mt-2 text-center text-xs leading-relaxed text-slate-500 lg:text-left">{voorwaarden}</p>
            <ul className="mt-4 hidden gap-2 sm:grid sm:grid-cols-2">{vertrouwen}</ul>
          </div>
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

            {klaar && !gelukt && <p className="font-lato mt-6 text-lg font-bold text-[#0b1220]">Wij konden {domein} nu niet controleren. Klopt het adres precies (ook streepjes en punten)? Probeer het anders later nog eens.</p>}

            {klaar && gelukt && deels && <p className="font-lato mt-4 text-slate-700">Een paar onderdelen konden wij niet meten: onze robot kon uw homepage niet lezen. Dat zoeken wij graag voor u uit.</p>}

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
