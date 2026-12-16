import DeelFlow from "@/components/delen/DeelFlow";
import Inspreken from "@/components/delen/Inspreken";
import MicrofoonBeleid from "@/components/delen/MicrofoonBeleid";
import { PAGINA } from "@/components/delen/stijl";
import { delenMeta } from "@/lib/delen/meta";

export const metadata = delenMeta({ pad: "/delen/inspreken", titel: "Spreek je ervaring in", omschrijving: "Praat en je browser typt mee. Je past de tekst zelf aan voordat je iets instuurt. Wij ontvangen geen geluid." });

export default function InsprekenPagina() {
  return <div className={PAGINA}><MicrofoonBeleid /><DeelFlow soort="ingesproken" kop="Waar wil je over vertellen?" intro="Kies een onderwerp. Daarna kun je praten in plaats van typen." schrijfKop="Vertel het hardop"><Inspreken /></DeelFlow></div>;
}
