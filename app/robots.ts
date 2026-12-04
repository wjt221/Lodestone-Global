import type { MetadataRoute } from "next";
import { headers } from "next/headers";
import { BUSINESSES, businessForHost } from "@/lib/businesses";
import { INDEXING_ENABLED } from "@/lib/site";

/**
 * Crawler policy, per host.
 *
 * Indexing is allowed only on approved production hostnames and only once
 * indexing is enabled (lib/site.ts). Everywhere else, including previews and
 * *.vercel.app, every crawler is disallowed.
 *
 * When indexing is on, reputable AI and answer-engine crawlers are allowed so
 * the firm can be cited, but no crawler may fetch report downloads, API
 * routes or PDFs.
 */
const PROTECTED = ["/downloads/", "/api/", "/*.pdf$"];
const AI_AGENTS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-Web",
  "anthropic-ai",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
];

export const dynamic = "force-dynamic";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const host = (await headers()).get("host") ?? "";
  const brand = businessForHost(host);
  if (!INDEXING_ENABLED || !brand) {
    return { rules: [{ userAgent: "*", disallow: "/" }] };
  }
  const origin = BUSINESSES[brand].canonicalOrigin;
  return {
    rules: [
      { userAgent: AI_AGENTS, allow: "/", disallow: PROTECTED },
      { userAgent: "*", allow: "/", disallow: PROTECTED },
    ],
    sitemap: `${origin}/sitemap.xml`,
    host: origin,
  };
}
