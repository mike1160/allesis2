"use client";

import { useId, useState } from "react";
import { ALLEEN_HOSTING, FUNCTIES, MAX_FOTO_BYTES, MAX_FOTOS, MAX_FOTOS_TOTAAL, STIJLEN, type Aanbod } from "@/lib/website-aanvraag";

export type GekozenFoto = { naam: string; data: string; bytes: number; voorbeeld: string };

const labelClass = "mb-1 block text-sm font-bold text-gray-700";

function laadAfbeelding(file: File): Promise<HTMLImageElement> {
  return new Promise((ok, fout) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => { URL.revokeObjectURL(url); ok(img); };
    img.onerror = () => { URL.revokeObjectURL(url); fout(new Error("onleesbaar")); };
    img.src = url;
  });
}

/** Verkleint in de browser, zodat foto's van een telefoon binnen één verzoek passen. Haalt ook locatiegegevens uit de foto. */
async function verklein(file: File): Promise<GekozenFoto> {
  const img = await laadAfbeelding(file);
  const breedte = img.naturalWidth || 800;
  const hoogte = img.naturalHeight || 800;
  const teken = (max: number, type: "image/png" | "image/jpeg", q?: number) => {
    const schaal = Math.min(1, max / Math.max(breedte, hoogte));
    const c = document.createElement("canvas");
    c.width = Math.max(1, Math.round(breedte * schaal));
    c.height = Math.max(1, Math.round(hoogte * schaal));
    const ctx = c.getContext("2d")!;
    if (type === "image/jpeg") { ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, c.width, c.height); }
    ctx.drawImage(img, 0, 0, c.width, c.height);
    return c.toDataURL(type, q);
  };
  const grootte = (d: string) => Math.floor(((d.length - d.indexOf(",") - 1) * 3) / 4);

  let uit = "";
  if (file.type === "image/png" || file.type === "image/svg+xml") uit = teken(900, "image/png"); // logo: doorzichtig houden
  if (!uit || grootte(uit) > MAX_FOTO_BYTES) {
    for (const [max, q] of [[1800, 0.82], [1600, 0.72], [1300, 0.65], [1000, 0.55], [700, 0.5]] as const) {
      uit = teken(max, "image/jpeg", q);
      if (grootte(uit) <= MAX_FOTO_BYTES) break;
    }
  }
  return { naam: file.name, data: uit.slice(uit.indexOf(",") + 1), bytes: grootte(uit), voorbeeld: uit };
}

export default function WensenVelden({
  aanbod,
  inputClass,
  fotos,
  onFotos,
}: {
  aanbod: Aanbod;
  inputClass: string;
  fotos: GekozenFoto[];
  onFotos: (f: GekozenFoto[]) => void;
}) {
  const id = useId();
  const [melding, setMelding] = useState("");
  const [bezig, setBezig] = useState(false);
  const functies = FUNCTIES.filter((f) => aanbod === "hosting" || !ALLEEN_HOSTING.includes(f));

  async function kies(lijst: FileList | null) {
    if (!lijst?.length) return;
    setBezig(true);
    const nieuw = [...fotos];
    const mis: string[] = [];
    let teVeel = false;
    for (const file of Array.from(lijst)) {
      if (nieuw.length >= MAX_FOTOS) { teVeel = true; break; }
      try {
        const f = await verklein(file);
        if (nieuw.reduce((s, x) => s + x.bytes, f.bytes) > MAX_FOTOS_TOTAAL) { teVeel = true; break; }
        nieuw.push(f);
      } catch {
        mis.push(file.name);
      }
    }
    onFotos(nieuw);
    setBezig(false);
    setMelding(
      [
        mis.length ? `Deze bestanden kan uw browser niet lezen: ${mis.join(", ")}. Sla ze op als JPG of mail ze naar info@allesis.nl.` : "",
        teVeel ? `U kunt hier maximaal ${MAX_FOTOS} foto's meesturen. De rest mag u mailen naar info@allesis.nl.` : "",
      ].filter(Boolean).join(" "),
    );
  }

  return (
    <>
      <h2 className="font-sora border-t border-gray-200 pt-8 text-xl font-black text-neutral-dark">Uw wensen</h2>
      <fieldset>
        <legend className={labelClass}>Wat moet erop?</legend>
        <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {functies.map((f) => (
            <label key={f} className="font-lato flex min-h-[44px] cursor-pointer items-center gap-3 rounded-lg border border-gray-200 px-3 text-sm text-gray-700 has-[:checked]:border-primary has-[:checked]:bg-[#EAF3DE]">
              <input type="checkbox" name="functies" value={f} className="h-4 w-4 accent-primary" />
              {f}
            </label>
          ))}
        </div>
      </fieldset>
      <div>
        <label htmlFor={`${id}stijl`} className={labelClass}>Welke sfeer past bij u?</label>
        <select id={`${id}stijl`} name="stijl" defaultValue="Kies maar voor mij" className={inputClass}>
          {STIJLEN.map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor={`${id}vb`} className={labelClass}>Websites die u mooi vindt, of uw huidige website</label>
        <input id={`${id}vb`} name="voorbeelden" maxLength={500} placeholder="Bijvoorbeeld natureofthings.nl" className={inputClass} />
      </div>

      <h2 className="font-sora border-t border-gray-200 pt-8 text-xl font-black text-neutral-dark">Uw eerste regels tekst</h2>
      <p className="font-lato text-sm leading-relaxed text-gray-600">
        Eén of twee zinnen per vak is genoeg, in uw eigen woorden. Wij werken ze met AI uit tot complete teksten en kijken die na. U leest alles voordat de site online gaat.
      </p>
      <div>
        <label htmlFor={`${id}w`} className={labelClass}>Hoe verwelkomt u een nieuwe klant?</label>
        <textarea id={`${id}w`} name="tekstWelkom" rows={2} maxLength={1500} placeholder="Welkom bij … Bij ons kunt u terecht voor …" className={inputClass} />
      </div>
      <div>
        <label htmlFor={`${id}d`} className={labelClass}>Wat biedt u aan? Met prijzen, als u die wilt tonen</label>
        <textarea id={`${id}d`} name="tekstDiensten" rows={3} maxLength={2000} placeholder="Wij doen … , … en …" className={inputClass} />
      </div>
      <div>
        <label htmlFor={`${id}o`} className={labelClass}>Wie bent u en waarom kiezen klanten voor u?</label>
        <textarea id={`${id}o`} name="tekstOver" rows={3} maxLength={2000} placeholder="Ik ben … en begon met … omdat …" className={inputClass} />
      </div>
      <label className="font-lato flex cursor-pointer items-start gap-3 text-sm text-gray-600">
        <input type="checkbox" name="aiAanvullen" value="ja" defaultChecked className="mt-0.5 h-4 w-4 flex-shrink-0 accent-primary" />
        Laat AI mijn tekst aanvullen. Uw naam, contactgegevens, straat en foto&apos;s gaan niet naar de AI-dienst.
      </label>

      <h2 className="font-sora border-t border-gray-200 pt-8 text-xl font-black text-neutral-dark">Foto&apos;s en logo</h2>
      <div>
        <label htmlFor={`${id}f`} className="font-lato flex min-h-[110px] cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 px-4 text-center transition focus-within:ring-2 focus-within:ring-primary hover:border-primary">
          <span className="font-bold text-primary">{bezig ? "Foto's klaarmaken…" : "Kies foto's van uw telefoon of computer"}</span>
          <span className="mt-1 text-sm text-gray-500">Maximaal {MAX_FOTOS}. Geen foto&apos;s? Dan zoeken wij passende.</span>
          <input id={`${id}f`} type="file" accept="image/*" multiple disabled={bezig} className="sr-only" onChange={(e) => { void kies(e.target.files); e.target.value = ""; }} />
        </label>
        {melding && <p role="status" className="font-lato mt-3 rounded-lg bg-amber-50 px-4 py-3 text-sm text-amber-800">{melding}</p>}
        {fotos.length > 0 && (
          <ul className="mt-4 grid grid-cols-4 gap-3">
            {fotos.map((f, i) => (
              <li key={`${f.naam}-${i}`} className="relative aspect-square overflow-hidden rounded-lg border border-gray-200 bg-gray-100">
                {/* eslint-disable-next-line @next/next/no-img-element -- lokale voorvertoning */}
                <img src={f.voorbeeld} alt={f.naam} className="h-full w-full object-cover" />
                <button type="button" onClick={() => onFotos(fotos.filter((_, j) => j !== i))} aria-label={`Verwijder ${f.naam}`} className="absolute right-1 top-1 flex h-8 w-8 items-center justify-center rounded-full bg-white text-lg font-bold text-neutral-dark shadow">
                  ×
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
