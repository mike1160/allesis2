import Link from "next/link";
import { themaVan } from "@/lib/delen/themas";
import type { Voorbeeld } from "@/lib/delen/voorbeelden";
import { LINK } from "@/components/delen/stijl";

/** Tekst van Allesis zelf. Andere kleur en eigen label, zodat niemand hem aanziet voor de ervaring van een bezoeker. */
export default function VoorbeeldKaart({ v, thema, label = "Tip van Allesis" }: { v: Voorbeeld; thema?: string; label?: string }) {
  const t = thema ? themaVan(thema) : undefined;
  return (
    <article className="flex h-full flex-col rounded-2xl bg-[#F4F8EC] p-5 md:p-6">
      <p className="font-lato text-sm font-bold text-primary-dark">{label}</p>
      <h3 className="font-sora mt-2 text-xl font-bold leading-snug text-[#0b1220]">{v.titel}</h3>
      <p className="font-lato mt-2 leading-relaxed text-slate-700">{v.tekst}</p>
      {(t || v.bron) && (
        <div className="font-lato mt-auto flex flex-wrap gap-x-6 pt-3">
          {t && <Link href={`/delen/thema/${t.slug}`} className={`inline-flex min-h-[44px] items-center ${LINK}`}>Meer over {t.over}</Link>}
          {v.bron && <a href={v.bron.url} target="_blank" rel="noopener" className="inline-flex min-h-[44px] items-center text-sm text-slate-700 underline underline-offset-4 hover:text-[#0b1220]">Bron: {v.bron.naam}</a>}
        </div>
      )}
    </article>
  );
}
