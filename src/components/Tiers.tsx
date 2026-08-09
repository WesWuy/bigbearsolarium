import { SITE } from "../config/site";
import { PhNote } from "./Ph";
import { TimberFrameScene } from "./art/TimberFrameScene";

const CARD = "rounded-lg border border-spruce-700 bg-spruce-900 p-7 flex flex-col";

export function Tiers() {
  return (
    <section aria-labelledby="tiers-heading" className="px-6 sm:px-10 md:px-16 py-20 md:py-28 bg-night-800">
      <h2 id="tiers-heading" className="font-display font-bold text-[clamp(2rem,6vw,3.25rem)] leading-tight">
        Three ways to build it
      </h2>
      <div className="mt-10 grid gap-6 md:grid-cols-3 max-w-6xl">
        <article className={CARD}>
          <h3 className="font-display font-bold text-2xl">Vista Room</h3>
          <p className="mt-3 text-granite-200 flex-1">
            A knee-wall glass room that turns one corner of your home into the seat with the best
            view on the mountain.
          </p>
          <dl className="mt-6 space-y-1 text-sm text-granite-300">
            <div className="flex justify-between border-t border-spruce-700 pt-3">
              <dt>Size</dt>
              <dd className="text-snow-50">~150 sq ft</dd>
            </div>
            <div className="flex justify-between border-t border-spruce-700 pt-3">
              <dt>Roof</dt>
              <dd className="text-snow-50">Insulated, oversized skylights</dd>
            </div>
            <div className="flex justify-between border-t border-spruce-700 pt-3">
              <dt>Price</dt>
              <dd className="text-ember-300 font-bold">
                from {SITE.vistaPrice}{" "}
                {!SITE.vistaPriceConfirmed && <span className="ph-badge">[CONFIRM-PRICE]</span>}
              </dd>
            </div>
          </dl>
        </article>

        <article className={`${CARD} border-ember-700 relative`}>
          {/* Signature render slot — real concept render goes here, keeps its label */}
          <div className="relative mb-5 aspect-[4/3] rounded-md overflow-hidden bg-spruce-800">
            <TimberFrameScene className="absolute inset-0 h-full w-full" />
            <p className="absolute bottom-1.5 right-2.5 text-xs text-granite-200">Design concept</p>
            <PhNote
              label="[PLACEHOLDER-RENDER-IMG] interim artwork — swap for real render"
              className="absolute top-2 left-2 right-2 !text-[10px] text-center"
            />
          </div>
          <h3 className="font-display font-bold text-2xl text-ember-300">Signature Solarium</h3>
          <p className="mt-3 text-granite-200 flex-1">
            A fully glazed roof over an exposed timber frame — the room you build the house around,
            added to the house you already own.
          </p>
          <dl className="mt-6 space-y-1 text-sm text-granite-300">
            <div className="flex justify-between border-t border-spruce-700 pt-3">
              <dt>Size</dt>
              <dd className="text-snow-50">250–300 sq ft</dd>
            </div>
            <div className="flex justify-between border-t border-spruce-700 pt-3">
              <dt>Structure</dt>
              <dd className="text-snow-50">Exposed timber frame</dd>
            </div>
            <div className="flex justify-between border-t border-spruce-700 pt-3">
              <dt>Price</dt>
              <dd className="text-ember-300 font-bold">from {SITE.signaturePrice}</dd>
            </div>
          </dl>
        </article>

        <article className={CARD}>
          <h3 className="font-display font-bold text-2xl">Estate</h3>
          <p className="mt-3 text-granite-200 flex-1">
            Four hundred square feet and up, with spa or water-feature integration — designed from
            scratch for one property: yours.
          </p>
          <dl className="mt-6 space-y-1 text-sm text-granite-300">
            <div className="flex justify-between border-t border-spruce-700 pt-3">
              <dt>Size</dt>
              <dd className="text-snow-50">400+ sq ft</dd>
            </div>
            <div className="flex justify-between border-t border-spruce-700 pt-3">
              <dt>Integration</dt>
              <dd className="text-snow-50">Spa / water feature</dd>
            </div>
            <div className="flex justify-between border-t border-spruce-700 pt-3">
              <dt>Price</dt>
              <dd className="text-ember-300 font-bold">Custom quoted</dd>
            </div>
          </dl>
        </article>
      </div>
    </section>
  );
}
