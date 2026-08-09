/**
 * Per-route document metadata. Without this every route serves the
 * homepage's title, description and canonical URL, because the whole site is
 * one static index.html — the canonical tag in particular would tell search
 * engines that /privacy *is* the homepage.
 */
const ORIGIN = "https://bigbearsolariums.com";

type RouteMeta = {
  title: string;
  description: string;
  canonical: string;
  /** Conversion and utility pages should not compete in search results. */
  noindex?: boolean;
};

const DEFAULT_META: RouteMeta = {
  title:
    "Four-season solariums for Big Bear & Lake Arrowhead | Artisan Craft Custom Builders",
  description:
    "Engineered four-season glass rooms for mountain homes in Big Bear and Lake Arrowhead. Snow-load engineering, county permits, and construction — handled by one local design-build team. Book a free feasibility consult.",
  canonical: `${ORIGIN}/`,
};

const ROUTES: Record<string, RouteMeta> = {
  "/": DEFAULT_META,
  "/thank-you": {
    title: "Request received | Artisan Craft Custom Builders",
    description: "Your feasibility consult request has been received.",
    canonical: `${ORIGIN}/thank-you`,
    noindex: true,
  },
  "/privacy": {
    title: "Privacy policy | Artisan Craft Custom Builders",
    description:
      "How Artisan Craft Custom Builders collects and uses information submitted through bigbearsolariums.com.",
    canonical: `${ORIGIN}/privacy`,
  },
};

function setMetaByName(name: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute("name", name);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

/** The GitHub Pages proposal build is a public URL carrying the client's real
 *  name, licence number and an unconfirmed price. Nothing on it may be
 *  indexed, or a real prospect could find staging pricing. */
const IS_STAGING = import.meta.env.VITE_STAGING === "true";

export function applyRouteMeta(pathname: string): void {
  const meta = ROUTES[pathname] ?? DEFAULT_META;

  document.title = meta.title;
  setMetaByName("description", meta.description);

  const canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (canonical) canonical.href = meta.canonical;

  const robots = document.head.querySelector<HTMLMetaElement>('meta[name="robots"]');
  if (IS_STAGING) {
    setMetaByName("robots", "noindex, nofollow");
  } else if (meta.noindex) {
    setMetaByName("robots", "noindex, follow");
  } else if (robots) {
    robots.remove();
  }
}
