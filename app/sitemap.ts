import type { MetadataRoute } from "next";
import { headers } from "next/headers";
import { articles } from "@/lib/articles";
import { practices } from "@/lib/ecosystem-content";
import { BUSINESSES, businessForHost, canonicalUrl } from "@/lib/businesses";

/**
 * One sitemap per domain. Each lists only the URLs whose canonical origin is
 * that domain, so no sitemap advertises a URL that canonicalises elsewhere.
 * Unknown hosts (previews) get the main domain's list; they are noindexed.
 */
const shared = ["/", "/about", "/governance-advisory", "/build", "/case-studies", "/research", "/insights", "/contact", "/privacy"];

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const host = (await headers()).get("host") ?? "";
  const brand = businessForHost(host) ?? "global";
  const origin = BUSINESSES[brand].canonicalOrigin;

  const paths = [
    ...shared,
    ...Object.values(practices).flatMap((p) => [p.href, ...p.sections.map((s) => `${p.href}/${s.id}`)]),
    ...articles.map((a) => `/insights/${a.slug}`),
  ];
  const lastModified = new Map(articles.map((a) => [`/insights/${a.slug}`, new Date(a.date)]));

  return paths
    .map((path) => ({ path, url: canonicalUrl(path) }))
    .filter(({ url }) => url.startsWith(origin + "/") || url === origin)
    .map(({ path, url }) => ({
      url,
      lastModified: lastModified.get(path),
      changeFrequency: path.startsWith("/insights/") ? ("yearly" as const) : ("monthly" as const),
      priority: url === origin + "/" ? 1 : path.startsWith("/insights/") ? 0.5 : 0.7,
    }));
}
