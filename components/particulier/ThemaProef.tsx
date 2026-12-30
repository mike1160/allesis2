"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { fotoUrl } from "@/lib/fotos";
import { PARTICULIER_BESTEL, THEMAS } from "@/lib/particulier";
import { EXTRA_PROEF } from "@/lib/particulier-extra";
import { useLus, weinigBeweging } from "@/components/toneel/gebruik";

/** Per thema: wat u invult, wat er op de site komt te staan en wat er beweegt. */
const BASIS_PROEF: Record<string, { vraag: string; begin: string; kop: (n: string) => string; onder: string; knop: string; beweging: "slinger" | "licht" }> = {
  "huis-te-koop-website": { vraag: "Uw straat en huisnummer", begin: "Dorpsstraat 12", kop: (n) => `Te koop: ${n}`, onder: "Kom binnen kijken, van de voordeur tot de tuin.", knop: "Plan een bezichtiging", beweging: "licht" },
  "geboortesite-kind-0-tot-21": { vraag: "De naam van uw kind", begin: "Noor", kop: (n) => `Welkom, ${n}`, onder: "Je eerste foto's, en alles wat daarna komt.", knop: "Bekijk mijn eerste week", beweging: "licht" },
  "in-memoriam-website": { vraag: "De naam van wie u herdenkt", begin: "Henk de Boer", kop: (n) => `In herinnering: ${n}`, onder: "Een plek voor verhalen, foto's en lieve woorden.", knop: "Deel een herinnering", beweging: "licht" },
  "huisdier-in-memoriam": { vraag: "De naam van uw dier", begin: "Bobby", kop: (n) => `Dag lieve ${n}`, onder: "Voor altijd het mooiste maatje.", knop: "Bekijk de foto's", beweging: "licht" },
  "loterijpot-pagina": { vraag: "De naam van uw pot", begin: "Pot van kantoor", kop: (n) => n, onder: "Wie doet mee, wie heeft betaald en wat viel er?", knop: "Bekijk de stand", beweging: "slinger" },
  "bruiloft-website": { vraag: "Jullie namen", begin: "Emma en Daan", kop: (n) => `${n} gaan trouwen`, onder: "Zet de datum in je agenda en vier het met ons mee.", knop: "Ik ben erbij", beweging: "slinger" },
  "verjaardag-jubileum-website": { vraag: "Voor wie is het feest?", begin: "Oma Riet", kop: (n) => `Hoera voor ${n}!`, onder: "Kom je ook? En vertel je mooiste verhaal.", knop: "Stuur een verhaal", beweging: "slinger" },
  "reisblog-website": { vraag: "De naam van uw reis", begin: "Naar de bergen", kop: (n) => n, onder: "Volg de route en lees wat er onderweg gebeurt.", knop: "Waar zijn we nu?", beweging: "licht" },
  "cake-bakken-website": { vraag: "De naam van uw cakesite", begin: "Cake van Sam", kop: (n) => n, onder: "Recepten, filmpjes en foto's, vers uit de oven.", knop: "Bekijk het recept", beweging: "slinger" },
};
const PROEF: typeof BASIS_PROEF = { ...BASIS_PROEF };
for (const [slug, x] of Object.entries(EXTRA_PROEF)) PROEF[slug] = { ...x, kop: (n) => n, beweging: "slinger" };
const EERST = 10;
const KLEUR = ["#ff7a00", "#ffd34d", "#4db6ff", "#ff6f91", "#7ad98b", "#ffffff"];
const adres = (n: string) => `${n.toLowerCase().normalize("NFD").replace(/[^a-z0-9]/g, "").slice(0, 32) || "uwnaam"}.vercel.app`;

/** Typ een naam en zie meteen uw eigen site. Met `vast` staat het thema al vast. */
export default function ThemaProef({ vast }: { vast?: string }) {
  const [slug, setSlug] = useState(vast ?? "cake-bakken-website");
  const [namen, setNamen] = useState<Record<string, string>>({});
  const [alles, setAlles] = useState(false);
  const doek = useRef<HTMLCanvasElement>(null);
  const deeltjes = useRef<{ x: number; y: number; vx: number; vy: number; r: number; k: string; d: number }[]>([]);
  const thema = THEMAS.find((t) => t.slug === slug)!, p = PROEF[slug];
  const naam = namen[slug] ?? p.begin, toon = naam.trim() || p.begin;

  const strooi = (n: number) => {
    if (weinigBeweging()) return;
    for (let i = 0; i < n && deeltjes.current.length < 160; i++) deeltjes.current.push({ x: Math.random(), y: -0.05 - Math.random() * 0.3, vx: (Math.random() - 0.5) * 0.12, vy: 0.22 + Math.random() * 0.25, r: 5 + Math.random() * 7, k: KLEUR[(Math.random() * KLEUR.length) | 0], d: Math.random() * 6 });
  };
  const licht = p.beweging === "licht";
  useLus(doek, (dt, tijd) => {
    const c = doek.current!, dpr = Math.min(2, devicePixelRatio || 1), w = (c.width = c.clientWidth * dpr), h = (c.height = c.clientHeight * dpr), g = c.getContext("2d")!;
    if (weinigBeweging()) return;
    if (licht) {
      for (let i = 0; i < 26; i++) {
        const q = (tijd * (0.03 + (i % 5) * 0.008) + i * 0.137) % 1, x = ((i * 0.618) % 1) * w + Math.sin(tijd * 0.5 + i) * 18 * dpr, r = (3 + (i % 6) * 2.4) * dpr;
        const v = g.createRadialGradient(x, h * (1 - q), 0, x, h * (1 - q), r * 2.4);
        v.addColorStop(0, `rgba(255,226,160,${0.75 * Math.sin(q * Math.PI)})`); v.addColorStop(1, "rgba(255,226,160,0)");
        g.fillStyle = v; g.beginPath(); g.arc(x, h * (1 - q), r * 2.4, 0, 7); g.fill();
      }
      return;
    }
    if (Math.random() < dt * 5) strooi(1);
    for (const d of deeltjes.current) {
      d.x += (d.vx + Math.sin(tijd * 2 + d.d) * 0.04) * dt; d.y += d.vy * dt;
      g.save(); g.translate(d.x * w, d.y * h); g.rotate(tijd * 2 + d.d); g.scale(1, Math.cos(tijd * 4 + d.d)); g.fillStyle = d.k; g.fillRect((-d.r * dpr) / 2, (-d.r * dpr) / 3, d.r * dpr, d.r * 0.66 * dpr); g.restore();
    }
    deeltjes.current = deeltjes.current.filter((d) => d.y < 1.05);
  }, [licht]);

  return (
    <section id="proef" aria-labelledby="proef-titel" className="scroll-mt-20 bg-[#EFF5FF] px-6 py-16 md:px-10 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_1.45fr] lg:items-center lg:gap-14">
        <div>
          <h2 id="proef-titel" className="font-sora text-[clamp(1.9rem,4.2vw,3.1rem)] font-extrabold leading-[1.08] tracking-tight text-[#0b1220] text-balance">Typ een naam en zie uw site</h2>
          {!vast && (
            <div role="group" aria-label="Kies een thema" className="mt-6 flex flex-wrap gap-2">
              {(alles ? THEMAS : THEMAS.slice(0, EERST)).map((t) => (
                <button key={t.slug} type="button" aria-pressed={t.slug === slug} onClick={() => { setSlug(t.slug); if (PROEF[t.slug].beweging === "slinger") strooi(50); }} className={`font-lato min-h-[44px] rounded-full px-4 text-[15px] font-bold transition ${t.slug === slug ? "bg-diep text-white" : "bg-white text-[#0b1220] ring-1 ring-slate-300 hover:ring-slate-500"}`}>
                  {t.naam.replace(/-(website|pagina)$/, "").replace(" voor uw huisdier", " huisdier")}
                </button>
              ))}
              <button type="button" aria-expanded={alles} onClick={() => setAlles((a) => !a)} className="font-lato min-h-[44px] rounded-full border-2 border-dashed border-slate-400 px-4 text-[15px] font-bold text-[#0b1220]">
                {alles ? "Minder tonen" : `Alle ${THEMAS.length} thema's`}
              </button>
            </div>
          )}
          <label htmlFor="proef-naam" className="font-lato mt-7 block text-lg font-bold text-[#0b1220]">{p.vraag}</label>
          <input
            id="proef-naam" value={naam} maxLength={34} autoComplete="off"
            onFocus={(e) => e.target.select()}
            onChange={(e) => { setNamen((n) => ({ ...n, [slug]: e.target.value })); if (!licht) strooi(5); }}
            className="font-sora mt-2 w-full rounded-xl border-2 border-[#0b1220] bg-white px-5 py-4 text-2xl font-bold text-[#0b1220] outline-none focus:ring-4 focus:ring-primary/40"
          />
          <Link href={PARTICULIER_BESTEL(thema.naam)} className="font-lato mt-6 inline-flex min-h-[56px] items-center gap-2 rounded-xl bg-actie px-7 text-lg font-bold text-[#0b1220] transition hover:bg-actie-donker">
            Laat deze site maken <ArrowRight className="h-5 w-5" aria-hidden />
          </Link>
          <p className="font-lato mt-3 text-base text-slate-700">Gratis gemaakt. €5,99 per maand incl. btw met hosting, €71,88 in één keer voor 12 maanden. Zonder domeinnaam of mail.</p>
        </div>
        <div className="overflow-hidden rounded-2xl bg-[#0b1220] shadow-[0_30px_70px_-28px_rgba(11,18,32,0.7)]">
          <p className="font-lato mx-3 my-3 truncate rounded-lg bg-white/12 px-4 py-2 text-base text-white" aria-live="polite">{adres(toon)}</p>
          <div className="relative flex h-[440px] items-end overflow-hidden md:h-[520px]">
            {/* eslint-disable-next-line @next/next/no-img-element -- Unsplash vraagt om direct te linken naar hun CDN */}
            <img key={slug} src={fotoUrl(thema.foto, 1200)} alt={thema.foto.alt} loading="lazy" className="proef-in absolute inset-0 h-full w-full object-cover" />
            <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#0b1220]/95 via-[#0b1220]/45 to-transparent" />
            <canvas ref={doek} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" />
            <div key={`t-${slug}`} className="proef-in relative w-full p-7 text-white md:p-10">
              <p className="font-sora break-words text-[clamp(2rem,4.6vw,3.6rem)] font-extrabold leading-[1.05] tracking-tight text-balance">{p.kop(toon)}</p>
              <p className="font-lato mt-3 max-w-md text-lg text-white/90">{p.onder}</p>
              <span className="font-lato mt-5 inline-block rounded-full bg-white px-6 py-3 font-bold text-[#0b1220]">{p.knop}</span>
            </div>
          </div>
          <p className="font-lato px-4 py-3 text-sm text-white/75">Voorbeeld. Of het adres nog vrij is, kijken wij voor u na. {!thema.foto.src && `Foto: ${thema.foto.fotograaf} / Unsplash`}</p>
        </div>
      </div>
    </section>
  );
}
