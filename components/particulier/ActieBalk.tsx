import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PARTICULIER_PAKKET } from "@/lib/hosting-pakketten";
import { UI, type ThemaTaal } from "@/lib/particulier-talen";

/** Opvallende blauwe balk voor de particuliere actie. */
export default function ActieBalk({ taal }: { taal?: ThemaTaal }) {
  const u = taal ? UI[taal] : null;
  return (
    <Link lang={u?.lang} href={`${taal ? `/${taal}` : ""}/particulier#themas`} className="group mx-auto flex max-w-6xl flex-wrap items-center gap-5 rounded-3xl bg-gradient-to-r from-[#0a2a8c] via-[#0b4fd0] to-[#2f86ff] p-5 text-white shadow-xl shadow-blue-900/25 transition hover:brightness-110">
      {/* eslint-disable-next-line @next/next/no-img-element -- eigen, al verkleinde webp */}
      <img src="/cake/twee-cakes.webp" alt="" className="h-28 w-36 rounded-2xl border-2 border-white/80 object-cover transition group-hover:scale-105" />
      <span className="min-w-[13rem] flex-1">
        <span className="font-lato inline-block rounded-full bg-white px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-[#0b4fd0]">{u ? u.actie : "Actie voor particulieren"}</span>
        <span className="font-sora mt-2 block text-3xl font-bold leading-tight md:text-4xl">{u ? `${u.kop} · €${PARTICULIER_PAKKET.prijsTekst}` : `Uw eigen website voor €${PARTICULIER_PAKKET.prijsTekst}`}</span>
        <span className="font-lato mt-1 block text-blue-100">{u ? u.per : "per maand incl. btw · website én hosting · €71,88 in één keer voor 12 maanden"}</span>
      </span>
      <span className="font-lato inline-flex min-h-[48px] items-center gap-2 rounded-full bg-white px-6 font-bold text-[#0a2a8c]">{u ? u.kies : "Kies uw thema"} <ArrowRight className="h-4 w-4" aria-hidden /></span>
    </Link>
  );
}
