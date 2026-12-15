/**
 * Wat er in de server-HTML staat tot het formulier is geladen. Deze formulieren lezen de URL uit en komen daardoor pas
 * met JavaScript in beeld; zo lezen crawlers en AI-assistenten toch waar de pagina over gaat.
 */
export default function FormulierTekst({ titel, tekst, punten = [] }: { titel: string; tekst: string; punten?: string[] }) {
  return (
    <div className="min-h-[60vh] bg-gray-50 px-6 pb-24 pt-32">
      <div className="mx-auto max-w-2xl">
        <h1 className="font-sora text-4xl font-black leading-tight text-neutral-dark">{titel}</h1>
        <p className="font-lato mt-4 leading-relaxed text-gray-600">{tekst}</p>
        {punten.length > 0 && (
          <ul className="font-lato mt-4 list-disc space-y-1 pl-6 text-gray-600">
            {punten.map((p) => <li key={p}>{p}</li>)}
          </ul>
        )}
        <noscript>
          <p className="font-lato mt-6 text-gray-600">Dit formulier werkt met JavaScript. Liever mailen? Dat kan naar info@allesis.nl.</p>
        </noscript>
      </div>
    </div>
  );
}
