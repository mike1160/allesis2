/** Taalkeuze op de particuliere themapagina's. */
const TALEN = [["nl", "Nederlands"], ["th", "ไทย"], ["en", "English"], ["zh", "中文"]] as const;

export default function TaalKeuzeThema({ huidig, slug }: { huidig: string; slug?: string }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Taal / Language">
      {TALEN.map(([code, naam]) => (
        <li key={code}>
          {/* Gewone link: een verse pagina, ook voor het menu in de juiste taal. */}
          <a href={`${code === "nl" ? "" : `/${code}`}/particulier${slug ? `/${slug}` : ""}`} lang={code} aria-current={code === huidig ? "true" : undefined} className={`font-lato inline-flex min-h-[40px] items-center rounded-full border px-4 text-sm font-bold no-underline ${code === huidig ? "border-white bg-white text-[#0a2a8c]" : "border-white/60 text-white"}`}>{naam}</a>
        </li>
      ))}
    </ul>
  );
}
