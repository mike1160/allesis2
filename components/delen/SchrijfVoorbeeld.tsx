import type { Soort } from "@/lib/delen/soorten";
import { SCHRIJFVOORBEELD, VOORBEELDEN } from "@/lib/delen/voorbeelden";

/** Laat bij het schrijven zien hoe kort en gewoon het mag zijn. */
export default function SchrijfVoorbeeld({ soort, thema }: { soort: Soort; thema: string }) {
  const tekst = soort === "tip" ? VOORBEELDEN[thema]?.[0]?.tekst : SCHRIJFVOORBEELD[soort];
  if (!tekst) return null;
  return (
    <aside className="mt-8 rounded-2xl bg-[#F4F8EC] p-5 md:p-6" aria-label="Voorbeeld">
      <p className="font-sora font-bold text-[#0b1220]">Zo kan het eruitzien</p>
      <p className="font-lato mt-2 whitespace-pre-line leading-relaxed text-slate-700">{tekst}</p>
      <p className="font-lato mt-3 text-sm text-slate-600">{soort === "tip" ? "Dit is een tip van Allesis." : "Dit voorbeeld hebben we zelf bedacht."} Schrijf gerust op je eigen manier.</p>
    </aside>
  );
}
