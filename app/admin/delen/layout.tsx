import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { delenAan } from "@/lib/delen/aan";

export const metadata: Metadata = { title: "Beheer Allesis Delen", robots: { index: false, follow: false } };

/** De toegang zelf wordt in elke pagina gecontroleerd met eisBeheerder(): een layout draait niet opnieuw bij elke navigatie. */
export default function BeheerLayout({ children }: { children: React.ReactNode }) {
  if (!delenAan()) notFound();
  return (
    <div className="min-h-screen bg-slate-50 px-5 pb-20 pt-28 md:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h1 className="font-sora text-3xl font-bold text-[#0b1220]">Allesis Delen</h1>
          <p className="font-lato flex gap-6"><Link href="/admin" className="inline-flex min-h-[44px] items-center font-bold text-primary underline underline-offset-4">Klantbeheer</Link><Link href="/delen" className="inline-flex min-h-[44px] items-center font-bold text-primary underline underline-offset-4">Naar de site</Link></p>
        </div>
        {children}
      </div>
    </div>
  );
}
