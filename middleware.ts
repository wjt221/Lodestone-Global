import { NextResponse, type NextRequest } from "next/server";
import { BUSINESSES, businessForHost, type BusinessId } from "@/lib/businesses";
import { practices } from "@/lib/ecosystem-content";

/**
 * One app serves every Lodestone domain (see docs/DOMAINS_AND_SEO.md).
 *
 * - Business domains (e3scale.com, capital.lodestoneglobal.com,
 *   lodestonefamilyadvisors.com) serve their business at the root: "/" and
 *   clean paths like "/approach" are rewritten to the business's base path.
 *   The prefixed form ("/e3-scale-network/approach") is redirected to the
 *   clean URL, which is also the canonical URL. Client-side navigations
 *   follow the redirect, so internal links that use the prefixed form work
 *   and end on the clean URL.
 * - On lodestoneglobal.com, "/lodestone-global" redirects to "/".
 * - Every other page (other businesses, About, Contact, Research, Insights)
 *   is served on whichever domain the visitor is on, so moving between
 *   businesses never forces a domain change. Canonical tags point each page
 *   at one origin.
 * - Any host that is not an approved production hostname, and every host
 *   while indexing is disabled, is sent X-Robots-Tag: noindex.
 */

const INDEXING = process.env.VERCEL_ENV === "production" && process.env.LODESTONE_INDEXING === "enabled";

/** Optional: make a preview host behave like one business's domain, for review. */
const FRONT_DOOR: Record<string, BusinessId> = { e3: "e3", capital: "capital", lfa: "lfa" };

/** Section slugs each business domain serves at its root, e.g. e3scale.com/approach. */
const BUSINESS_SECTIONS: Record<Exclude<BusinessId, "global">, Set<string>> = {
  e3: new Set(practices.e3.sections.map((s) => s.id)),
  capital: new Set(practices.capital.sections.map((s) => s.id)),
  lfa: new Set(practices.lfa.sections.map((s) => s.id)),
};

/** Only page reads are redirected; Next strips RSC markers before middleware, and its router follows the redirect to the clean URL. */
function isRead(req: NextRequest) {
  return req.method === "GET" || req.method === "HEAD";
}

function withRobots(res: NextResponse, indexable: boolean) {
  if (!indexable) res.headers.set("X-Robots-Tag", "noindex, nofollow");
  return res;
}

export function middleware(req: NextRequest) {
  const host = (req.headers.get("host") || req.nextUrl.hostname).toLowerCase().split(":")[0];
  const known = businessForHost(host);
  const indexable = INDEXING && known !== null;
  const brand: BusinessId | null =
    known ?? (process.env.NEXT_PUBLIC_LODESTONE_FRONT_DOOR ? FRONT_DOOR[process.env.NEXT_PUBLIC_LODESTONE_FRONT_DOOR] ?? null : null);
  const path = req.nextUrl.pathname;

  if (brand && brand !== "global") {
    const base = BUSINESSES[brand].basePath;
    // Prefixed form on the business's own domain: redirect to the clean URL.
    if ((path === base || path.startsWith(base + "/")) && isRead(req) && known) {
      const url = req.nextUrl.clone();
      url.pathname = path.slice(base.length) || "/";
      return withRobots(NextResponse.redirect(url, 308), indexable);
    }
    // Root and the business's own section slugs are served from its base path.
    const slug = path === "/" ? "" : path.slice(1);
    if (path === "/" || (!slug.includes("/") && BUSINESS_SECTIONS[brand].has(slug))) {
      const url = req.nextUrl.clone();
      url.pathname = slug ? `${base}/${slug}` : base;
      return withRobots(NextResponse.rewrite(url), indexable);
    }
  }

  if (known === "global" && path === BUSINESSES.global.basePath && isRead(req)) {
    const url = req.nextUrl.clone();
    url.pathname = "/";
    return withRobots(NextResponse.redirect(url, 308), indexable);
  }

  return withRobots(NextResponse.next(), indexable);
}

export const config = {
  // Everything except Next internals, API routes and static files.
  matcher: ["/((?!_next/|api/|.*\\.[a-zA-Z0-9]+$).*)"],
};
