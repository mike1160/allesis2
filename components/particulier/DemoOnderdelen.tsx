"use client";

import { useState } from "react";
import { CalendarPlus, Check } from "lucide-react";

/** Formulier dat in de voorbeeldsite laat zien hoe aanmelden/aanvragen werkt, zonder iets te versturen. */
export function DemoFormulier({
  velden,
  knop,
  bedankt,
  accent = "#0b1220",
}: {
  velden: { naam: string; label: string; type?: string; opties?: string[] }[];
  knop: string;
  bedankt: string;
  accent?: string;
}) {
  const [verzonden, setVerzonden] = useState(false);
  if (verzonden) {
    return (
      <div role="status" className="font-lato rounded-xl border border-slate-200 bg-white p-5 text-slate-700">
        <Check className="mb-2 h-5 w-5" style={{ color: accent }} aria-hidden />
        {bedankt}
        <p className="mt-2 text-xs text-slate-500">(Voorbeeld: er is niets verstuurd.)</p>
      </div>
    );
  }
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setVerzonden(true);
      }}
      className="grid gap-3"
    >
      {velden.map((v) => (
        <label key={v.naam} className="font-lato grid gap-1 text-sm font-bold text-slate-700">
          {v.label}
          {v.opties ? (
            <select name={v.naam} className="rounded-lg border border-slate-300 bg-white px-3 py-2.5 font-normal">
              {v.opties.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          ) : (
            <input name={v.naam} type={v.type ?? "text"} required className="rounded-lg border border-slate-300 bg-white px-3 py-2.5 font-normal" />
          )}
        </label>
      ))}
      <button type="submit" className="font-lato mt-1 rounded-lg px-5 py-3 font-bold text-white" style={{ background: accent }}>
        {knop}
      </button>
    </form>
  );
}

/** Zet een terugkerende jaarlijkse dag in de eigen agenda (.ics-bestand, werkt in Apple, Google en Outlook). */
export function AgendaKnop({ titel, datum, omschrijving, className = "" }: { titel: string; datum: string; omschrijving?: string; className?: string }) {
  function download() {
    const d = datum.replaceAll("-", "");
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Allesis//Herinneringskalender//NL",
      "BEGIN:VEVENT",
      `UID:${d}-${titel.replace(/\W+/g, "")}@allesis.nl`,
      `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").slice(0, 15)}Z`,
      `DTSTART;VALUE=DATE:${d}`,
      "RRULE:FREQ=YEARLY",
      `SUMMARY:${titel}`,
      omschrijving ? `DESCRIPTION:${omschrijving}` : "",
      "BEGIN:VALARM",
      "TRIGGER:-PT12H",
      "ACTION:DISPLAY",
      `DESCRIPTION:${titel}`,
      "END:VALARM",
      "END:VEVENT",
      "END:VCALENDAR",
    ]
      .filter(Boolean)
      .join("\r\n");
    const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `${titel.replace(/\W+/g, "-").toLowerCase()}.ics`;
    a.click();
    URL.revokeObjectURL(url);
  }
  return (
    <button type="button" onClick={download} className={`font-lato inline-flex items-center gap-1.5 text-sm font-bold underline-offset-4 hover:underline ${className}`}>
      <CalendarPlus className="h-4 w-4" aria-hidden /> In mijn agenda
    </button>
  );
}

/** Tijdlijn met tabbladen (week/maand/jaar) voor de geboortesite. */
export function Tijdlijn({
  groepen,
}: {
  groepen: { id: string; label: string; items: { wanneer: string; titel?: string; tekst?: string }[] }[];
}) {
  const [actief, setActief] = useState(groepen[0].id);
  const groep = groepen.find((g) => g.id === actief)!;
  return (
    <div>
      <div role="tablist" className="flex flex-wrap gap-2">
        {groepen.map((g) => (
          <button
            key={g.id}
            role="tab"
            aria-selected={g.id === actief}
            onClick={() => setActief(g.id)}
            className={`font-lato rounded-full px-4 py-2 text-sm font-bold transition ${g.id === actief ? "bg-[#3d5a80] text-white" : "bg-white text-[#3d5a80] ring-1 ring-[#3d5a80]/20"}`}
          >
            {g.label}
          </button>
        ))}
      </div>
      <ol role="tabpanel" className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {groep.items.map((it) => (
          <li key={it.wanneer} className={`rounded-2xl p-5 ${it.titel ? "bg-white shadow-sm" : "border border-dashed border-[#3d5a80]/25 bg-white/40"}`}>
            <p className="font-lato text-xs font-bold uppercase tracking-wider text-[#e07a5f]">{it.wanneer}</p>
            {it.titel ? (
              <>
                <p className="font-sora mt-1 font-bold text-[#293241]">{it.titel}</p>
                {it.tekst && <p className="font-lato mt-1 text-sm leading-relaxed text-slate-600">{it.tekst}</p>}
              </>
            ) : (
              <p className="font-lato mt-1 text-sm italic text-slate-400">Nog te schrijven…</p>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
