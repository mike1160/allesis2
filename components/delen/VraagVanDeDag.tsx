import Link from "next/link";
import { delenAan } from "@/lib/delen/aan";
import { DAGVRAGEN, vraagVanDeDag } from "@/lib/delen/themas";

/** Blok op de homepage. Staat er alleen als Allesis Delen aan is. */
export default function VraagVanDeDag() {
  if (!delenAan()) return null;
  const dag = vraagVanDeDag();
  return (
    <section aria-labelledby="dagvraag" className="bg-[#EFF5FF] px-6 py-16 md:px-10 md:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-[1.6fr_1fr]">
        <div>
          <p className="font-lato text-lg font-bold text-slate-700">Vraag van de dag op Allesis Delen</p>
          <h2 id="dagvraag" className="font-sora mt-2 text-[clamp(1.7rem,3.4vw,2.6rem)] font-bold leading-tight tracking-tight text-[#0b1220]">{dag.vraag}</h2>
          <p className="font-lato mt-3 text-lg leading-relaxed text-slate-700">Schrijf het in een paar zinnen op voor iemand die het nog moet leren. Geen naam of account nodig.</p>
        </div>
        <div className="flex flex-col gap-3 lg:items-end">
          <Link href={`/delen/tip?vraag=${DAGVRAGEN.indexOf(dag)}`} className="font-lato inline-flex min-h-[56px] items-center justify-center rounded-xl bg-actie px-8 text-lg font-bold text-[#0b1220] hover:bg-actie-donker">Dit is mijn antwoord</Link>
          <Link href="/delen" className="font-lato inline-flex min-h-[44px] items-center justify-center font-bold text-primary underline underline-offset-4">Lees wat anderen deelden</Link>
        </div>
      </div>
    </section>
  );
}
