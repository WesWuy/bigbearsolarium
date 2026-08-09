/**
 * REAL photos only in this section — per the compliance spec, stock or AI
 * imagery may never appear here. Until Anthony supplies 3–6 real project
 * photos, we show a loud launch-blocking flag instead of shipping fakes.
 */
const REAL_PHOTOS: { src: string; alt: string; caption: string }[] = [
  // Example shape once photos arrive:
  // { src: "/photos/deck-big-bear.webp", alt: "Redwood deck with cable railing overlooking Big Bear Lake", caption: "Custom deck, Big Bear Lake" },
];

if (import.meta.env.DEV && REAL_PHOTOS.length === 0) {
  console.error(
    "[LAUNCH BLOCKER] Craftsmanship section has zero real project photos. " +
      "Get 3–6 real Artisan Craft photos (decks, additions, timber work) and add them to " +
      "src/components/Craftsmanship.tsx. Do NOT substitute stock imagery."
  );
}

export function Craftsmanship() {
  return (
    <section aria-labelledby="craft-heading" className="px-6 sm:px-10 md:px-16 py-20 md:py-28 bg-night-800">
      <h2 id="craft-heading" className="font-display font-bold text-[clamp(2rem,6vw,3.25rem)] leading-tight">
        Our craftsmanship
      </h2>
      <p className="mt-4 max-w-xl text-granite-200 text-lg">
        Real projects, built by our crew in the mountain communities.
      </p>

      {REAL_PHOTOS.length > 0 ? (
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl">
          {REAL_PHOTOS.map((photo) => (
            <figure key={photo.src} className="rounded-lg overflow-hidden bg-spruce-900">
              <img src={photo.src} alt={photo.alt} loading="lazy" className="w-full aspect-[4/3] object-cover" />
              <figcaption className="p-3 text-sm text-granite-300">{photo.caption}</figcaption>
            </figure>
          ))}
        </div>
      ) : (
        <div className="mt-10 max-w-2xl rounded-lg border-4 border-dashed border-ph-yellow bg-spruce-900 p-8">
          <p className="ph-badge !whitespace-normal !text-base">
            [PLACEHOLDER — 3–6 real Artisan Craft project photos required: decks, additions, timber
            work. Caption each with location-level detail. Stock imagery is prohibited here. This
            section must not ship as-is.]
          </p>
        </div>
      )}
    </section>
  );
}
