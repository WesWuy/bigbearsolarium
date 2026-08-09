/** Ambient hero snowfall. CSS-only, transform-only, ~28 flakes.
 *  Hidden entirely under prefers-reduced-motion (see index.css). */
const FLAKES = Array.from({ length: 28 }, (_, i) => {
  // Deterministic pseudo-random spread — no Math.random so SSR/hydration-safe
  const seed = (i * 2654435761) % 233280;
  const rand = (n: number) => ((seed * (n + 1)) % 1000) / 1000;
  return {
    left: `${(i * 3.7 + rand(1) * 3) % 100}%`,
    size: 1.5 + rand(2) * 2.5,
    duration: 9 + rand(3) * 14,
    delay: -rand(4) * 20,
    drift: `${(rand(5) - 0.4) * 6}rem`,
    opacity: 0.35 + rand(6) * 0.5,
  };
});

export function Snowfall() {
  return (
    <div className="snowfield" aria-hidden="true">
      {FLAKES.map((f, i) => (
        <span
          key={i}
          className="flake"
          style={{
            left: f.left,
            width: `${f.size}px`,
            height: `${f.size}px`,
            opacity: f.opacity,
            animationDuration: `${f.duration}s`,
            animationDelay: `${f.delay}s`,
            ["--drift" as string]: f.drift,
          }}
        />
      ))}
    </div>
  );
}
