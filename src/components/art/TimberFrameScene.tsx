/**
 * Signature tier concept artwork: fully glazed gable roof over an exposed
 * timber frame. Fills the tier card's 4:3 slot and carries the card's
 * "Design concept" caption.
 *
 * Replace with the client's real render when it arrives; see README.
 */
export function TimberFrameScene({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 300"
      className={className}
      role="img"
      aria-labelledby="timber-scene-title"
      preserveAspectRatio="xMidYMid slice"
    >
      <title id="timber-scene-title">
        Design concept: a glazed-roof solarium framed in exposed timber, lit from within at
        dusk.
      </title>

      <defs>
        <radialGradient id="tf-interior" cx="50%" cy="62%" r="62%">
          <stop offset="0%" stopColor="#ffdda2" stopOpacity="0.95" />
          <stop offset="50%" stopColor="#f6a83c" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#b8690f" stopOpacity="0.08" />
        </radialGradient>
        <radialGradient id="tf-halo" cx="50%" cy="60%" r="55%">
          <stop offset="0%" stopColor="#f6a83c" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#f6a83c" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="tf-roofglass" x1="0" y1="1" x2="0.3" y2="0">
          <stop offset="0%" stopColor="#ffc370" stopOpacity="0.46" />
          <stop offset="100%" stopColor="#8fb2c4" stopOpacity="0.12" />
        </linearGradient>
        <linearGradient id="tf-spill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffb552" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#ffb552" stopOpacity="0" />
        </linearGradient>
        <clipPath id="tf-gable">
          <polygon points="60,150 200,68 340,150 340,250 60,250" />
        </clipPath>
      </defs>

      <rect width="400" height="300" fill="#0a141c" />
      <ellipse cx="200" cy="180" rx="220" ry="150" fill="url(#tf-halo)" />

      {/* flanking spruces for scale */}
      <g fill="#050c11">
        <path d="M30 250 L40 214 L34 214 L44 180 L38 180 L48 146 L58 180 L52 180 L62 214 L56 214 L66 250 Z" />
        <path d="M352 250 L361 220 L356 220 L365 190 L360 190 L369 162 L378 190 L373 190 L382 220 L377 220 L386 250 Z" />
      </g>

      {/* receding roof plane, right side */}
      <polygon points="200,68 340,150 388,124 248,44" fill="url(#tf-roofglass)" />
      <g stroke="#1d3442" strokeWidth="1.6">
        <line x1="235" y1="88" x2="283" y2="62" />
        <line x1="270" y1="108" x2="318" y2="83" />
        <line x1="305" y1="129" x2="353" y2="103" />
      </g>

      {/* front gable: glass + interior */}
      <g clipPath="url(#tf-gable)">
        <polygon points="60,150 200,68 340,150 340,250 60,250" fill="#ffb454" opacity="0.24" />
        <ellipse cx="200" cy="196" rx="150" ry="86" fill="url(#tf-interior)" />
        {/* furniture silhouettes */}
        <g fill="#3a2410" opacity="0.72">
          <path d="M132 250 v-24 q0-8 8-8 h20 q8 0 8 8 v24 z" />
          <rect x="186" y="232" width="46" height="18" rx="3" />
          <path d="M258 250 q-8-20 2-34 q9 14 18 5 q4 18 -5 29 z" />
        </g>
        <circle cx="209" cy="206" r="8" fill="#ffe6b8" opacity="0.9" />
        {/* glazing bars on the gable */}
        <g stroke="#1d3442" strokeWidth="2">
          <line x1="95" y1="128" x2="95" y2="250" />
          <line x1="130" y1="128" x2="130" y2="250" />
          <line x1="270" y1="128" x2="270" y2="250" />
          <line x1="305" y1="128" x2="305" y2="250" />
          <line x1="60" y1="192" x2="340" y2="192" />
        </g>
      </g>

      {/* exposed timber frame — the tier's signature */}
      <g stroke="#8a5a2b" strokeLinecap="square">
        <line x1="57" y1="153" x2="200" y2="65" strokeWidth="9" />
        <line x1="343" y1="153" x2="200" y2="65" strokeWidth="9" />
        <line x1="200" y1="68" x2="200" y2="250" strokeWidth="7" />
        <line x1="132" y1="110" x2="268" y2="110" strokeWidth="7" />
        <line x1="60" y1="150" x2="60" y2="250" strokeWidth="8" />
        <line x1="340" y1="150" x2="340" y2="250" strokeWidth="8" />
      </g>
      {/* warm rim on the timber facing the interior light */}
      <g stroke="#c8894a" strokeWidth="2">
        <line x1="200" y1="68" x2="200" y2="250" />
        <line x1="132" y1="107" x2="268" y2="107" />
      </g>

      {/* snow along the ridge */}
      <polygon points="200,64 248,42 254,48 206,70" fill="#e6eef2" opacity="0.45" />

      {/* ground + light spill */}
      <rect x="0" y="250" width="400" height="50" fill="#0c1822" />
      <polygon points="60,250 340,250 388,300 12,300" fill="url(#tf-spill)" />
    </svg>
  );
}
