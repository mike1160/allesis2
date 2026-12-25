import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { TONEEL, REGEL_TEKST, type VertaaldeTaal } from "@/lib/toneel-teksten";
import { WHATSAPP_URL } from "@/lib/translations";

export default function AanbiedingVertaald({ taal }: { taal: VertaaldeTaal }) {
  const t = REGEL_TEKST[taal];
  return (
    <section className="bg-actie px-6 py-16 text-[#0b1220] md:px-10 md:py-20">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <div>
          <h2 className={`font-sora text-[clamp(1.9rem,4.2vw,3.1rem)] font-extrabold tracking-tight text-balance ${taal === "th" ? "leading-[1.35]" : "leading-[1.08]"}`}>{t.bodTitel}</h2>
          <p className="font-lato mt-4 max-w-xl text-lg leading-relaxed">{t.bodTekst}</p>
        </div>
        <div className="flex flex-col gap-3">
          <a href={`${WHATSAPP_URL}?text=${encodeURIComponent(t.waTekst)}`} target="_blank" rel="noopener noreferrer" className="font-lato inline-flex min-h-[58px] items-center justify-center gap-2 rounded-xl bg-diep px-7 text-lg font-bold text-white transition hover:bg-primary">
            <MessageCircle className="h-5 w-5" aria-hidden /> {t.vraag}
          </a>
          <Link href="/hosting?pakket=express#hosting-bestellen" hrefLang="nl" className="font-lato inline-flex min-h-[54px] items-center justify-center gap-2 rounded-xl border-2 border-[#0b1220] px-7 text-lg font-bold transition hover:bg-[#0b1220]/10">
            {t.bodKnop} <ArrowRight className="h-5 w-5" aria-hidden />
          </Link>
          <Link href="/voorwaarden#express" hrefLang="nl" className="font-lato text-sm font-bold underline underline-offset-4">{TONEEL[taal].voorwaarden}</Link>
        </div>
      </div>
    </section>
  );
}
