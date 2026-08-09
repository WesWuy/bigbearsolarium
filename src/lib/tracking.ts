import { SITE, isPlaceholder } from "../config/site";

declare global {
  interface Window {
    fbq?: ((...args: unknown[]) => void) & { queue?: unknown[]; loaded?: boolean };
    _fbq?: unknown;
  }
}

const ATTRIBUTION_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "fbclid"] as const;
const STORAGE_PREFIX = "bbs_attr_";

let pixelReady = false;
let leadFired = false;

/** Read attribution params from the URL once and persist them in
 *  sessionStorage so they survive in-site navigation. */
export function captureAttribution(): void {
  const params = new URLSearchParams(window.location.search);
  for (const key of ATTRIBUTION_KEYS) {
    const value = params.get(key);
    if (value) {
      try {
        sessionStorage.setItem(STORAGE_PREFIX + key, value);
      } catch {
        /* sessionStorage unavailable (private mode edge case) — attribution degrades gracefully */
      }
    }
  }
}

export function getAttribution(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const key of ATTRIBUTION_KEYS) {
    try {
      const value = sessionStorage.getItem(STORAGE_PREFIX + key);
      if (value) out[key] = value;
    } catch {
      /* ignore */
    }
  }
  return out;
}

export function getPageVariant(): string {
  const fromUrl = new URLSearchParams(window.location.search).get("v");
  if (fromUrl) {
    try {
      sessionStorage.setItem(STORAGE_PREFIX + "variant", fromUrl);
    } catch {
      /* ignore */
    }
    return fromUrl;
  }
  try {
    return sessionStorage.getItem(STORAGE_PREFIX + "variant") ?? "a";
  } catch {
    return "a";
  }
}

/** Meta Pixel bootstrap. With a placeholder ID the pixel becomes a
 *  console-logging stub so the whole event flow is testable pre-launch. */
export function initPixel(): void {
  if (pixelReady) return;
  pixelReady = true;

  if (isPlaceholder(SITE.metaPixelId)) {
    console.warn(
      "%c[LAUNCH BLOCKER] Meta Pixel ID is a placeholder — events are stubbed to console only.",
      "background:#ffe24a;color:#14100a;font-weight:bold;padding:2px 6px;"
    );
    window.fbq = (...args: unknown[]) => console.info("[pixel stub]", ...args);
    return;
  }

  /* Standard Meta Pixel loader */
  const w = window;
  if (w.fbq) return;
  const fbq: NonNullable<Window["fbq"]> = (...args: unknown[]) => {
    fbq.queue!.push(args);
  };
  fbq.queue = [];
  fbq.loaded = true;
  w.fbq = fbq;
  w._fbq = fbq;
  const script = document.createElement("script");
  script.async = true;
  script.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(script);
  w.fbq("init", SITE.metaPixelId);
}

export function trackPageView(): void {
  window.fbq?.("track", "PageView");
}

/** Lead fires exactly once per session, on successful form submit. */
export function trackLead(): void {
  if (leadFired) return;
  leadFired = true;
  window.fbq?.("track", "Lead");
}

/** Contact fires on tel: link taps. */
export function trackContact(): void {
  window.fbq?.("track", "Contact");
}
