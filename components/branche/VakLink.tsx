import Link from "next/link";

/** Verwijst van de algemene branchepagina naar de uitgebreide landingspagina per vak. */
export default function VakLink({ vak, tekst }: { vak: string; tekst: string }) {
  return (
    <section className="bg-slate-50 px-6 py-14 text-center md:px-10">
      <p className="font-lato text-lg text-slate-700">
        Uitgebreide uitleg, prijzen en voorbeelden:{" "}
        <Link href={`/website-laten-maken/${vak}`} className="font-bold text-primary underline">
          website laten maken voor {tekst}
        </Link>
      </p>
    </section>
  );
}
