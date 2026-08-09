const STEPS = [
  {
    title: "Feasibility",
    body: "A free on-site visit. We walk your property, look at sightlines, your snow-load zone, and setbacks — and give you an honest go or no-go before you spend a dollar.",
  },
  {
    title: "Design & engineering",
    body: "Drawings, structural calculations, and permit submission to San Bernardino County or the City of Big Bear Lake. We run the paperwork; you review and approve.",
  },
  {
    title: "Build",
    body: "One crew, one point of contact, and scheduling that respects mountain seasons — we plan the build around snow, not against it.",
  },
];

export function Process() {
  return (
    <section aria-labelledby="process-heading" className="px-6 sm:px-10 md:px-16 py-20 md:py-28 max-w-3xl">
      <h2 id="process-heading" className="font-display font-bold text-[clamp(2rem,6vw,3.25rem)] leading-tight">
        How it works
      </h2>
      <ol className="mt-10 space-y-10">
        {STEPS.map((step, i) => (
          <li key={step.title} className="flex gap-5">
            <span
              aria-hidden="true"
              className="font-display font-extrabold text-4xl text-ember-400 leading-none pt-1 w-10 shrink-0"
            >
              {i + 1}
            </span>
            <div>
              <h3 className="font-display font-bold text-2xl">{step.title}</h3>
              <p className="mt-2 text-granite-200 text-lg">{step.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
