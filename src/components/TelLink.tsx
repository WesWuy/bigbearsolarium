import type { ReactNode } from "react";
import { SITE, isPlaceholder, telHref } from "../config/site";

import { trackContact } from "../lib/tracking";
import { Ph } from "./Ph";

/** Tap-to-call link. Fires the Meta Pixel Contact event on tap. */
export function TelLink({ className = "", children }: { className?: string; children?: ReactNode }) {
  /* No aria-label: the visible text is the accessible name. An aria-label
     that doesn't contain the visible text fails WCAG 2.5.3 (label in name). */
  return (
    <a href={telHref()} onClick={trackContact} className={className}>
      {children ?? (isPlaceholder(SITE.phone) ? <Ph value={SITE.phone} /> : SITE.phone)}
    </a>
  );
}
