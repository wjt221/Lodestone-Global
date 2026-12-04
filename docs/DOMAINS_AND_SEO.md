# Domains, canonical URLs and indexing

One Next.js app serves every Lodestone domain. The business registry in
`lib/businesses.ts` is the single source for names, base paths, hostnames,
canonical origins, logos, CTAs and navigation.

| Business | Domain (canonical origin) | App base path |
|---|---|---|
| Lodestone Global | https://www.lodestoneglobal.com | `/` (also `/lodestone-global`) |
| E3 Scale Network | https://www.e3scale.com | `/e3-scale-network` |
| Lodestone Capital | https://capital.lodestoneglobal.com | `/lodestone-capital` |
| Lodestone Family Advisors | https://www.lodestonefamilyadvisors.com | `/family-advisors` |

## Routing (middleware.ts)

- On a business domain, `/` and that business's section slugs
  (`/approach`, `/membership`, ...) are rewritten to its base path.
- The prefixed form on its own domain (`e3scale.com/e3-scale-network/approach`)
  is 308-redirected to the clean URL (`e3scale.com/approach`). Internal links
  use the prefixed form so they work on every domain; on the business's own
  domain the client router follows the redirect and shows the clean URL
  (verified in a browser).
- On lodestoneglobal.com, `/lodestone-global` is 308-redirected to `/`.
- Everything else is served on whichever domain the visitor is on. A visitor on
  e3scale.com who opens Lodestone Capital, About or Contact stays on
  e3scale.com; the page's canonical tag points to its one canonical origin.
- Legacy Wix paths are redirected in `next.config.js` (`redirects()`).

## Canonical URLs

`canonicalUrl(path)` in `lib/businesses.ts`:

- Business pages: business origin, base path removed
  (`/e3-scale-network/approach` -> `https://www.e3scale.com/approach`).
- Lodestone Global home: `https://www.lodestoneglobal.com/`.
- Shared pages (About, Contact, Research, Insights, Build, Case studies,
  Privacy): `https://www.lodestoneglobal.com<path>`.

The root layout sets no canonical, so no page inherits the home page's.
Each page declares its own.

## Sitemaps and robots

- `app/sitemap.ts` is per host: each domain lists only URLs whose canonical
  origin is that domain.
- `app/robots.ts` is per host: it disallows everything unless indexing is
  enabled and the host is an approved production hostname, and always blocks
  `/api/`, `/downloads/` and PDFs.

## Keeping previews out of search

Indexing requires both `VERCEL_ENV=production` and `LODESTONE_INDEXING=enabled`.

- When not enabled, every page carries `<meta name="robots" content="noindex, nofollow">`
  (`ROBOTS` in `lib/site.ts`) and every response carries
  `X-Robots-Tag: noindex, nofollow` (middleware).
- Even when enabled, any host that is not listed in the registry
  (preview.lodestoneglobal.com, *.vercel.app) receives `X-Robots-Tag: noindex`
  and a disallow-all robots.txt.

Cutover checklist: attach the four domains in Vercel, confirm redirects and
canonicals on each, then set `LODESTONE_INDEXING=enabled` for Production only.

## Open Graph

`app/opengraph-image.tsx` and one per business segment generate a typographic
sharing card (no photography) from the registry.
