"use client";

import { useEffect, useState } from "react";
import { Copy, ExternalLink } from "lucide-react";

/** Veelgebruikte bedrijven. Waar we de uitlegpagina kennen, linken we daarheen; anders naar de voorpagina om in te loggen. */
const BEDRIJVEN: { naam: string; url: string; uitleg?: boolean }[] = [
  { naam: "TransIP", url: "https://www.transip.eu/knowledgebase/entry/56-obtain-authorization-token-domain-transip", uitleg: true },
  { naam: "Hostnet", url: "https://www.hostnet.nl" },
  { naam: "Mijndomein", url: "https://www.mijndomein.nl" },
  { naam: "Vimexx", url: "https://www.vimexx.nl" },
  { naam: "Versio", url: "https://www.versio.nl" },
  { naam: "Antagonist", url: "https://www.antagonist.nl" },
  { naam: "Yourhosting", url: "https://www.yourhosting.nl" },
  { naam: "Neostrada", url: "https://www.neostrada.nl" },
  { naam: "STRATO", url: "https://www.strato.nl" },
  { naam: "one.com", url: "https://www.one.com/nl/" },
  { naam: "IONOS", url: "https://ionos.co.uk/help/domains/transferring-your-domain-away-from-ionos-to-another-provider/transferring-a-domain-from-11-ionos-to-another-provider", uitleg: true },
  { naam: "GoDaddy", url: "https://www.godaddy.com/nl/help/get-the-auth-code-for-my-domain-1685", uitleg: true },
  { naam: "Hostinger", url: "https://www.hostinger.com/nl" },
  { naam: "KPN", url: "https://www.kpn.com/zakelijk/service/verhuizing-doorgeven/domeinnaam.htm", uitleg: true },
  { naam: "Ander bedrijf", url: "" },
];

/** Maakt het briefje waarmee u de verhuiscode opvraagt. U verstuurt het zelf; hier wordt niets opgeslagen. */
export default function VerhuisAanvraag() {
  const [keuze, setKeuze] = useState(0);
  const [domein, setDomein] = useState("");
  const [naam, setNaam] = useState("");
  const [gekopieerd, setGekopieerd] = useState(false);

  useEffect(() => {
    const d = new URLSearchParams(window.location.search).get("domein");
    if (!d) return;
    const id = requestAnimationFrame(() => setDomein(d));
    return () => cancelAnimationFrame(id);
  }, []);

  const b = BEDRIJVEN[keuze];
  const adres = domein.trim() || "uwbedrijf.nl";
  const brief = `Beste ${b.url ? b.naam : "heer, mevrouw"},

Ik wil mijn domeinnaam ${adres} verhuizen naar een andere partij.
Wilt u mij de verhuiscode (token) sturen en de domeinnaam vrijgeven voor verhuizing?

Let op: ik zeg nu nog niets op. Houd de domeinnaam en e-mail actief tot de verhuizing klaar is.

Met vriendelijke groet,
${naam.trim() || "uw naam"}`;

  const kopieer = async () => {
    try { await navigator.clipboard.writeText(brief); setGekopieerd(true); setTimeout(() => setGekopieerd(false), 2500); } catch { setGekopieerd(false); }
  };
  const veld = "font-lato min-h-[52px] w-full rounded-xl border-2 border-slate-300 bg-white px-4 text-base text-[#0b1220] focus:border-[#ef8030] focus:outline-none";

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
      <div className="grid gap-4 md:grid-cols-3">
        <label className="font-lato text-sm font-bold text-[#0b1220]">Bij welk bedrijf zit u nu?
          <select value={keuze} onChange={(e) => setKeuze(Number(e.target.value))} className={`${veld} mt-1`}>
            {BEDRIJVEN.map((x, i) => <option key={x.naam} value={i}>{x.naam}</option>)}
          </select>
        </label>
        <label className="font-lato text-sm font-bold text-[#0b1220]">Uw webadres
          <input value={domein} onChange={(e) => setDomein(e.target.value)} placeholder="uwbedrijf.nl" className={`${veld} mt-1`} />
        </label>
        <label className="font-lato text-sm font-bold text-[#0b1220]">Uw naam
          <input value={naam} onChange={(e) => setNaam(e.target.value)} placeholder="Voor- en achternaam" className={`${veld} mt-1`} />
        </label>
      </div>
      <pre className="font-lato mt-5 whitespace-pre-wrap rounded-2xl bg-slate-50 p-5 text-[15px] leading-relaxed text-slate-800">{brief}</pre>
      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
        <button type="button" onClick={kopieer} className="font-lato inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-[#ef8030] px-6 font-bold text-[#0b1220]">
          <Copy className="h-4 w-4" aria-hidden /> {gekopieerd ? "Gekopieerd!" : "Kopieer het briefje"}
        </button>
        {b.url && (
          <a href={b.url} target="_blank" rel="noopener noreferrer" className="font-lato inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl border-2 border-slate-300 px-6 font-bold text-[#0b1220]">
            {b.uitleg ? `Uitleg van ${b.naam}` : `Naar ${b.naam} om in te loggen`} <ExternalLink className="h-4 w-4" aria-hidden />
          </a>
        )}
      </div>
      <p className="font-lato mt-3 text-sm text-slate-500">Plak het briefje in een mail of in het contactformulier van uw bedrijf. Vaak staat de code ook gewoon in uw account, onder &quot;Domeinnamen&quot;.</p>
    </div>
  );
}
