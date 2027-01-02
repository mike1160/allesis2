/** De vuilniszak waar alles mee gemeten wordt. */
export default function Zak({ kleur = "#16141B", rek = 0, className, style }: { kleur?: string; rek?: number; className?: string; style?: React.CSSProperties }) {
  const u = 34 + rek * 14;
  return (
    <svg viewBox="0 0 100 108" className={className} style={style} aria-hidden="true">
      <path d={`M43 27 C${50 - u} 32 ${44 - u} 66 ${52 - u} 88 Q${58 - u} 106 50 105 Q${42 + u} 106 ${48 + u} 88 C${56 + u} 66 ${50 + u} 32 57 27 Z`} fill={kleur} />
      <path d="M45 28 L28 6 L44 14 L50 3 L56 14 L72 6 L55 28 Z" fill={kleur} />
      <path d="M41 28 Q50 33 59 28" stroke={kleur === "#FFD21E" ? "#FF6B1A" : "#FFD21E"} strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d={`M${60 - u} 62 Q${60 - u} 46 ${68 - u} 42`} stroke="#fff" strokeOpacity=".45" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    </svg>
  );
}
