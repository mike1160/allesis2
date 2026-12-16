"use client";
import { useSchrijf } from "@/components/delen/schrijf";
import TekstVeld from "@/components/delen/TekstVeld";
import TitelVeld from "@/components/delen/TitelVeld";
import { SOORT_INFO } from "@/lib/delen/soorten";

export default function VraagVeld() {
  const s = useSchrijf();
  return (
    <>
      <TitelVeld label="Jouw vraag" hulp="In één zin, met een vraagteken aan het eind." voorbeeld="Hoe deden jullie dat?" waarde={s.titel} onWaarde={s.setTitel} />
      <TekstVeld label="Uitleg, als dat helpt" hulp="Mag leeg blijven. Laat namen en plaatsen weg." waarde={s.tekst} onWaarde={s.setTekst} max={SOORT_INFO.vraag.max} rijen={4} />
    </>
  );
}
