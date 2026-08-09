# bigbearsolariums.com

Single-purpose campaign landing site for **Artisan Craft Custom Builders** — engineered
four-season solariums for Big Bear / Lake Arrowhead. Built for geofenced Meta ad traffic
(~90% mobile). One conversion goal: a booked, address-qualified feasibility consultation.

Stack: Vite + React + TypeScript + Tailwind CSS v4. Static build, no backend.
Forms: Web3Forms. Tracking: Meta Pixel + UTM/fbclid capture.

Two deploy targets, both in [DEPLOY.md](DEPLOY.md):

- **Proposal preview** for Anthony — GitHub Pages, auto-deployed on push to `main`.
  Served from `/bigbearsolarium/` and **blocked from search indexing**, because it is a
  public URL carrying a real license number and an unconfirmed price.
- **Production** — Cloudflare Pages at `bigbearsolariums.com`, for live ad traffic.

## Commands

```bash
npm install       # install dependencies
npm run dev       # dev server at http://localhost:5173
npm run build     # typecheck + production build to dist/
npm run preview   # serve the production build locally
```

## 🚨 LAUNCH-BLOCKING CHECKLIST

The site **must not go live** until every item below is resolved. Each placeholder renders
as an unmissable yellow flag in the UI; replacing the value in
[src/config/site.ts](src/config/site.ts) clears the flag automatically.

| # | Item | Where to fix | Status |
|---|------|-------------|--------|
| 1 | CSLB license `1101551` — **resolved.** Stated in the project brief and confirmed on the company's own site, buildmysolarium.com. Verify once with Anthony. | `src/config/site.ts` → `cslbLicense` | ✅ |
| 2 | `[PLACEHOLDER-PHONE]` — **campaign tracking** number. Must be a distinct number, not the main line (`909.567.6488`), or call attribution is lost. If you skip call tracking, use the main line and say so. | `src/config/site.ts` → `phone` | ❌ |
| 3 | `accbhomebuilt@gmail.com` — **resolved** from the company's published contact address. Swap if a campaign-specific inbox is preferred. | `src/config/site.ts` → `email` | ✅ |
| 4 | `[PLACEHOLDER-FORM-KEY]` — Web3Forms access key (form is stubbed to console until set) | `src/config/site.ts` → `formAccessKey` | ❌ |
| 5 | `[PLACEHOLDER-PIXEL-ID]` — Meta Pixel ID (events are console stubs until set) | `src/config/site.ts` → `metaPixelId` | ❌ |
| 6 | `[CONFIRM-PRICE]` — confirm the $65K Vista anchor price with Anthony, then set `vistaPriceConfirmed: true` | `src/config/site.ts` | ❌ |
| 7 | `[PLACEHOLDER-HERO-IMG]` — hero render: snow falling, night, warm glowing glass room. **Interim SVG artwork is in place** so the page presents well; swap for the real render. See **Adding the hero image** below — it becomes the LCP element. | `src/components/Hero.tsx` | ⚠️ interim |
| 8 | `[PLACEHOLDER-RENDER-IMG]` — Signature tier timber-frame render. **Interim SVG artwork is in place**; swap for the real render. | `src/components/Tiers.tsx` | ⚠️ interim |
| 9 | `[PLACEHOLDER-OWNER-PHOTO]` — photo of Anthony | `src/components/About.tsx` | ❌ |
| 10 | **Craftsmanship photos** — 3–6 REAL Artisan Craft project photos with location captions. Stock/AI imagery prohibited in this section. | `src/components/Craftsmanship.tsx` → `REAL_PHOTOS` | ❌ |
| 11 | Anthony approves the first-person bio copy in the About section | `src/components/About.tsx` | ❌ |

## Compliance rules baked into this build

- CSLB license line renders in the footer, the hero CTA block, the form CTA block, and
  the About section (`LicenseLine` component).
- All concept imagery slots carry a persistent "Design concept" caption. Real photography
  is confined to the Craftsmanship section, which refuses to render stock.
- No permit-avoidance language. Verify after any copy edit:
  `grep -ri "no permit\|without a permit\|permit-free" src/`
- No testimonials/review counts/press logos — none exist, so the sections are omitted.
- Privacy policy at `/privacy` covers form data, Meta Pixel, attribution, CCPA.

## Concept artwork

Two scenes in `src/components/art/` are hand-drawn SVG, not raster renders:
`SolariumScene` (hero) and `TimberFrameScene` (Signature tier card). They exist so the
page presents well to the client before real renders arrive, and they cost no network
request — which is why LCP stayed at 2.0s after adding them.

Both are labeled "Design concept" per the compliance rules and both still carry their
launch-blocking placeholder flags. They are deliberately illustrative rather than
photorealistic: an architectural drawing reads honestly as a concept, where a fake
photo would not. Delete the component and follow the steps below when the real render
lands.

Note: the artwork's width is set with an inline `style`, not a Tailwind arbitrary value.
`w-[min(560px,76vw)]` does not survive class generation — the comma breaks it and the
element collapses to zero width.

## Adding the hero image

The hero currently paints a CSS blue-hour gradient with a warm glow behind an SVG
treeline, so the page has no image request and the LCP element is the H1 (2.0s). When the
real render arrives it becomes the LCP element, so it must be added carefully:

1. Export WebP (and optionally AVIF) at ~1600px wide, plus a ~800px variant for phones.
2. Put it in `public/hero/`, and in `index.html` add
   `<link rel="preload" as="image" href="/hero/hero-800.webp" fetchpriority="high" media="(max-width: 800px)">`
   (plus a desktop variant).
3. In `Hero.tsx`, replace the gradient `div` with an `<img>` carrying explicit `width`
   and `height`, `fetchPriority="high"`, `loading="eager"`, `decoding="async"`, and
   `className="absolute inset-0 h-full w-full object-cover"`. Keep the treeline, the
   snowfall, and the "Design concept" caption.
4. Re-run the Lighthouse check below. Budget: LCP < 2.5s, performance ≥ 90.

## Performance & accessibility

Verified against the production build (`npm run build`, served by `vite preview`) using
Lighthouse 12 mobile:

| Metric | Result | Target |
|--------|--------|--------|
| Performance | 99 | ≥ 90 |
| Accessibility | 100 | ≥ 95 |
| SEO | 100 | ≥ 95 |
| Best practices | 100 | — |
| LCP | 2.0s | < 2.5s |
| CLS | 0 | — |

Re-run it after any content change:

```bash
npm run build && npx vite preview --port 4173
```

```bash
npx lighthouse http://localhost:4173/ --only-categories=performance,accessibility,seo,best-practices --chrome-flags="--headless=new" --view
```

Fonts are self-hosted WebP-era woff2 with `font-display: swap`, and `index.html` declares
metric-matched fallback faces (`size-adjust` / `ascent-override`). Those ratios were
measured against the real font files — if you swap a font, re-measure them or the hero
copy will rewrap on swap and CLS will regress.

## Tracking behavior

- `PageView` fires on load and on route change; `Lead` fires exactly once on successful
  form submit (then redirect to `/thank-you` — use that URL as the ad conversion event);
  `Contact` fires on any tel: tap.
- `utm_source/medium/campaign/content` + `fbclid` are captured from the landing URL into
  sessionStorage and submitted as hidden form fields, plus a `page_variant` field (`?v=`).
- With placeholder Pixel/form keys, all events and submissions are logged to the console
  instead — the full flow is testable before credentials exist.
- The form carries a hidden `botcheck` honeypot. Web3Forms discards any submission where
  it is filled, and the client skips the network call and the `Lead` event entirely. This
  matters more than ordinary spam hygiene: a bot submission that fired `Lead` would teach
  Meta to optimize toward bots, which is the one metric this site exists to protect.

## Routing and metadata

The whole site is one static `index.html`, so per-route title, description, canonical URL
and robots directives are applied in `src/lib/routeMeta.ts` on every navigation. Without
it each route inherits the homepage's canonical tag, which tells search engines `/privacy`
*is* the homepage. `/thank-you` is `noindex, follow` — it is a conversion URL, not a
landing page. Add new routes to the `ROUTES` map when you add them.
