import { SITE } from "../config/site";
import { LicenseLine } from "./LicenseLine";
import { PhNote } from "./Ph";

export function About() {
  return (
    <section aria-labelledby="about-heading" className="px-6 sm:px-10 md:px-16 py-20 md:py-28 max-w-4xl">
      <div className="flex flex-col sm:flex-row gap-8 items-start">
        <div className="w-40 h-40 shrink-0 rounded-lg bg-spruce-800 flex items-center justify-center p-3 overflow-hidden">
          <PhNote label="[PLACEHOLDER-OWNER-PHOTO]" className="text-center" />
        </div>
        <div>
          <h2 id="about-heading" className="font-display font-bold text-[clamp(2rem,6vw,3.25rem)] leading-tight">
            Built by a neighbor, not a franchise
          </h2>
          {/* Bio drafted for Anthony's approval — confirm wording before launch (see README). */}
          <p className="mt-5 text-granite-200 text-lg">
            I&rsquo;m Anthony, owner of {SITE.businessName}. We design and build custom homes,
            additions, and outdoor structures across the Big Bear and Lake Arrowhead communities.
            Up here, a glass room is an engineering problem before it&rsquo;s a design problem —
            and that&rsquo;s the part we do best. If your site can&rsquo;t carry a solarium,
            I&rsquo;ll tell you at the first visit and save us both the trouble.
          </p>
          <LicenseLine className="mt-5" />
          <a
            href={SITE.mainSiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-block text-ember-300 underline underline-offset-4 hover:text-ember-400"
          >
            See our full portfolio
          </a>
        </div>
      </div>
    </section>
  );
}
