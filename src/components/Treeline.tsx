/** Layered spruce silhouette anchoring the hero. Two rows at different
 *  depths so the ridge reads as forest rather than a sawtooth. */
type Tree = { x: number; w: number; h: number };

function row(seedOffset: number, spacing: number, minH: number, maxH: number): Tree[] {
  const trees: Tree[] = [];
  for (let i = 0, x = -20; x < 1460; i++) {
    // deterministic jitter — no Math.random, stable across renders
    const j = ((i * 9301 + seedOffset * 49297) % 233280) / 233280;
    const k = ((i * 4523 + seedOffset * 12197) % 233280) / 233280;
    const w = spacing * (0.75 + j * 0.7);
    trees.push({ x, w, h: minH + k * (maxH - minH) });
    x += w * (0.62 + j * 0.3);
  }
  return trees;
}

/** A spruce: narrow trunk-tip triangle with slightly concave sides. */
function treePath({ x, w, h }: Tree, baseline: number): string {
  const half = w / 2;
  const tip = `${x + half},${baseline - h}`;
  return `M${x},${baseline} L${x + half * 0.28},${baseline - h * 0.42} L${x + half * 0.1},${
    baseline - h * 0.44
  } L${tip} L${x + w - half * 0.1},${baseline - h * 0.44} L${x + w - half * 0.28},${
    baseline - h * 0.42
  } L${x + w},${baseline} Z`;
}

const BACK = row(3, 62, 46, 92);
const FRONT = row(11, 84, 78, 150);

export function Treeline({ className = "", style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 1440 160"
      /* slice, not none — stretching 1440 units into a 375px phone
         turns the spruces into a picket fence */
      preserveAspectRatio="xMidYMax slice"
      style={style}
    >
      <g fill="#0a1219">
        {BACK.map((t, i) => (
          <path key={i} d={treePath(t, 160)} />
        ))}
      </g>
      <g fill="#04080c">
        {FRONT.map((t, i) => (
          <path key={i} d={treePath(t, 160)} />
        ))}
      </g>
      <rect x="0" y="150" width="1440" height="10" fill="#04080c" />
    </svg>
  );
}
