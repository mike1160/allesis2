import type { Metadata } from "next";
import WebsiteBouwer from "@/components/interactief/WebsiteBouwer";

export const metadata: Metadata = {
  title: "Bouw uw website in 1 minuut",
  description: "Kies uw vak, kleur en stijl en zie meteen een schets van uw eigen website. Wij bouwen hem daarna gratis bij hosting.",
  alternates: { canonical: "/website-bouwer" },
};

export default function Page() {
  return (
    <div className="bg-slate-50 pt-(--kop)">
      <header className="px-6 pt-14 text-center">
        <h1 className="font-sora text-4xl font-bold tracking-tight md:text-5xl">Bouw uw website in 1 minuut</h1>
        <p className="font-lato mx-auto mt-4 max-w-xl text-lg text-slate-600">Vijf keuzes, en u ziet meteen hoe uw site eruit kan zien.</p>
      </header>
      <WebsiteBouwer />
    </div>
  );
}
