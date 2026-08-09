# Deployment

Two targets, deliberately different:

| Target | URL | Purpose |
|--------|-----|---------|
| GitHub Pages | `https://weswuy.github.io/bigbearsolarium/` | Proposal preview for Anthony. **Indexing blocked.** |
| Cloudflare Pages | `https://bigbearsolariums.com` | Production, for live ad traffic |

---

# A. Proposal preview on GitHub Pages

Pushing to `main` runs `.github/workflows/deploy-pages.yml`, which builds and
publishes automatically.

## One-time setup

1. Authenticate (interactive — cannot be scripted):

   ```bash
   gh auth login
   ```

2. Push the repo:

   ```bash
   git push -u origin main
   ```

3. In the repo on GitHub: **Settings → Pages → Build and deployment → Source:
   GitHub Actions**. This must be set or the workflow's deploy step fails.

The first deploy takes a couple of minutes. Subsequent pushes to `main` redeploy.

## What the workflow does differently from production

- Builds with `VITE_BASE=/bigbearsolarium/`. A project site is served from a
  subpath; without this every asset, font, and route 404s.
- Copies `index.html` to `404.html`. GitHub Pages has no rewrite rules, so a
  direct hit on `/privacy` or `/thank-you` would otherwise 404. (`public/_redirects`
  is Cloudflare-only and ignored here.)
- Builds with `VITE_STAGING=true`, which forces `noindex, nofollow` on every
  page, replaces `robots.txt` with a blanket `Disallow: /`, and drops
  `sitemap.xml`.

**Why the indexing block matters:** the preview is a public URL carrying Anthony's
real business name, real CSLB license number, and a `$65,000` price anchor that
is *not yet confirmed*. It must not be discoverable by real prospects or indexed
by Google. Do not remove those steps to "test SEO" — test SEO on production.

Note the repo is `bigbearsolarium` (singular) while the domain is
`bigbearsolariums.com` (plural). `VITE_BASE` must match the repo name exactly.

---

# B. Production: bigbearsolariums.com on Cloudflare Pages

Static site, free tier, automatic HTTPS. ~15 minutes end to end.

Production builds use the plain `npm run build` (no `VITE_BASE`, no
`VITE_STAGING`), so the site serves from the domain root and is indexable.

## 1. Create the Pages project

1. Cloudflare dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
2. Select the repository.
3. Build settings:
   - **Framework preset:** Vite
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - Node version: no override needed (project builds on Node 18+; Cloudflare's default works).
4. Click **Save and Deploy**. First build gives you a `*.pages.dev` preview URL.

The `public/_redirects` file (`/* /index.html 200`) ships with the build so `/thank-you`
and `/privacy` resolve directly — required for the ad conversion URL.

## 2. Custom domain

1. In the Pages project → **Custom domains** → **Set up a custom domain** → enter
   `bigbearsolariums.com`.
2. If the domain's DNS is **on Cloudflare** (recommended — transfer the nameservers if not),
   Cloudflare creates the record automatically. Otherwise add at your DNS host:

   | Type  | Name | Target |
   |-------|------|--------|
   | CNAME | `@` (apex — use CNAME-flattening, or Cloudflare DNS) | `<project>.pages.dev` |
   | CNAME | `www` | `<project>.pages.dev` |

3. Add `www.bigbearsolariums.com` as a second custom domain so both resolve; Cloudflare
   redirects www → apex (or set a Bulk Redirect if you prefer the reverse).
4. HTTPS certificates are issued automatically; nothing to configure.

## 3. Per-deploy checklist

- `npm run build` passes locally with no yellow `[PLACEHOLDER]` flags visible on the site
  (all launch blockers in README resolved).
- Test the form on the `*.pages.dev` preview: submit → lands on `/thank-you` → the lead
  arrives at the Web3Forms destination inbox → Pixel Helper shows one `Lead` event.
- Verify `https://bigbearsolariums.com/thank-you` loads directly (redirect rule working).
- In Meta Events Manager, confirm `PageView`, `Lead`, and `Contact` test events, then set
  the campaign's conversion event to `Lead` (or the `/thank-you` URL).

## Rollbacks

Every deployment is kept in the Pages project's **Deployments** list — click **…** →
**Rollback to this deployment** for instant revert.
