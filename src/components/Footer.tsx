import { Link } from "react-router-dom";
import { SITE } from "../config/site";
import { LicenseLine } from "./LicenseLine";
import { TelLink } from "./TelLink";
import { Ph } from "./Ph";

export function Footer() {
  return (
    <footer className="px-6 sm:px-10 md:px-16 py-12 border-t border-spruce-800 text-granite-400 text-sm">
      <LicenseLine />
      <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
        <TelLink className="hover:text-ember-300" />
        <span>
          <Ph value={SITE.email} />
        </span>
        <a
          href={SITE.mainSiteUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-ember-300 underline underline-offset-4"
        >
          artisancraftcustombuilders.com
        </a>
        <Link to="/privacy" className="hover:text-ember-300 underline underline-offset-4">
          Privacy policy
        </Link>
      </div>
      <p className="mt-4">
        © {new Date().getFullYear()} {SITE.businessName}. Serving Big Bear, Lake Arrowhead, and the
        surrounding San Bernardino mountain communities.
      </p>
    </footer>
  );
}
