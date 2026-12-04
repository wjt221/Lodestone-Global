/**
 * The authoritative registry of the four Lodestone businesses.
 *
 * Everything that varies by business -- name, stage, accent, domain, canonical
 * origin, primary call to action, inquiry routing and the navigation dropdown --
 * is defined here once. The header, footer, ecosystem component, middleware,
 * sitemap, robots and canonical tags all read from this file, so the four
 * domains cannot drift apart.
 *
 * Domain architecture (see docs/DOMAINS_AND_SEO.md):
 * - Every domain serves this one application, so a visitor can explore any
 *   business without leaving the domain they arrived on.
 * - Each business's pages have exactly one canonical origin. Copies served on
 *   another domain point their canonical tag there and are left out of that
 *   domain's sitemap.
 */

export type BusinessId = "global" | "e3" | "capital" | "lfa";

export type NavLink = { label: string; href: string; note?: string };
export type NavGroup = { title: string; links: NavLink[] };

export type Business = {
  id: BusinessId;
  name: string;
  /** Ecosystem role. */
  stage: "Govern" | "Scale" | "Compound" | "Steward";
  /** One line describing what the business does, in plain language. */
  role: string;
  /** Path of the business home inside this application. */
  basePath: string;
  /** Preferred indexable origin for this business's pages (no trailing slash). */
  canonicalOrigin: string;
  /** Hostnames that should land on this business's home. */
  hosts: string[];
  logo: { src: string; width: number; height: number; onDark: "native" | "invert" };
  accent: string;
  accentSoft: string;
  /** The one primary call to action used on this business's pages. */
  cta: { label: string; href: string };
  /** Navigation dropdown, identical on every domain. */
  nav: NavGroup[];
};

export const BUSINESSES: Record<BusinessId, Business> = {
  global: {
    id: "global",
    name: "Lodestone Global",
    stage: "Govern",
    role: "Builds and develops high-performing boards for private and family-owned companies.",
    basePath: "/lodestone-global",
    canonicalOrigin: "https://www.lodestoneglobal.com",
    hosts: ["lodestoneglobal.com", "www.lodestoneglobal.com"],
    logo: { src: "/logo/lodestone-global-horizontal-white.png", width: 320, height: 107, onDark: "native" },
    accent: "#2F5F86",
    accentSoft: "#9DC0DD",
    cta: { label: "Discuss your board", href: "/contact?business=global" },
    nav: [
      {
        title: "Board advisory",
        links: [
          { label: "Build your board", href: "/build", note: "The five-stage formation process" },
          { label: "Board services", href: "/governance-advisory", note: "Formation, optimization, facilitation" },
          { label: "Client results", href: "/case-studies" },
        ],
      },
      {
        title: "Research & insight",
        links: [
          { label: "Board Compensation Survey", href: "/research", note: "Reports, benchmarking and licensing" },
          { label: "Insights", href: "/insights" },
        ],
      },
      {
        title: "Firm",
        links: [
          { label: "About Lodestone", href: "/about" },
          { label: "Our people", href: "/about#team" },
        ],
      },
    ],
  },
  e3: {
    id: "e3",
    name: "E3 Scale Network",
    stage: "Scale",
    role: "Operating partners, specialist expertise and a selective community that help entrepreneurs increase enterprise value.",
    basePath: "/e3-scale-network",
    canonicalOrigin: "https://www.e3scale.com",
    hosts: ["e3scale.com", "www.e3scale.com"],
    logo: { src: "/logo/e3-icon-navy.png", width: 700, height: 497, onDark: "invert" },
    accent: "#24675F",
    accentSoft: "#8FCFC4",
    cta: { label: "Explore E3 membership", href: "/e3-scale-network/membership#inquire" },
    nav: [
      {
        title: "How E3 works",
        links: [
          { label: "The E3 model", href: "/e3-scale-network/approach", note: "Envision, Execute, Expand" },
          { label: "Operating Partners", href: "/e3-scale-network/operating-partners", note: "Lead, Strategic and Delivery roles" },
          { label: "Functional expertise", href: "/e3-scale-network/functional-expertise" },
          { label: "E3 Compass", href: "/e3-scale-network/compass" },
        ],
      },
      {
        title: "Partner with E3",
        links: [
          { label: "Membership", href: "/e3-scale-network/membership", note: "For founders and family owners" },
          { label: "Institutional partnerships", href: "/e3-scale-network/institutional-partnerships", note: "For PE sponsors and family offices" },
          { label: "Member community & academy", href: "/e3-scale-network/network" },
        ],
      },
      {
        title: "Firm",
        links: [
          { label: "About Lodestone", href: "/about" },
          { label: "Our people", href: "/about#team" },
        ],
      },
    ],
  },
  capital: {
    id: "capital",
    name: "Lodestone Capital",
    stage: "Compound",
    role: "Invests in private businesses and real assets, with the governance and operating capabilities of the Lodestone ecosystem.",
    basePath: "/lodestone-capital",
    canonicalOrigin: "https://capital.lodestoneglobal.com",
    hosts: ["capital.lodestoneglobal.com"],
    logo: { src: "/logo/lodestone-capital-horizontal-navy.png", width: 1000, height: 383, onDark: "invert" },
    accent: "#7A5A32",
    accentSoft: "#D9B98A",
    cta: { label: "Discuss an investment opportunity", href: "/contact?business=capital" },
    nav: [
      {
        title: "Investing",
        links: [
          { label: "Investment philosophy", href: "/lodestone-capital/philosophy" },
          { label: "Investment strategies", href: "/lodestone-capital/strategies" },
          { label: "Selected transactions", href: "/lodestone-capital/announcements" },
        ],
      },
      {
        title: "Work with us",
        links: [
          { label: "Business owners seeking capital", href: "/contact?business=capital&audience=owner" },
          { label: "Intermediaries presenting opportunities", href: "/contact?business=capital&audience=intermediary" },
          { label: "Prospective investment partners", href: "/contact?business=capital&audience=investor" },
        ],
      },
      {
        title: "Firm",
        links: [
          { label: "About Lodestone", href: "/about" },
          { label: "Our people", href: "/about#team" },
        ],
      },
    ],
  },
  lfa: {
    id: "lfa",
    name: "Lodestone Family Advisors",
    stage: "Steward",
    role: "An SEC-registered investment adviser serving as a dedicated investment office for entrepreneurial families.",
    basePath: "/family-advisors",
    canonicalOrigin: "https://www.lodestonefamilyadvisors.com",
    hosts: ["lodestonefamilyadvisors.com", "www.lodestonefamilyadvisors.com"],
    logo: { src: "/logo/lodestone-family-advisors-vertical-navy.png", width: 900, height: 446, onDark: "invert" },
    accent: "#3F5A47",
    accentSoft: "#AFCBB5",
    cta: { label: "Arrange a private conversation", href: "/contact?business=lfa" },
    nav: [
      {
        title: "Investment office",
        links: [
          { label: "Outsourced investment office", href: "/family-advisors/investment-office", note: "OCIO, allocation, manager oversight" },
          { label: "Private investment advisory", href: "/family-advisors/private-investments" },
          { label: "Who we serve", href: "/family-advisors/who-we-serve" },
        ],
      },
      {
        title: "Family office",
        links: [
          { label: "Family office establishment", href: "/family-advisors/family-office" },
          { label: "Trust & estate coordination", href: "/family-advisors/trust-estate" },
          { label: "Family governance", href: "/family-advisors/family-governance" },
          { label: "How we begin", href: "/family-advisors/how-we-work" },
        ],
      },
      {
        title: "Firm",
        links: [
          { label: "About Lodestone", href: "/about" },
          { label: "Our people", href: "/about#team" },
          { label: "Regulatory disclosures", href: "/family-advisors#disclosures" },
        ],
      },
    ],
  },
};

export const BUSINESS_ORDER: BusinessId[] = ["global", "e3", "capital", "lfa"];
export const businessList = BUSINESS_ORDER.map((id) => BUSINESSES[id]);

/** Shared routes that belong to the whole ecosystem and canonicalise to the main domain. */
export const SHARED_ORIGIN = BUSINESSES.global.canonicalOrigin;

/**
 * Which business a path belongs to. Used to brand the header, pick the footer
 * logo, choose the default inquiry routing and decide canonical origins.
 */
export function businessForPath(pathname: string): BusinessId | null {
  for (const id of ["e3", "capital", "lfa"] as const) {
    const base = BUSINESSES[id].basePath;
    if (pathname === base || pathname.startsWith(base + "/")) return id;
  }
  const globalPaths = ["/", "/lodestone-global", "/build", "/governance-advisory", "/case-studies", "/research", "/insights"];
  if (globalPaths.some((p) => pathname === p || (p !== "/" && pathname.startsWith(p + "/")))) return "global";
  return null;
}

/** The business a hostname belongs to, or null for preview and unknown hosts. */
export function businessForHost(host: string): BusinessId | null {
  const h = host.toLowerCase().split(":")[0];
  for (const b of businessList) if (b.hosts.includes(h)) return b.id;
  return null;
}

/**
 * The canonical absolute URL for an in-app path.
 *
 * Business pages canonicalise to their business's origin, with the business's
 * base path removed (e3scale.com/approach, not e3scale.com/e3-scale-network/approach).
 * The Lodestone Global home lives at the root of lodestoneglobal.com.
 * Everything else (about, contact, research, insights) is shared and
 * canonicalises to the main domain.
 */
export function canonicalUrl(path: string): string {
  const clean = path.split(/[?#]/)[0] || "/";
  const id = businessForPath(clean);
  if (id && id !== "global") {
    const b = BUSINESSES[id];
    const rest = clean.slice(b.basePath.length) || "/";
    return b.canonicalOrigin + rest;
  }
  if (clean === "/lodestone-global") return SHARED_ORIGIN + "/";
  return SHARED_ORIGIN + clean;
}
