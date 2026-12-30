import { fotoPaginaUrl, fotograafUrl, fotoUrl, type Foto } from "@/lib/fotos";

/**
 * Foto als achtergrond van een donkere sectie, met een donkere laag erover zodat tekst goed leesbaar blijft,
 * en een kleine bronvermelding rechtsonder. De ouder moet `relative overflow-hidden` hebben;
 * zet de inhoud zelf in een element met `relative`.
 */
export default function FotoAchtergrond({
  foto,
  sterkte = "sterk",
  positie = "center",
  breedte = 1600,
  prioriteit = false,
}: {
  foto: Foto;
  sterkte?: "sterk" | "midden";
  positie?: string;
  breedte?: number;
  prioriteit?: boolean;
}) {
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element -- Unsplash vraagt om direct te linken naar hun CDN */}
      <img
        src={fotoUrl(foto, breedte)}
        srcSet={foto.src ? undefined : `${fotoUrl(foto, 800)} 800w, ${fotoUrl(foto, 1600)} 1600w, ${fotoUrl(foto, 2400)} 2400w`}
        sizes="100vw"
        alt=""
        aria-hidden
        loading={prioriteit ? "eager" : "lazy"}
        fetchPriority={prioriteit ? "high" : "auto"}
        decoding="async"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        style={{ objectPosition: positie }}
      />
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-0 ${
          sterkte === "sterk"
            ? "bg-gradient-to-r from-[#0b1220] via-[#0b1220]/90 to-[#0b1220]/70"
            : "bg-gradient-to-r from-[#0b1220]/95 via-[#0b1220]/80 to-[#0b1220]/50"
        }`}
      />
      {!foto.src && <p className="font-lato absolute bottom-2 right-3 z-[1] text-[11px] text-white/55">
        Foto:{" "}
        <a href={fotograafUrl(foto)} target="_blank" rel="noopener noreferrer" className="underline-offset-2 hover:text-white hover:underline">
          {foto.fotograaf}
        </a>{" "}
        /{" "}
        <a href={fotoPaginaUrl(foto)} target="_blank" rel="noopener noreferrer" className="underline-offset-2 hover:text-white hover:underline">
          Unsplash
        </a>
      </p>}
    </>
  );
}
