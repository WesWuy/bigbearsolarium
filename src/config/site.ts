/**
 * Single source of truth for launch-blocking values.
 * Replace each [PLACEHOLDER-*] / [CONFIRM-*] string with the real value;
 * the yellow flags in the UI disappear automatically once a value no
 * longer looks like a placeholder. README.md lists all of them.
 */
export const SITE = {
  businessName: "Artisan Craft Custom Builders",
  /* Confirmed twice: stated in the project brief ("Lic#1101551") and
     published on the company's own site, buildmysolarium.com. */
  cslbLicense: "1101551",
  /* Campaign tracking number still needed — this must NOT be the main line,
     or call attribution for the Meta campaign is lost. Main line for
     reference: 909.567.6488 */
  phone: "[PLACEHOLDER-PHONE]",
  /* Published contact address on buildmysolarium.com. */
  email: "accbhomebuilt@gmail.com",
  formAccessKey: "[PLACEHOLDER-FORM-KEY]",
  metaPixelId: "[PLACEHOLDER-PIXEL-ID]",
  mainSiteUrl: "https://artisancraftcustombuilders.com",
  domain: "bigbearsolariums.com",
  /* Price anchors — Vista price must be confirmed with the owner before launch. */
  vistaPriceConfirmed: false, // flip to true once Anthony confirms $65K
  vistaPrice: "$65,000",
  signaturePrice: "$130,000",
} as const;

export function isPlaceholder(value: string): boolean {
  return value.includes("[PLACEHOLDER") || value.includes("[CONFIRM");
}

export function telHref(): string {
  return isPlaceholder(SITE.phone) ? "#" : `tel:${SITE.phone.replace(/[^+\d]/g, "")}`;
}
