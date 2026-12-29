/** Getekende bakscènes. De korst en het kruim zijn uitsneden uit de eigen cakefoto's. */

const KRUIM = "/cake/textuur-kruim.webp";
const KORST = "/cake/textuur-korst.webp";
const rond = (n: number) => Math.round(n * 10) / 10;
/** Vaste "willekeurige" punten, zodat server en browser hetzelfde tekenen. */
const strooi = (aantal: number, x: number, y: number, b: number, h: number) =>
  Array.from({ length: aantal }, (_, i) => [rond(x + ((i * 73) % 101) / 101 * b), rond(y + ((i * 47) % 89) / 89 * h)] as const);

function Texturen() {
  return (
    <defs>
      <pattern id="bk-kruim" patternUnits="userSpaceOnUse" width="220" height="220">
        <image href={KRUIM} width="220" height="220" preserveAspectRatio="xMidYMid slice" />
      </pattern>
      <pattern id="bk-korst" patternUnits="userSpaceOnUse" width="460" height="200" y="220">
        <image href={KORST} width="460" height="200" preserveAspectRatio="xMidYMid slice" />
      </pattern>
      <linearGradient id="bk-schaduw" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#fff2c4" stopOpacity=".35" /><stop offset=".35" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#2a1003" stopOpacity=".55" />
      </linearGradient>
      <linearGradient id="bk-bruin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f0a23c" /><stop offset=".5" stopColor="#d9822a" /><stop offset="1" stopColor="#8c4312" /></linearGradient>
      <linearGradient id="bk-hout" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e2ae6c" /><stop offset="1" stopColor="#a86a32" /></linearGradient>
      <linearGradient id="bk-staal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8f9aa6" /><stop offset=".35" stopColor="#f8fbff" /><stop offset=".6" stopColor="#c3ccd6" /><stop offset="1" stopColor="#7d8894" /></linearGradient>
      <linearGradient id="bk-heft" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7a3d1c" /><stop offset=".5" stopColor="#4d2410" /><stop offset="1" stopColor="#2b1208" /></linearGradient>
      <linearGradient id="bk-kom" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#123a73" /><stop offset=".3" stopColor="#3f7fd6" /><stop offset=".65" stopColor="#2460b4" /><stop offset="1" stopColor="#0d2a55" /></linearGradient>
      <radialGradient id="bk-dooier" cx=".35" cy=".35" r=".7"><stop offset="0" stopColor="#ffe27a" /><stop offset="1" stopColor="#f08c00" /></radialGradient>
      <radialGradient id="bk-gloed" cx=".5" cy="1" r="1"><stop offset="0" stopColor="#ffb547" /><stop offset=".45" stopColor="#b5480c" /><stop offset="1" stopColor="#1d0a03" /></radialGradient>
    </defs>
  );
}

function Ingredient({ n }: { n: string }) {
  if (n === "boter") return <g><path d="M222 196 l70 -14 26 16 -68 16z" fill="#fff0a8" /><path d="M222 196 l28 18 v30 l-28 -16z" fill="#e9bd3c" /><path d="M250 214 l68 -16 v30 l-68 16z" fill="#f7d561" /></g>;
  if (n === "suiker") return <g><path d="M330 232 q45 -62 95 0z" fill="#fdfcf7" />{strooi(40, 342, 208, 70, 22).map(([x, y], i) => <rect key={i} x={x} y={y} width="3" height="3" fill={i % 3 ? "#e6ded0" : "#fff"} />)}</g>;
  if (n === "eieren") return <g>{[[285, 232], [345, 244], [250, 250]].map(([x, y]) => <g key={x}><ellipse cx={x} cy={y} rx="36" ry="17" fill="#fdf6df" opacity=".92" /><circle cx={x + 4} cy={y - 3} r="13" fill="url(#bk-dooier)" /><circle cx={x} cy={y - 7} r="3" fill="#fff" opacity=".8" /></g>)}</g>;
  if (n === "banaan") return <g>{[[212, 232], [388, 228], [318, 252], [368, 250], [232, 214]].map(([x, y]) => <g key={x}><ellipse cx={x} cy={y} rx="20" ry="13" fill="#f6e3a1" stroke="#d9b24e" strokeWidth="3" /><path d={`M${x - 7} ${y}h14M${x} ${y - 5}v10`} stroke="#a67c2a" strokeWidth="2" /></g>)}</g>;
  if (n === "bloem") return <g><path d="M205 236 q55 -58 100 -12 q30 -24 62 12z" fill="#f6ecd8" />{strooi(30, 215, 178, 150, 40).map(([x, y], i) => <circle key={i} cx={x} cy={y} r="1.8" fill="#fffaf0" />)}</g>;
  return <g>{strooi(22, 205, 205, 190, 45).map(([x, y], i) => <path key={i} d={`M${x} ${y}q7 -13 14 0q-7 5 -14 0z`} fill={i % 2 ? "#4a230f" : "#63331a"} />)}</g>;
}

export function KomScene({ erin, roer }: { erin: string[]; roer: number }) {
  const beslag = roer > 0;
  return (
    <svg viewBox="0 0 600 420" className="mx-auto mt-8 w-full max-w-lg" role="img" aria-label={`Mengkom met ${erin.length ? erin.join(", ") : "nog niets"}`}>
      <Texturen />
      <ellipse cx="300" cy="388" rx="190" ry="18" fill="#1a0f0a" opacity=".18" />
      <ellipse cx="300" cy="200" rx="200" ry="56" fill="#dbe7fa" />
      <ellipse cx="300" cy="212" rx="180" ry="46" fill="#b9cdee" />
      {beslag && (
        <g>
          <ellipse cx="300" cy="226" rx={130 + roer * 4} ry={30 + roer} fill="#e8b25a" />
          <g transform={`rotate(${roer * 47} 300 226)`} fill="none" strokeLinecap="round">
            <path d="M220 226q40 -30 100 -12t50 22" stroke="#f8d992" strokeWidth="9" />
            <path d="M250 244q60 18 120 -10" stroke="#c98a35" strokeWidth="6" />
          </g>
          {strooi(16, 215, 210, 170, 30).map(([x, y], i) => <circle key={i} cx={x} cy={y} r="4.5" fill="#4a230f" />)}
        </g>
      )}
      {!beslag && erin.map((n) => <g key={n} className="bk-val"><Ingredient n={n} /></g>)}
      {beslag && (
        <g style={{ transform: `translate(${roer % 2 ? 62 : -62}px, ${roer % 2 ? 6 : -4}px)`, transition: "transform .3s ease" }}>
          <g transform="rotate(24 300 220)">
            <rect x="290" y="30" width="20" height="170" rx="10" fill="url(#bk-hout)" />
            <ellipse cx="300" cy="212" rx="30" ry="42" fill="#c98d4c" /><ellipse cx="300" cy="214" rx="19" ry="28" fill="#e8b25a" />
          </g>
        </g>
      )}
      <path d="M100 200 C112 320 190 385 300 385 C410 385 488 320 500 200 C470 240 390 258 300 258 C210 258 130 240 100 200Z" fill="url(#bk-kom)" />
      <path d="M128 250 q20 70 90 105" stroke="#fff" strokeWidth="9" strokeLinecap="round" fill="none" opacity=".35" />
      <path d="M100 200 C130 240 210 258 300 258 C390 258 470 240 500 200" stroke="#eaf2ff" strokeWidth="7" fill="none" />
    </svg>
  );
}

export function OvenScene({ oven, aan }: { oven: number; aan: boolean }) {
  const d = oven / 100;
  const top = rond(252 - d * 92);
  const deeg = `M170 290 C160 ${top + 40} 215 ${top} 300 ${top} C385 ${top} 440 ${top + 40} 430 290Z`;
  return (
    <svg viewBox="0 0 600 440" className="mx-auto w-full max-w-lg drop-shadow-2xl" role="img" aria-label={`Cake in de oven, ${oven} procent gebakken`}>
      <Texturen />
      <rect x="40" y="10" width="520" height="420" rx="30" fill="#23252b" />
      <rect x="58" y="24" width="484" height="62" rx="14" fill="url(#bk-staal)" />
      {[110, 160, 440, 490].map((x) => <g key={x}><circle cx={x} cy="55" r="17" fill="#2b2e35" /><path d={`M${x} 55v-14`} stroke="#ffb23e" strokeWidth="4" strokeLinecap="round" /></g>)}
      <rect x="240" y="38" width="120" height="34" rx="6" fill="#0b0d10" />
      <text x="300" y="62" textAnchor="middle" fill="#ff9d2e" fontSize="21" fontFamily="monospace">165 °C</text>
      <rect x="80" y="104" width="440" height="286" rx="18" fill={aan ? "url(#bk-gloed)" : "#111216"} />
      {aan && <g stroke="#ff7a1a" strokeWidth="7" strokeLinecap="round" className="bk-gloei"><path d="M120 372h360" /><path d="M120 122h360" /></g>}
      <path d="M100 336h400M100 346h400" stroke="#8a8f99" strokeWidth="3" />
      <path d={deeg} fill="#f4cf73" />
      <path d={deeg} fill="url(#bk-korst)" opacity={Math.min(1, d * 1.3)} />
      <path d={deeg} fill="url(#bk-bruin)" opacity={d * d} style={{ mixBlendMode: "multiply" }} />
      <path d={deeg} fill="url(#bk-schaduw)" opacity={d} />
      {d > 0.45 && <path d={`M215 ${top + 30} q40 -22 80 -8 q40 14 92 -2`} stroke="#ffe0a0" strokeWidth={(d - 0.45) * 16} strokeLinecap="round" fill="none" />}
      {strooi(14, 205, 0, 185, 38).map(([x, y], i) => <path key={i} d={`M${x} ${rond(top + 16 + y)}q7 -11 14 0q-7 5 -14 0z`} fill="#3d1c0b" />)}
      <path d="M152 284h296l-20 52h-256z" fill="url(#bk-staal)" /><rect x="142" y="276" width="316" height="14" rx="6" fill="#dfe5ec" />
      {d > 0.6 && [230, 300, 370].map((x, i) => <path key={x} className="bk-stoom" style={{ animationDelay: `${i * 0.6}s` }} d={`M${x} ${top - 6}c-18 -18 18 -26 0 -46`} stroke="#fff" strokeWidth="6" strokeLinecap="round" fill="none" />)}
      <path d="M110 118 l90 0 -80 130 -24 0z" fill="#fff" opacity=".07" />
      <rect x="150" y="398" width="300" height="14" rx="7" fill="url(#bk-staal)" />
    </svg>
  );
}

/** Doorsnede van één plak: bolle bovenkant, iets ingesnoerd boven de rand van het blik. */
const PLAK = "M-70 90 L-74 -5 C-98 -20 -88 -88 0 -92 C88 -88 98 -20 74 -5 L70 90 Q0 102 -70 90Z";

function Plak() {
  return (
    <g>
      <path d={PLAK} fill="url(#bk-kruim)" />
      <path d={PLAK} fill="none" stroke="#8a4715" strokeWidth="9" strokeLinejoin="round" />
      <path d="M-78 -30 C-80 -76 -40 -88 0 -89 C46 -88 80 -72 80 -28" fill="none" stroke="#5e2c0c" strokeWidth="6" strokeLinecap="round" />
      {[[-32, -38], [26, 4], [-10, 46], [42, -50], [-46, 22]].map(([x, y]) => <path key={`${x}${y}`} d={`M${x} ${y}q8 -12 17 -1q-2 11 -12 8z`} fill="#3a1a08" />)}
    </g>
  );
}

export const MAX_PLAKKEN = 3;
const EINDE = 520;
const DIK = 72;

export function SnijScene({ plakken, snijdt, onSnij }: { plakken: number; snijdt: boolean; onSnij: () => void }) {
  const rand = EINDE - plakken * DIK;
  const snee = rand - DIK;
  const brood = `M76 392 L70 300 C48 280 66 222 150 214 C250 196 ${rand - 110} 200 ${rand - 20} 214 Q${rand} 220 ${rand} 250 L${rand} 392 Q${(rand + 76) / 2} 408 76 392Z`;
  return (
    <svg id="bk-snij" viewBox="0 130 800 330" className="scroll-mt-48 mx-auto mt-6 w-full cursor-pointer" onClick={onSnij} role="img" aria-label={`Cake op een snijplank, ${plakken} ${plakken === 1 ? "plak" : "plakken"} afgesneden`}>
      <Texturen />
      <ellipse cx="400" cy="440" rx="380" ry="26" fill="#1a0f0a" opacity=".18" />
      <rect x="24" y="370" width="752" height="66" rx="30" fill="url(#bk-hout)" />
      {[386, 400, 418].map((y, i) => <path key={y} d={`M50 ${y}q170 ${i % 2 ? 9 : -9} 340 0t360 0`} stroke="#8a5224" strokeWidth="2" fill="none" opacity=".6" />)}
      <path d={brood} fill="url(#bk-korst)" />
      <path d={brood} fill="url(#bk-bruin)" style={{ mixBlendMode: "multiply" }} />
      <path d={brood} fill="url(#bk-schaduw)" />
      <path d={`M140 250 q60 -26 ${(rand - 200) / 2} -12 q${(rand - 200) / 4} 12 ${(rand - 200) / 2} -6`} stroke="#ffd98a" strokeWidth="9" strokeLinecap="round" fill="none" opacity=".75" />
      {strooi(18, 110, 212, rand - 160, 34).map(([x, y], i) => <path key={i} d={`M${x} ${y}q8 -13 17 0q-8 7 -17 0z`} fill={i % 2 ? "#3d1c0b" : "#5a2c12"} />)}
      {plakken > 0 && <g transform={`translate(${rand} 302) scale(.3 1)`}><Plak /></g>}
      {Array.from({ length: plakken }, (_, i) => (
        <g key={i} transform={`translate(${704 - i * 62} ${318 + i * 8}) rotate(${10 - i * 7}) scale(.92)`}>
          <g className="bk-plak"><Plak /></g>
        </g>
      ))}
      {snijdt && (
        <g transform={`translate(${snee} 0)`}>
          <path className="bk-snee" d="M0 214 V398" stroke="#3a1a08" strokeWidth="5" strokeLinecap="round" />
          <g className="bk-mes">
            <g transform="translate(-6 392) rotate(-68)">
              <path d="M0 0 C40 -26 110 -36 250 -36 L250 4 L36 6 Q12 6 0 0Z" fill="url(#bk-staal)" stroke="#6d7782" strokeWidth="1.5" />
              <path d={`M30 6 ${Array.from({ length: 22 }, () => "l5 -5 l5 5").join(" ")}`} fill="none" stroke="#5f6974" strokeWidth="1.5" />
              <path d="M24 -18 L240 -27" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
              <rect x="248" y="-38" width="14" height="46" rx="3" fill="#cfd6de" />
              <rect x="260" y="-36" width="128" height="40" rx="17" fill="url(#bk-heft)" />
              {[284, 320, 356].map((x) => <circle key={x} cx={x} cy="-16" r="5" fill="#e8d9a8" />)}
            </g>
          </g>
          {[[-20, 360], [14, 372], [-6, 340], [26, 354], [-30, 378], [8, 330]].map(([x, y], i) => <circle key={i} className="bk-kruimel" style={{ animationDelay: `${0.25 + i * 0.12}s` }} cx={x} cy={y} r={i % 2 ? 4 : 6} fill={i % 2 ? "#d99a4e" : "#b56f2c"} />)}
        </g>
      )}
    </svg>
  );
}
