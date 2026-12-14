import { fotoPaginaUrl, fotograafUrl, fotoUrl, type Foto } from "@/lib/fotos";

/** Losse Unsplash-foto met bronvermelding eronder. */
export default function FotoMetBron({ foto, breedte = 1200, className = "", imgClassName = "" }: { foto: Foto; breedte?: number; className?: string; imgClassName?: string }) {
  return (
    <figure className={className}>
      {/* eslint-disable-next-line @next/next/no-img-element -- Unsplash vraagt om direct te linken naar hun CDN */}
      <img src={fotoUrl(foto, breedte)} alt={foto.alt} loading="lazy" decoding="async" className={`w-full object-cover ${imgClassName}`} />
      <figcaption className="font-lato mt-1.5 text-[11px] text-slate-500">
        Foto:{" "}
        <a href={fotograafUrl(foto)} target="_blank" rel="noopener noreferrer" className="hover:underline">{foto.fotograaf}</a> /{" "}
        <a href={fotoPaginaUrl(foto)} target="_blank" rel="noopener noreferrer" className="hover:underline">Unsplash</a>
      </figcaption>
    </figure>
  );
}
