/**
 * Canonical production origin of the shared (Lodestone Global) pages. Business
 * specific origins live in lib/businesses.ts.
 */
export const SITE_URL = "https://www.lodestoneglobal.com";

export const SITE_NAME = "Lodestone Global";

/** Approved brand tagline. Preserve capitalization, hyphen and punctuation exactly. */
export const BOARD_TAGLINE = "High-Performing Board Experts.";

/**
 * Search indexing is OFF unless both are true:
 *   - this is a Vercel production deployment, and
 *   - LODESTONE_INDEXING=enabled is set (an explicit, approved cutover step).
 * Preview and development builds can therefore never be indexed by accident.
 * Middleware additionally sends `X-Robots-Tag: noindex` for any host that is
 * not one of the approved production hostnames (e.g. preview.lodestoneglobal.com
 * and *.vercel.app), even on a production deployment.
 */
export const INDEXING_ENABLED =
  process.env.VERCEL_ENV === "production" && process.env.LODESTONE_INDEXING === "enabled";

export const ROBOTS = INDEXING_ENABLED
  ? { index: true, follow: true }
  : { index: false, follow: false };
