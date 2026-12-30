/** Rustig fonkelende gouden sterretjes. Alleen decoratie; staat stil als de bezoeker beweging uitzet. */
const PLEKKEN = [[4, 8, 14, 0], [93, 5, 18, 1.4], [78, 22, 10, 2.6], [15, 33, 9, 3.4], [97, 47, 12, 0.8], [2, 61, 16, 2], [88, 72, 9, 4], [9, 88, 11, 1], [52, 2, 10, 3], [70, 95, 14, 2.3]];

export default function Sterren() {
  return (
    <span aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {PLEKKEN.map(([x, y, maat, wacht]) => (
        <svg key={`${x}-${y}`} viewBox="0 0 24 24" className="ster absolute" style={{ left: `${x}%`, top: `${y}%`, width: maat, height: maat, animationDelay: `${wacht}s` }}>
          <path d="M12 0C13 8 16 11 24 12C16 13 13 16 12 24C11 16 8 13 0 12C8 11 11 8 12 0Z" fill="#d4a536" />
        </svg>
      ))}
    </span>
  );
}
