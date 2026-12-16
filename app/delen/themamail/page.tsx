import { ThemamailFormulier, ThemamailLink } from "@/components/delen/Themamail";
import { KOP1, PAGINA } from "@/components/delen/stijl";
import { delenMeta } from "@/lib/delen/meta";
import { themaVanDeMaand } from "@/lib/delen/themas";

export const metadata = delenMeta({ pad: "/delen/themamail", titel: "Elke maand een nieuw thema in je mail", omschrijving: "Eén mail per maand met het nieuwe thema van Allesis Delen. Afmelden kan met één tik.", index: false });

type Props = { searchParams: Promise<{ doel?: string; id?: string; s?: string }> };

export default async function ThemamailPagina({ searchParams }: Props) {
  const { doel, id, s } = await searchParams;
  const viaLink = (doel === "bevestigen" || doel === "afmelden") && typeof id === "string" && typeof s === "string" ? { doel, id, s } as const : null;
  return (
    <div className={PAGINA}>
      <div className="mx-auto max-w-2xl">
        <h1 className={KOP1}>{viaLink?.doel === "afmelden" ? "Geen themamail meer?" : viaLink ? "Klopt je aanmelding?" : "Elke maand een nieuw thema"}</h1>
        <p className="font-lato mb-8 mt-4 text-lg leading-relaxed text-slate-700">
          {viaLink?.doel === "afmelden" ? "Eén tik en je adres is gewist." : viaLink ? "Nog één tik, dan sta je op de lijst." : `Eén mail per maand, met een vraag waar je over na kunt denken. Deze maand: ${themaVanDeMaand().vraag.toLowerCase()}`}
        </p>
        {viaLink ? <ThemamailLink {...viaLink} /> : <ThemamailFormulier />}
      </div>
    </div>
  );
}
