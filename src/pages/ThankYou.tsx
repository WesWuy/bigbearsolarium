import { Link } from "react-router-dom";
import { TelLink } from "../components/TelLink";
import { LicenseLine } from "../components/LicenseLine";

/** Conversion URL for Meta ad optimization. Fires PageView only —
 *  the Lead event already fired on form submit. */
export default function ThankYou() {
  return (
    <main className="min-h-svh flex flex-col justify-center px-6 sm:px-10 py-20 max-w-2xl mx-auto text-center">
      <p className="font-display font-bold text-ember-400 tracking-[0.22em] uppercase text-sm">
        Request received
      </p>
      <h1 className="mt-4 font-display font-extrabold leading-tight text-[clamp(2.5rem,9vw,4.5rem)]">
        You&rsquo;re booked for a callback.
      </h1>
      <p className="mt-6 text-lg text-granite-200">
        Anthony or the team will call within one business day to schedule your on-site visit.
      </p>
      <p className="mt-8 text-granite-300">Can&rsquo;t wait?</p>
      <TelLink className="mt-3 inline-flex justify-center items-center self-center rounded-md border border-granite-500 px-8 py-4 text-snow-50 hover:border-ember-400 hover:text-ember-300 transition-colors min-h-14">
        Call us now
      </TelLink>
      <Link to="/" className="mt-10 text-granite-400 underline underline-offset-4 hover:text-ember-300">
        Back to the site
      </Link>
      <LicenseLine className="mt-10" />
    </main>
  );
}
