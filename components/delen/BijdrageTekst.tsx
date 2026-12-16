import { TEKST_KOPPEN, type Soort } from "@/lib/delen/soorten";

/** Toont de tekst als gewone alinea's. Links of opmaak van de schrijver worden nooit uitgevoerd. */
export default function BijdrageTekst({ soort, tekst }: { soort: Soort; tekst: string }) {
  const koppen: string[] = soort === "wijsheid" || soort === "verhaal" ? TEKST_KOPPEN : [];
  return (
    <div className="font-lato space-y-5 text-lg leading-relaxed text-[#0b1220] md:text-xl md:leading-relaxed">
      {tekst.split(/\n{2,}/).map((blok, i) => {
        const [eerste, ...rest] = blok.split("\n");
        if (koppen.includes(eerste)) {
          return <section key={i}><h2 className="font-sora text-xl font-bold">{eerste}</h2><p className="mt-1.5 whitespace-pre-line break-words">{rest.join("\n")}</p></section>;
        }
        return <p key={i} className="whitespace-pre-line break-words">{blok}</p>;
      })}
    </div>
  );
}
