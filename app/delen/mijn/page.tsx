import Link from "next/link";
import MijnBijdragen from "@/components/delen/MijnBijdragen";
import { KOP1, LINK, PAGINA } from "@/components/delen/stijl";
import { delenMeta } from "@/lib/delen/meta";

export const metadata = delenMeta({ pad: "/delen/mijn", titel: "Mijn bijdragen bekijken of intrekken", omschrijving: "Bekijk met je intrekcode wat je deelde op Allesis Delen, pas je toestemming aan of trek je tekst in.", index: false });

export default function MijnPagina() {
  return (
    <div className={PAGINA}>
      <div className="mx-auto max-w-2xl">
        <h1 className={KOP1}>Jouw bijdragen</h1>
        <p className="font-lato mt-4 text-lg leading-relaxed text-slate-600">Met je intrekcode zie je wat je deelde en hoeveel mensen er iets aan hadden. Hier trek je het ook weer in.</p>
        <div className="mt-8"><MijnBijdragen /></div>
        <div className="font-lato mt-10 space-y-3 border-t border-slate-200 pt-6 leading-relaxed text-slate-600">
          <h2 className="font-sora text-lg font-bold text-[#0b1220]">Code kwijt?</h2>
          <p>We bewaren je code zelf niet, dus we kunnen hem niet opnieuw geven. Wil je toch iets weg hebben, mail dan de link van de pagina naar <a className={LINK} href="mailto:info@allesis.nl">info@allesis.nl</a>, of gebruik &quot;Meld deze tekst&quot; onder de bijdrage.</p>
          <h2 className="font-sora pt-3 text-lg font-bold text-[#0b1220]">Wat intrekken wel en niet doet</h2>
          <p>We halen je tekst direct van de site en wissen hem uit onze database. Back-ups van de database verlopen vanzelf. Is je tekst met jouw toestemming al geleverd in een dataset, dan kunnen we hem daar niet meer uithalen. <Link href="/delen/wat-gebeurt-er-met-mijn-tekst#intrekken" className={LINK}>Lees hoe dat zit</Link></p>
        </div>
      </div>
    </div>
  );
}
