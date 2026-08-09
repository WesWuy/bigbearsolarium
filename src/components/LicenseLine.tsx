import { SITE } from "../config/site";
import { Ph } from "./Ph";

/** CSLB disclosure — required by B&P §7030.5 in the footer and adjacent
 *  to the primary CTA. Do not remove. */
export function LicenseLine({ className = "" }: { className?: string }) {
  return (
    <p className={`text-sm text-granite-400 ${className}`}>
      {SITE.businessName} · CSLB Lic. #<Ph value={SITE.cslbLicense} />
    </p>
  );
}
