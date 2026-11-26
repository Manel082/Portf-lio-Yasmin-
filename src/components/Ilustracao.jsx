// Ilustração usada no topo enquanto a aluna não envia uma foto.
export default function Ilustracao() {
  return (
    <svg viewBox="0 0 480 400" role="img" aria-label="Mesa de estudos com notebook, caderno, planta e um pequeno robô">
      <defs>
        <linearGradient id="il-fundo" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff6f9" />
          <stop offset="1" stopColor="#fbe1ea" />
        </linearGradient>
        <linearGradient id="il-tela" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4a1030" />
          <stop offset="1" stopColor="#2c0a1d" />
        </linearGradient>
      </defs>

      <rect width="480" height="400" rx="28" fill="url(#il-fundo)" />

      {/* quadro de ferramentas na parede */}
      <rect x="318" y="38" width="128" height="104" rx="10" fill="#f6d2df" />
      {Array.from({ length: 5 }).map((_, l) =>
        Array.from({ length: 6 }).map((_, c) => (
          <circle key={`${l}-${c}`} cx={332 + c * 20} cy={52 + l * 20} r="2.2" fill="#e7a9c0" />
        )),
      )}
      <path d="M352 62 v46" stroke="#a3245c" strokeWidth="5" strokeLinecap="round" />
      <path d="M346 62 h12" stroke="#a3245c" strokeWidth="5" strokeLinecap="round" />
      <path d="M392 60 l14 44 M406 60 l-14 44" stroke="#c4467c" strokeWidth="4" strokeLinecap="round" />
      <circle cx="399" cy="66" r="7" fill="none" stroke="#c4467c" strokeWidth="4" />

      {/* planta */}
      <path d="M70 230 c-6 -40 -30 -58 -44 -62 c10 20 18 40 40 66z" fill="#d76a95" />
      <path d="M80 228 c4 -48 26 -74 46 -80 c-6 26 -18 56 -40 84z" fill="#b83a6d" />
      <path d="M76 232 c-2 -60 -8 -92 -20 -112 c22 18 32 56 30 112z" fill="#e48fb0" />
      <path d="M48 228 h58 l-8 46 h-42z" fill="#a3245c" />
      <rect x="44" y="222" width="66" height="12" rx="4" fill="#8a1c4c" />

      {/* mesa */}
      <rect x="0" y="300" width="480" height="100" fill="#f3c3d4" />
      <rect x="0" y="296" width="480" height="10" fill="#e8a6bf" />

      {/* notebook */}
      <path d="M150 168 h184 a8 8 0 0 1 8 8 v118 h-200 v-118 a8 8 0 0 1 8 -8z" fill="#5b1a3b" />
      <rect x="152" y="176" width="180" height="112" rx="4" fill="url(#il-tela)" />
      <rect x="120" y="292" width="244" height="12" rx="6" fill="#d9879f" />
      <rect x="216" y="292" width="52" height="5" rx="2.5" fill="#c06d88" />
      {[
        [166, 192, 48, '#f48fb5'],
        [222, 192, 70, '#ffd1e1'],
        [176, 208, 92, '#ffffff'],
        [176, 224, 60, '#f48fb5'],
        [244, 224, 52, '#ffd1e1'],
        [186, 240, 110, '#ffffff'],
        [176, 256, 38, '#f48fb5'],
        [166, 272, 30, '#ffd1e1'],
      ].map(([x, y, w, c], i) => (
        <rect key={i} x={x} y={y} width={w} height="6" rx="3" fill={c} opacity={c === '#ffffff' ? 0.75 : 1} />
      ))}

      {/* caderno */}
      <g transform="rotate(-6 400 300)">
        <rect x="350" y="250" width="104" height="70" rx="6" fill="#ffffff" />
        <rect x="350" y="250" width="104" height="70" rx="6" fill="none" stroke="#e8a6bf" strokeWidth="2" />
        {Array.from({ length: 7 }).map((_, i) => (
          <circle key={i} cx={360 + i * 14} cy="250" r="3.5" fill="none" stroke="#a3245c" strokeWidth="2" />
        ))}
        <path d="M366 274 h32 M366 286 h56 M366 298 h40" stroke="#e48fb0" strokeWidth="3" strokeLinecap="round" />
        <rect x="414" y="268" width="26" height="18" rx="3" fill="none" stroke="#c4467c" strokeWidth="2" />
      </g>

      {/* robô seguidor de linha */}
      <path d="M28 352 h120" stroke="#5b1a3b" strokeWidth="4" strokeLinecap="round" strokeDasharray="2 10" />
      <rect x="40" y="304" width="74" height="30" rx="8" fill="#c4467c" />
      <rect x="50" y="296" width="54" height="12" rx="4" fill="#ffffff" />
      <path d="M58 296 c4 -14 14 -16 22 -10 M80 296 c6 -16 18 -14 20 -4" stroke="#a3245c" strokeWidth="2" fill="none" />
      <circle cx="54" cy="338" r="11" fill="#2c0a1d" />
      <circle cx="54" cy="338" r="4" fill="#f3c3d4" />
      <circle cx="102" cy="338" r="11" fill="#2c0a1d" />
      <circle cx="102" cy="338" r="4" fill="#f3c3d4" />
      <circle cx="66" cy="318" r="4" fill="#ffd1e1" />
      <circle cx="88" cy="318" r="4" fill="#ffd1e1" />

      {/* caneca */}
      <rect x="392" y="330" width="34" height="38" rx="6" fill="#ffffff" />
      <path d="M426 340 c14 0 14 20 0 20" stroke="#ffffff" strokeWidth="6" fill="none" />
      <path d="M402 322 c-4 -8 4 -10 0 -18 M414 322 c-4 -8 4 -10 0 -18" stroke="#e8a6bf" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <rect x="392" y="344" width="34" height="6" fill="#f48fb5" />
    </svg>
  )
}
