"use client";

/**
 * Tekenfilmpje in vier beelden: 0 bang achter het gordijn, 1 voorzichtig gluren,
 * 2 gordijn open, 3 achterover in de strandstoel.
 */
export const GORDIJN_TEKST = [
  "Oei… alles verandert zo snel.",
  "Zal ik eens kijken hoe mijn website ervoor staat?",
  "Hé, dat valt mee. Iemand helpt mij.",
  "Overgestapt naar Allesis. Lekker rustig.",
] as const;

/** Dezelfde vier zinnen in de talen van de keuzeknopjes onder het filmpje. */
export const GORDIJN_TALEN = [
  { code: "nl", knop: "NL", naam: "Nederlands", kleur: "#ffb26b", tekst: GORDIJN_TEKST },
  { code: "en", knop: "EN", naam: "English", kleur: "#8fd0f0", tekst: ["Phew… everything changes so fast.", "Shall I see how my website is doing?", "Hey, not bad. Someone is helping me.", "Switched to Allesis. Nice and calm."] },
  { code: "de", knop: "DE", naam: "Deutsch", kleur: "#ffd95a", tekst: ["Ohje… alles ändert sich so schnell.", "Soll ich mal schauen, wie meine Website dasteht?", "Hey, halb so wild. Jemand hilft mir.", "Zu Allesis gewechselt. Schön entspannt."] },
  { code: "th", knop: "TH", naam: "ไทย", kleur: "#f7a8c4", tekst: ["โอ๊ย… ทุกอย่างเปลี่ยนเร็วจัง", "ลองดูหน่อยไหมว่าเว็บไซต์ของเราเป็นยังไง", "เฮ้ ไม่แย่นี่ มีคนช่วยเราแล้ว", "ย้ายมาอยู่กับ Allesis แล้ว สบายใจจัง"] },
  { code: "es", knop: "ES", naam: "Español", kleur: "#a8e0a0", tekst: ["Uf… todo cambia muy rápido.", "¿Miramos cómo está mi página web?", "¡Anda, no está tan mal! Alguien me ayuda.", "Me pasé a Allesis. ¡Qué tranquilidad!"] },
  { code: "zh", knop: "中", naam: "中文", kleur: "#c7b8ff", tekst: ["哎呀……一切变化得太快了。", "要不要看看我的网站情况如何？", "嘿，还不错。有人帮我了。", "换到 Allesis 了，真省心。"] },
] as const;

const SCHRIK = [["AI?", 70, 66], ["AVG?", 322, 52], ["Cookies?", 66, 150], ["SEO?", 334, 140], ["2027?", 310, 218]] as const;

export default function Gordijn({ beeld }: { beeld: 0 | 1 | 2 | 3 }) {
  const strand = beeld === 3;
  const open = beeld === 0 ? 34 : beeld === 1 ? 62 : 165;
  const zacht = { transition: "transform .9s cubic-bezier(.4,0,.2,1), opacity .7s" } as const;
  return (
    <svg viewBox="0 0 400 300" role="img" aria-label={GORDIJN_TEKST[beeld]} className="gordijn h-auto w-full">
      <style>{`
        .gordijn .bibber{animation:g-bibber .14s linear infinite}
        .gordijn .zweef{animation:g-zweef 2.4s ease-in-out infinite}
        .gordijn .golf{animation:g-golf 3s ease-in-out infinite}
        @keyframes g-bibber{0%,100%{transform:translateX(-1.6px)}50%{transform:translateX(1.6px)}}
        @keyframes g-zweef{0%,100%{transform:translateY(-5px)}50%{transform:translateY(5px)}}
        @keyframes g-golf{0%,100%{transform:translateX(-10px)}50%{transform:translateX(10px)}}
        @media (prefers-reduced-motion:reduce){.gordijn *{animation:none!important;transition:none!important}}
      `}</style>

      {/* kamer */}
      <g style={{ ...zacht, opacity: strand ? 0 : 1 }}>
        <rect width="400" height="300" fill={beeld === 2 ? "#fdf0d5" : "#2b3356"} style={{ transition: "fill .9s" }} />
        <rect y="248" width="400" height="52" fill="#7a5236" />
        {/* poppetje */}
        <g style={{ ...zacht, transform: `translateX(${beeld === 0 ? 4 : 0}px)` }}>
          <g className={beeld === 0 ? "bibber" : undefined}>
            <rect x="170" y="168" width="60" height="66" rx="22" fill="#2f80ed" />
            <rect x="178" y="226" width="16" height="30" rx="7" fill="#22304d" />
            <rect x="206" y="226" width="16" height="30" rx="7" fill="#22304d" />
            <circle cx="200" cy="138" r="38" fill="#ffd3ae" />
            <path d="M166 124q6-34 38-30 30 2 32 32-22-18-42-12-18 4-28 10z" fill="#6b4226" />
            <circle cx="186" cy="138" r={beeld === 0 ? 8 : 5.5} fill="#fff" /><circle cx="214" cy="138" r={beeld === 0 ? 8 : 5.5} fill="#fff" />
            <circle cx="186" cy="139" r="3.2" fill="#14213d" /><circle cx="214" cy="139" r="3.2" fill="#14213d" />
            {beeld === 0 && <ellipse cx="200" cy="160" rx="8" ry="10" fill="#7a2e2e" />}
            {beeld === 1 && <path d="M190 160q10-4 20 0" stroke="#7a2e2e" strokeWidth="3.5" fill="none" strokeLinecap="round" />}
            {beeld >= 2 && <path d="M187 155q13 15 26 0" stroke="#7a2e2e" strokeWidth="3.5" fill="none" strokeLinecap="round" />}
            {beeld === 0 && <path d="M240 122q9 14 0 18-9-4 0-18z" fill="#8ecdf7" />}
          </g>
        </g>
        {/* gordijnen */}
        {[0, 1].map((kant) => (
          <g key={kant} transform={kant ? "translate(400 0) scale(-1 1)" : undefined}>
            <g style={{ ...zacht, transform: `translateX(${-open}px)` }}>
              <path d={`M-10 26H202q-12 60 2 116t-6 122H-10z`} fill="#c0392b" />
              {[24, 66, 108, 150].map((x) => <path key={x} d={`M${x} 28q14 66 0 120t4 114`} stroke="#8e261b" strokeWidth="7" fill="none" opacity=".75" />)}
            </g>
          </g>
        ))}
        <rect y="14" width="400" height="16" rx="8" fill="#d9a441" />
        {SCHRIK.map(([woord, x, y], i) => (
          <g key={woord} className="zweef" style={{ animationDelay: `${i * -0.5}s` }}>
            <text x={x} y={y} textAnchor="middle" fontSize="19" fontWeight="800" fill="#fff" stroke="#14213d" strokeWidth="4" paintOrder="stroke" style={{ transition: "opacity .6s", opacity: beeld === 0 ? 1 : beeld === 1 ? 0.45 : 0 }}>{woord}</text>
          </g>
        ))}
      </g>

      {/* strand */}
      <g style={{ ...zacht, opacity: strand ? 1 : 0, transform: strand ? "none" : "translateY(14px)" }}>
        <rect width="400" height="190" fill="#8fd3ff" />
        <circle cx="326" cy="58" r="30" fill="#ffd94d" />
        <rect y="150" width="400" height="60" fill="#2f9fd6" />
        <g className="golf"><path d="M-20 168q25-10 50 0t50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0" stroke="#e8f7ff" strokeWidth="4" fill="none" /></g>
        <rect y="200" width="400" height="100" fill="#f6dca0" />
        {/* palm */}
        <path d="M52 262q-6-74 18-130" stroke="#8a5a32" strokeWidth="13" fill="none" strokeLinecap="round" />
        <path d="M70 132q-48-22-62 10 30-14 62-10zM70 132q-22-46-56-34 36 4 56 34zM70 132q28-40 58-22-32-2-58 22zM70 132q50-10 58 24-24-22-58-24z" fill="#2e8b57" />
        {/* strandstoel */}
        <path d="M140 148l70 106h96l14-18M152 262l48-52M300 262l-30-30" stroke="#8a5a32" strokeWidth="9" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M146 152l68 100h88" stroke="#ef8030" strokeWidth="15" fill="none" strokeLinejoin="round" />
        {/* tevreden poppetje */}
        <path d="M190 182l34 56h62" stroke="#2f80ed" strokeWidth="30" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M262 238h44" stroke="#22304d" strokeWidth="17" strokeLinecap="round" />
        <circle cx="180" cy="152" r="30" fill="#ffd3ae" />
        <path d="M152 142q4-30 32-26 22 4 26 22-20-12-34-8-14 2-24 12z" fill="#6b4226" />
        <path d="M166 150h16m8 0h16m-24 0h8" stroke="#14213d" strokeWidth="3" />
        <rect x="166" y="145" width="17" height="11" rx="5" fill="#14213d" /><rect x="190" y="145" width="17" height="11" rx="5" fill="#14213d" />
        <path d="M177 166q11 11 22 0" stroke="#7a2e2e" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        <path d="M196 196q26 6 40-8" stroke="#ffd3ae" strokeWidth="11" fill="none" strokeLinecap="round" />
        <path d="M229 168h24l-12 18z" fill="#ff6b81" /><path d="M241 186v12M233 198h16M247 170l8-14" stroke="#14213d" strokeWidth="2.5" />
      </g>
    </svg>
  );
}
