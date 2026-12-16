/** Het gezamenlijke doel met het echte aantal. Is het gehaald, dan schuift het doel op. */
export default function Doel({ aantal, doel, over }: { aantal: number; doel: number; over: string }) {
  let streep = doel;
  while (aantal >= streep) streep *= streep < 1000 ? 5 : 2;
  const n = (x: number) => x.toLocaleString("nl-NL");
  return (
    <div className="mt-8">
      <p className="font-lato text-lg text-[#0b1220]">Samen hebben we <strong>{n(aantal)}</strong> {aantal === 1 ? "bijdrage" : "bijdragen"} over {over} verzameld. Op naar de {n(streep)}.</p>
      <div className="mt-2 h-2.5 max-w-md overflow-hidden rounded-full bg-slate-200" aria-hidden><div className="h-full rounded-full bg-primary" style={{ width: `${Math.max(2, (aantal / streep) * 100)}%` }} /></div>
    </div>
  );
}
