import { Link } from "react-router-dom";
import { SITE } from "../config/site";
import { Ph } from "../components/Ph";
import { LicenseLine } from "../components/LicenseLine";

const H2 = "font-display font-bold text-2xl mt-10";
const P = "mt-3 text-granite-200";

export default function Privacy() {
  return (
    <main className="px-6 sm:px-10 py-16 max-w-2xl mx-auto">
      <h1 className="font-display font-extrabold text-[clamp(2.25rem,8vw,3.5rem)] leading-tight">
        Privacy policy
      </h1>
      <p className="mt-2 text-granite-400 text-sm">Effective date: August 9, 2026</p>

      <p className={P}>
        This site, {SITE.domain}, is operated by {SITE.businessName}. This policy describes what
        information we collect on this site and how we use it.
      </p>

      <h2 className={H2}>Information you give us</h2>
      <p className={P}>
        When you submit the consultation form, we collect your name, phone number, email address,
        property address, and the answers you choose about your home and timeline. We use this
        information for one purpose: to evaluate your project and contact you about a feasibility
        consultation. We do not sell, rent, or share your information with third parties for their
        marketing purposes.
      </p>

      <h2 className={H2}>Form processing</h2>
      <p className={P}>
        Form submissions are transmitted to us by a third-party form delivery service, which
        processes the data solely to deliver your message to us.
      </p>

      <h2 className={H2}>Advertising analytics (Meta Pixel)</h2>
      <p className={P}>
        This site uses the Meta Pixel, a small piece of code provided by Meta Platforms, Inc., to
        measure the effectiveness of our advertising. The Pixel may collect information about your
        visit — such as pages viewed, actions taken (for example, submitting the form or tapping our
        phone number), and standard device information — and may set or read cookies. Meta processes
        this data under its own policies; see Meta&rsquo;s Privacy Policy for details. You can
        control ad personalization through your Meta account settings, and you can limit cookie
        tracking through your browser settings.
      </p>

      <h2 className={H2}>Campaign attribution</h2>
      <p className={P}>
        If you arrive from an ad, campaign identifiers in the link (such as UTM parameters) are kept
        for the duration of your visit and included with your form submission so we know which ad
        brought you here.
      </p>

      <h2 className={H2}>Data retention</h2>
      <p className={P}>
        We keep consultation requests for as long as needed to respond to your inquiry and maintain
        our business records. You may request deletion of your information at any time.
      </p>

      <h2 className={H2}>Your rights</h2>
      <p className={P}>
        California residents may request access to, or deletion of, the personal information we hold
        about them under the California Consumer Privacy Act (CCPA). We do not sell personal
        information.
      </p>

      <h2 className={H2}>Contact</h2>
      <p className={P}>
        Questions or requests about your data: <Ph value={SITE.email} />
      </p>

      <Link to="/" className="mt-12 inline-block text-ember-300 underline underline-offset-4 hover:text-ember-400">
        Back to the site
      </Link>
      <LicenseLine className="mt-10" />
    </main>
  );
}
