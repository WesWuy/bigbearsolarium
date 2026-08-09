import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { SITE, isPlaceholder } from "../config/site";
import { getAttribution, getPageVariant, trackLead } from "../lib/tracking";
import { LicenseLine } from "./LicenseLine";
import { Ph } from "./Ph";

const FIELD =
  "w-full rounded-md border border-spruce-700 bg-night-900 px-4 py-3.5 text-snow-50 placeholder:text-granite-500 focus:border-ember-400 focus:outline-none min-h-12";
const LABEL = "block font-bold text-snow-100 mb-1.5";

export function LeadForm() {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const attribution = getAttribution();
  const variant = getPageVariant();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setError(null);

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    // Honeypot tripped: behave like success so the bot moves on, but send
    // nothing and — critically — never fire Lead.
    if (data.botcheck) {
      navigate("/thank-you");
      return;
    }

    try {
      if (isPlaceholder(SITE.formAccessKey)) {
        // Stub mode: no form key yet. Log the exact payload, still exercise
        // the full conversion flow so it can be tested end-to-end.
        console.warn(
          "%c[LAUNCH BLOCKER] Form access key is a placeholder — submission stubbed.",
          "background:#ffe24a;color:#14100a;font-weight:bold;padding:2px 6px;"
        );
        console.info("[form stub] payload:", data);
      } else {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: SITE.formAccessKey,
            subject: "New solarium feasibility consult request",
            from_name: "bigbearsolariums.com",
            ...data,
          }),
        });
        const json = await res.json();
        if (!res.ok || !json.success) throw new Error(json.message || "Submission failed");
      }
      trackLead();
      navigate("/thank-you");
    } catch {
      setError(
        "Something went wrong sending your request. Please try again, or just call us — that works too."
      );
      setSubmitting(false);
    }
  }

  return (
    <section
      id="consult"
      aria-labelledby="consult-heading"
      className="px-6 sm:px-10 md:px-16 py-20 md:py-28 bg-spruce-900 grain relative"
    >
      <div className="max-w-xl mx-auto relative">
        <h2 id="consult-heading" className="font-display font-bold text-[clamp(2rem,6vw,3.25rem)] leading-tight">
          Book your free feasibility consult
        </h2>
        <p className="mt-3 text-granite-200 text-lg">
          Tell us where the house is. We&rsquo;ll tell you if a solarium works there.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate={false}>
          <div>
            <label htmlFor="name" className={LABEL}>
              Name
            </label>
            <input id="name" name="name" type="text" required autoComplete="name" className={FIELD} />
          </div>

          <div>
            <label htmlFor="phone" className={LABEL}>
              Phone
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              required
              autoComplete="tel"
              inputMode="tel"
              /* Parens and +/-/. must be escaped: browsers compile pattern
                 with the `v` flag, which rejects them bare in a class. */
              pattern="[0-9\(\)\+\-\. ]{7,20}"
              title="Enter a phone number, e.g. (909) 555-0123"
              className={FIELD}
            />
          </div>

          <div>
            <label htmlFor="email" className={LABEL}>
              Email
            </label>
            <input id="email" name="email" type="email" required autoComplete="email" className={FIELD} />
          </div>

          <div>
            <label htmlFor="address" className={LABEL}>
              Property address (Big Bear, Lake Arrowhead &amp; surrounding)
            </label>
            <input
              id="address"
              name="property_address"
              type="text"
              required
              autoComplete="street-address"
              placeholder="Street address, community"
              className={FIELD}
            />
          </div>

          <fieldset>
            <legend className={LABEL}>Is this your primary home or second home?</legend>
            <div className="flex flex-wrap gap-3">
              {["Primary", "Second home", "Looking to buy"].map((option, i) => (
                <label
                  key={option}
                  className="flex items-center gap-2 rounded-md border border-spruce-700 bg-night-900 px-4 py-3 cursor-pointer has-checked:border-ember-400 has-checked:text-ember-300"
                >
                  <input
                    type="radio"
                    name="home_type"
                    value={option}
                    required
                    defaultChecked={i === 0}
                    className="accent-[#f6a83c]"
                  />
                  {option}
                </label>
              ))}
            </div>
          </fieldset>

          <div>
            <label htmlFor="timeline" className={LABEL}>
              Timeline
            </label>
            <select id="timeline" name="timeline" required className={FIELD} defaultValue="">
              <option value="" disabled>
                Choose one
              </option>
              <option>Ready now</option>
              <option>3–6 months</option>
              <option>6–12 months</option>
              <option>Just exploring</option>
            </select>
          </div>

          <div>
            <label htmlFor="vision" className={LABEL}>
              Anything about your vision? <span className="font-normal text-granite-400">(optional)</span>
            </label>
            <textarea id="vision" name="vision" rows={4} className={FIELD} />
          </div>

          {/* Attribution — populated from URL params via sessionStorage */}
          {Object.entries(attribution).map(([key, value]) => (
            <input key={key} type="hidden" name={key} value={value} />
          ))}
          <input type="hidden" name="page_variant" value={variant} />

          {/* Honeypot. Web3Forms discards any submission where this is filled.
              Bots complete it; people never see it. Without this, spam on paid
              traffic would fire Lead events and corrupt Meta's optimization. */}
          <input
            type="checkbox"
            name="botcheck"
            className="hidden"
            style={{ display: "none" }}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
          />

          {error && (
            <p role="alert" className="rounded-md border border-red-400/50 bg-red-950/40 px-4 py-3 text-red-200">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-md bg-ember-400 px-8 py-4 font-display font-bold text-xl tracking-wide text-night-950 shadow-glow hover:bg-ember-300 transition-colors disabled:opacity-60 min-h-14"
          >
            {submitting ? "Sending…" : "Book my feasibility consult"}
          </button>

          <p className="text-granite-300 text-center">
            No obligation. If a solarium isn&rsquo;t right for your site, we&rsquo;ll tell you.
          </p>
          <LicenseLine className="text-center" />
          {isPlaceholder(SITE.formAccessKey) && (
            <p className="text-center">
              <Ph value={SITE.formAccessKey} />
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
