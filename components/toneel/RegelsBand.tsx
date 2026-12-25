import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { vindRegels } from "@/lib/regels-2027";

/** Verwijzing naar de regels voor 2027, alleen op branches waarvoor die pagina bestaat. */
export default function RegelsBand({ slug }: { slug: string }) {
  const b = vindRegels(slug);
  if (!b) return null;
  return (
    <aside className="bg-diep px-6 py-10 text-white md:px-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <p className="font-sora max-w-2xl text-2xl font-bold leading-snug">Wat verandert er in 2027 voor {b.meervoud}?</p>
        <Link href={`/regels-2027/${b.slug}`} className="font-lato inline-flex min-h-[54px] shrink-0 items-center justify-center gap-2 rounded-xl bg-actie px-6 font-bold text-[#0b1220] transition hover:bg-actie-donker">
          Bekijk data en checklist <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>
    </aside>
  );
}
