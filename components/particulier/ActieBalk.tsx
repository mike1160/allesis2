import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PARTICULIER_PAKKET } from "@/lib/hosting-pakketten";
import { UI, type ThemaTaal } from "@/lib/particulier-talen";

/** Opvallende blauwe balk voor de particuliere actie. */
export default function ActieBalk({ taal }: { taal?: ThemaTaal }) {
  const u = taal ? UI[taal] : null;
  return (
    <Link lang={u?.lang} href={`${taal ? `/${taal}` : ""}/particulier#themas`} className="group mx-auto flex max-w-6xl items-center gap-3 rounded-2xl bg-gradient-to-r from-[#0a2a8c] via-[#0b4fd0] to-[#2f86ff] p-3 text-white shadow-xl shadow-blue-900/25 transition hover:brightness-110 sm:flex-wrap sm:gap-5 sm:rounded-3xl sm:p-5">
      {/* op de telefoon een lage balk: foto en grote knop pas vanaf sm */}
      {/* eslint-disable-next-line @next/next/no-img-element -- eigen, al verkleinde webp */}
      <img src="/cake/twee-cakes.webp" alt="" className="hidden h-28 w-36 rounded-2xl border-2 border-white/80 object-cover transition group-hover:scale-105 sm:block" />
      <span className="min-w-0 flex-1 sm:min-w-[13rem]">
        <span className="font-lato inline-block rounded-full bg-white px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#0b4fd0] sm:px-3 sm:py-1 sm:text-xs sm:tracking-[0.14em]">{u ? u.actie : "Actie voor particulieren"}</span>
        <span className="font-sora mt-1 block text-lg font-bold leading-tight sm:mt-2 sm:text-3xl md:text-4xl">{u ? `${u.kop} · €${PARTICULIER_PAKKET.prijsTekst}` : `Uw eigen website voor €${PARTICULIER_PAKKET.prijsTekst}`}</span>
        <span className="font-lato mt-0.5 block text-xs leading-snug text-blue-100 sm:mt-1 sm:text-base">{u ? u.per : "per maand incl. btw · website én hosting · €71,88 in één keer voor 12 maanden"}</span>
      </span>
      <span className="font-lato inline-flex h-10 w-10 shrink-0 items-center justify-center gap-2 rounded-full bg-white font-bold text-[#0a2a8c] sm:h-auto sm:min-h-[48px] sm:w-auto sm:px-6"><span className="sr-only sm:not-sr-only">{u ? u.kies : "Kies uw thema"}</span> <ArrowRight className="h-4 w-4" aria-hidden /></span>
    </Link>
  );
}
