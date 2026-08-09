/**
 * Hero concept artwork: a lean-to four-season solarium glowing against a
 * winter night, attached to a dark mountain home.
 *
 * Hand-drawn SVG rather than a raster render — it costs no network request
 * (LCP stays on the H1), scales to any width without art direction, and reads
 * as an architectural concept rather than a photograph. It carries a visible
 * "Design concept" caption in the hero, per the compliance rules.
 *
 * Replace with the client's real render when it arrives; see README.
 */
export function SolariumScene({
  className = "",
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      /* cropped to the built form — empty sky above would waste hero height */
      viewBox="0 95 640 345"
      className={className}
      style={style}
      role="img"
      aria-labelledby="solarium-scene-title"
      preserveAspectRatio="xMidYMax meet"
    >
      <title id="solarium-scene-title">
        Design concept: a warm, glowing four-season solarium attached to a mountain home on a
        snowy night.
      </title>

      <defs>
        {/* Interior lamplight */}
        <radialGradient id="ss-interior" cx="50%" cy="55%" r="60%">
          <stop offset="0%" stopColor="#ffd894" stopOpacity="0.95" />
          <stop offset="45%" stopColor="#f6a83c" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#c9761a" stopOpacity="0.1" />
        </radialGradient>
        {/* Soft halo bleeding into the night air */}
        <radialGradient id="ss-halo" cx="45%" cy="62%" r="55%">
          <stop offset="0%" stopColor="#f6a83c" stopOpacity="0.34" />
          <stop offset="60%" stopColor="#f6a83c" stopOpacity="0.09" />
          <stop offset="100%" stopColor="#f6a83c" stopOpacity="0" />
        </radialGradient>
        {/* Glass takes light from inside, cooler toward the top */}
        <linearGradient id="ss-glass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffca7a" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#ffb454" stopOpacity="0.62" />
        </linearGradient>
        {/* Roof glazing — light escaping upward, thinner */}
        <linearGradient id="ss-roof" x1="0" y1="1" x2="0.35" y2="0">
          <stop offset="0%" stopColor="#ffc06a" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#8fb2c4" stopOpacity="0.14" />
        </linearGradient>
        {/* Warm light thrown across the snow */}
        <linearGradient id="ss-spill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffb552" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#ffb552" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="ss-snow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#dce8ef" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#dce8ef" stopOpacity="0" />
        </linearGradient>
        <clipPath id="ss-frontglass">
          <rect x="125" y="232" width="300" height="110" />
        </clipPath>
      </defs>

      {/* Atmosphere behind the structure */}
      <ellipse cx="290" cy="300" rx="330" ry="215" fill="url(#ss-halo)" />

      {/* Snow the building sits on */}
      <ellipse cx="300" cy="392" rx="290" ry="38" fill="url(#ss-snow)" opacity="0.45" />

      {/* ── Solarium roof: lean-to rising toward the house ── */}
      <g>
        <polygon points="125,232 425,232 483,152 183,152" fill="url(#ss-roof)" />
        {/* glazing bars following the slope */}
        {[0, 50, 100, 150, 200, 250, 300].map((k) => (
          <line
            key={k}
            x1={125 + k}
            y1={232}
            x2={183 + k}
            y2={152}
            stroke="#1d3442"
            strokeWidth="2.5"
          />
        ))}
        <line x1="154" y1="192" x2="454" y2="192" stroke="#1d3442" strokeWidth="2.5" />
        {/* snow resting along the ridge and eave */}
        <polygon points="183,152 483,152 479,145 187,145" fill="#e6eef2" opacity="0.5" />
        <path
          d="M125 232 q40 -7 78 -3 q52 5 92 1 q60 -6 130 2 l0 5 -300 0 z"
          fill="#e6eef2"
          opacity="0.28"
        />
      </g>

      {/* ── House mass. Drawn after the roof so the lean-to reads as tucking
             into the wall it's attached to, rather than crossing in front. ── */}
      <g>
        <polygon points="398,190 528,108 660,190" fill="#04090e" />
        <rect x="425" y="180" width="215" height="205" fill="#060d13" />
        <rect x="566" y="118" width="24" height="48" fill="#04090e" />
        {/* one lit window, same lamplight family */}
        <rect x="556" y="222" width="44" height="54" fill="#f6a83c" opacity="0.5" rx="1" />
        <line x1="578" y1="222" x2="578" y2="276" stroke="#0a1219" strokeWidth="3" />
        <line x1="556" y1="249" x2="600" y2="249" stroke="#0a1219" strokeWidth="3" />
      </g>

      {/* ── Left end wall (we view from the front-left) ── */}
      <g>
        <polygon points="125,232 183,152 183,372 125,385" fill="#ffb454" opacity="0.2" />
        <line x1="154" y1="192" x2="154" y2="378" stroke="#1d3442" strokeWidth="2.5" />
        <polygon points="125,342 183,335 183,372 125,385" fill="#0e1b24" />
      </g>

      {/* ── Front face ── */}
      <g clipPath="url(#ss-frontglass)">
        <rect x="125" y="232" width="300" height="110" fill="url(#ss-glass)" />
        <ellipse cx="275" cy="312" rx="180" ry="92" fill="url(#ss-interior)" />
        {/* furniture read as silhouettes against the glow */}
        <g fill="#3a2410" opacity="0.75">
          <path d="M196 342 v-26 q0-9 9-9 h22 q9 0 9 9 v26 z" />
          <rect x="192" y="312" width="8" height="30" rx="3" />
          <rect x="236" y="312" width="8" height="30" rx="3" />
          <rect x="262" y="330" width="30" height="12" rx="2" />
          <path d="M344 342 q-9-22 2-38 q10 16 20 6 q4 20 -6 32 z" />
          <rect x="348" y="336" width="14" height="8" />
        </g>
        {/* a lamp, the source of the whole palette */}
        <circle cx="277" cy="322" r="9" fill="#ffe6b8" opacity="0.9" />
      </g>

      {/* knee wall */}
      <rect x="125" y="342" width="300" height="43" fill="#101f29" />
      <rect x="125" y="342" width="300" height="4" fill="#24404f" />

      {/* front mullions + transom, drawn over the glass */}
      <g stroke="#1d3442" strokeWidth="3">
        {[125, 175, 225, 275, 325, 375, 425].map((x) => (
          <line key={x} x1={x} y1={232} x2={x} y2={342} />
        ))}
        <line x1="125" y1="285" x2="425" y2="285" />
        <line x1="125" y1="232" x2="425" y2="232" strokeWidth="4" />
      </g>

      {/* light thrown out across the snow */}
      <polygon points="125,385 425,385 505,440 45,440" fill="url(#ss-spill)" />
    </svg>
  );
}
