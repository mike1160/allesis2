"use client";
import { useId, useState } from "react";
import { stuur } from "@/components/delen/meet";
import { KNOP, LINK, VELD } from "@/components/delen/stijl";
import TurnstileWidget from "@/components/forms/TurnstileWidget";

export function ThemamailFormulier() {
  const id = useId();
  const [email, setEmail] = useState("");
  const [token, setToken] = useState<string | null>(null);
  const [widget, setWidget] = useState(0);
  const [bezig, setBezig] = useState(false);
  const [fout, setFout] = useState("");
  const [klaar, setKlaar] = useState(false);

  async function aanmelden(e: React.FormEvent) {
    e.preventDefault();
    if (!token) { setFout("De controle of je een mens bent is nog bezig. Wacht een tel en probeer het opnieuw."); return; }
    setBezig(true); setFout("");
    const r = await stuur("themamail", { actie: "aanmelden", email: email.trim(), turnstileToken: token });
    setBezig(false);
    if (r.ok) setKlaar(true); else { setFout(r.fout); setToken(null); setWidget((w) => w + 1); }
  }

  if (klaar) return <p role="status" className="font-lato rounded-2xl bg-[#EFF5FF] p-6 text-lg leading-relaxed text-[#0b1220]">Kijk in je mail en tik op de link om het te bevestigen. Niets gekregen? Kijk bij de ongewenste mail. Stond je al op de lijst, dan krijg je geen nieuwe mail.</p>;
  return (
    <form onSubmit={aanmelden} noValidate>
      <label htmlFor={id} className="font-sora block text-lg font-bold text-[#0b1220]">Je e-mailadres</label>
      <input id={id} type="email" autoComplete="email" inputMode="email" required value={email} onChange={(e) => setEmail(e.target.value)} aria-describedby={`${id}u`} aria-invalid={!!fout || undefined} className={`${VELD} mt-2`} />
      <p id={`${id}u`} className="font-lato mt-2 leading-relaxed text-slate-600">We gebruiken je adres alleen voor deze mail en koppelen het nergens aan een bijdrage. In elke mail staat een link om je af te melden, dan wissen we je adres. Meer in de <a href="/privacy#delen" className={LINK}>privacyverklaring</a>.</p>
      <div className="mt-4"><TurnstileWidget key={widget} onToken={setToken} /></div>
      {fout && <p role="alert" className="font-lato mt-4 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-red-900">{fout}</p>}
      <button type="submit" disabled={bezig || !email.trim()} className={`${KNOP} mt-4 w-full sm:w-auto`}>{bezig ? "Even wachten…" : "Meld mij aan"}</button>
    </form>
  );
}

/** Bevestigen of afmelden vraagt één tik: mailscanners openen links zelf en mogen dan niets veranderen. */
export function ThemamailLink({ doel, id, s }: { doel: "bevestigen" | "afmelden"; id: string; s: string }) {
  const [stand, setStand] = useState<"open" | "bezig" | "klaar">("open");
  const [fout, setFout] = useState("");
  async function doe() {
    setStand("bezig"); setFout("");
    const r = await stuur("themamail", { actie: doel, id, s });
    if (r.ok) setStand("klaar"); else { setFout(r.fout); setStand("open"); }
  }
  if (stand === "klaar") return <p role="status" className="font-lato rounded-2xl bg-[#EFF5FF] p-6 text-lg text-[#0b1220]">{doel === "bevestigen" ? "Gelukt. Aan het begin van de maand krijg je het nieuwe thema." : "Je bent afgemeld en je adres is gewist."}</p>;
  return (
    <div>
      <button type="button" onClick={doe} disabled={stand === "bezig"} className={KNOP}>{doel === "bevestigen" ? "Ja, stuur mij de themamail" : "Meld mij af"}</button>
      {fout && <p role="alert" className="font-lato mt-4 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-red-900">{fout}</p>}
    </div>
  );
}
