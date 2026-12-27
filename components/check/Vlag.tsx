/** Kleine ronde vlaggetjes voor de taalkeuze onder het filmpje (eigen SVG, want vlag-emoji werken niet op Windows). */
const ster = (cx: number, cy: number, r: number, draai = 0) =>
  Array.from({ length: 10 }, (_, i) => {
    const a = ((i * 36 - 90 + draai) * Math.PI) / 180, s = i % 2 ? r * 0.4 : r;
    return `${(cx + s * Math.cos(a)).toFixed(2)},${(cy + s * Math.sin(a)).toFixed(2)}`;
  }).join(" ");

const banen = (kleuren: string[], hoogtes: number[]) =>
  kleuren.map((kleur, i) => <rect key={i} y={hoogtes.slice(0, i).reduce((t, h) => t + h, 0)} width="36" height={hoogtes[i]} fill={kleur} />);

const VLAGGEN = {
  nl: banen(["#ae1c28", "#fff", "#21468b"], [12, 12, 12]),
  en: (
    <>
      <rect width="36" height="36" fill="#012169" />
      <path d="M0 0l36 36M36 0L0 36" stroke="#fff" strokeWidth="7" />
      <path d="M0 0l36 36M36 0L0 36" stroke="#c8102e" strokeWidth="3" />
      <path d="M18 0v36M0 18h36" stroke="#fff" strokeWidth="11" />
      <path d="M18 0v36M0 18h36" stroke="#c8102e" strokeWidth="6" />
    </>
  ),
  de: banen(["#000", "#dd0000", "#ffce00"], [12, 12, 12]),
  th: banen(["#a51931", "#f4f5f8", "#2d2a4a", "#f4f5f8", "#a51931"], [6, 6, 12, 6, 6]),
  es: banen(["#aa151b", "#f1bf00", "#aa151b"], [9, 18, 9]),
  zh: (
    <>
      <rect width="36" height="36" fill="#de2910" />
      <polygon points={ster(12, 14, 7)} fill="#ffde00" />
      {([[22, 7, 20], [26, 12, 45], [26, 19, 0], [22, 24, 20]] as const).map(([x, y, d]) => (
        <polygon key={`${x}-${y}`} points={ster(x, y, 2.4, d)} fill="#ffde00" />
      ))}
    </>
  ),
};

export default function Vlag({ code }: { code: keyof typeof VLAGGEN }) {
  return (
    <svg viewBox="0 0 36 36" aria-hidden="true" className="h-full w-full">
      {VLAGGEN[code]}
    </svg>
  );
}
