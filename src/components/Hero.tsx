import { SITE } from "../config/site";
import { Snowfall } from "./Snowfall";
import { Treeline } from "./Treeline";
import { SolariumScene } from "./art/SolariumScene";
import { TelLink } from "./TelLink";
import { LicenseLine } from "./LicenseLine";
import { PhNote } from "./Ph";

export function Hero() {
  return (
    <header className="relative min-h-svh flex flex-col overflow-hidden grain">
      {/* Stand-in scene until [PLACEHOLDER-HERO-IMG] is supplied:
          blue-hour sky → night, with the warm solarium glow lower-center.
          Swap this div's background for the real render (WebP/AVIF,
          explicit width/height, loading="eager", fetchpriority="high"). */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background: [
            "radial-gradient(ellipse 80% 45% at 50% 88%, rgb(246 168 60 / 0.32), transparent 70%)",
            "radial-gradient(ellipse 40% 22% at 50% 96%, rgb(255 198 112 / 0.45), transparent 75%)",
            "linear-gradient(180deg, #0b1622 0%, #0a141d 45%, #070d13 100%)",
          ].join(", "),
        }}
      />
      {/* Concept artwork sits on the ground plane, treeline crosses in front of it */}
      {/* Width is an inline style, not a Tailwind arbitrary value: a comma
          inside w-[min(a,b)] does not survive class generation and collapses
          the artwork to zero width. */}
      <SolariumScene
        className="absolute left-1/2 -translate-x-1/2 h-auto bottom-[112px] sm:bottom-[140px]"
        style={{ width: "min(620px, 78vw)" }}
      />
      <Treeline
        className="absolute bottom-0 left-0 w-full"
        style={{ height: "min(22vh, 190px)" }}
      />
      <Snowfall />

      {/* Interim concept artwork is in place; flag stays until the real render ships */}
      <div className="absolute bottom-3 left-4 z-20 max-w-[58%]">
        <PhNote label="[PLACEHOLDER-HERO-IMG] interim artwork — swap for real render" />
      </div>
      <p className="absolute bottom-3 right-4 z-20 text-xs text-granite-200">Design concept</p>

      {/* Bottom padding reserves the band the artwork occupies so the copy
          never sits on top of it — tuned to keep the CTA above the fold. */}
      <div className="relative z-10 flex-1 flex flex-col justify-end px-6 pt-12 pb-[288px] sm:px-10 sm:pt-24 sm:pb-[320px] md:px-16 max-w-4xl">
        <p className="font-display font-bold text-ember-400 tracking-[0.22em] uppercase text-sm mb-5">
          Big Bear · Lake Arrowhead
        </p>
        <h1 className="font-display font-extrabold leading-[0.95] text-[clamp(3rem,11vw,7rem)]">
          It&rsquo;s snowing.
          <br />
          <span className="text-ember-300" style={{ textShadow: "0 0 40px rgb(246 168 60 / 0.45)" }}>
            You&rsquo;re warm.
          </span>
          <br />
          You&rsquo;re outside.
        </h1>
        <p className="mt-6 max-w-xl text-lg text-granite-200">
          Four-season solariums, engineered for Big Bear and Lake Arrowhead winters. Design,
          engineering, and permits — handled.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row gap-4 sm:items-center">
          <a
            href="#consult"
            className="inline-flex justify-center items-center rounded-md bg-ember-400 px-8 py-4 font-display font-bold text-xl tracking-wide text-night-950 shadow-glow hover:bg-ember-300 transition-colors min-h-14"
          >
            Book a free feasibility consult
          </a>
          <TelLink className="inline-flex justify-center items-center rounded-md border border-granite-500 px-8 py-4 text-snow-50 hover:border-ember-400 hover:text-ember-300 transition-colors min-h-14">
            Or call us
          </TelLink>
        </div>
        <p className="mt-4 text-sm text-granite-300">
          Engineered four-season solariums from {SITE.vistaPrice}
          {!SITE.vistaPriceConfirmed && (
            <>
              {" "}
              <span className="ph-badge">[CONFIRM-PRICE with owner]</span>
            </>
          )}
        </p>
        <LicenseLine className="mt-2" />
      </div>
    </header>
  );
}
