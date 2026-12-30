import type { Metadata } from "next";
import TariefCheck from "@/components/interactief/TariefCheck";

export const metadata: Metadata = {
  title: "ZZP-tariefcheck 2027: welk uurtarief hebt u nodig?",
  description: "Schuif met uw gewenste inkomen, kosten en uren en zie welk uurtarief u als zzp'er in 2027 minimaal nodig hebt.",
  alternates: { canonical: "/zzp-tariefcheck" },
};

export default function Page() {
  return (
    <div className="bg-slate-50 pt-(--kop)">
      <header className="px-6 pt-14 text-center">
        <h1 className="font-sora text-4xl font-bold tracking-tight md:text-5xl">ZZP-tariefcheck 2027</h1>
        <p className="font-lato mx-auto mt-4 max-w-xl text-lg text-slate-600">Welk uurtarief hebt u minimaal nodig? Schuif en zie het meteen.</p>
      </header>
      <TariefCheck />
      <p className="font-lato mx-auto max-w-3xl px-6 pb-14 text-sm text-slate-500">
        In 2027 daalt de zelfstandigenaftrek van € 1.200 naar € 900 (<a className="underline" href="https://www.rijksoverheid.nl/themas/overheid-en-democratie/veranderingen-per-1-januari/veranderingen-vanaf-1-januari" rel="noopener" target="_blank">Rijksoverheid</a>).
        Deze check is een richtbedrag en rekent uw belasting niet precies uit. Het is geen belastingadvies.
      </p>
    </div>
  );
}
