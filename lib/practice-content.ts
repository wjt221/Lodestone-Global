/**
 * Page-level content for the E3, Lodestone Capital and Family Advisors homes
 * that is not a navigable section (those live in lib/ecosystem-content.ts).
 *
 * Compliance notes
 * - E3 economics: describe the mechanism only. Participation terms (valuation
 *   baseline, hurdle, exercise conditions, vesting) are set in each member's
 *   agreement; never publish a universal percentage or formula.
 * - Capital strategy status: `status` is shown only when confirmed. Until then
 *   it is null and no status is displayed.
 * - LFA figures are explicitly hypothetical.
 * All public investment and advisory statements require compliance review
 * before production publication.
 */

/* ------------------------------------------------------------------ E3 */

export const e3Capabilities = [
  { name: "Operating partners", body: "Senior operators who have built, scaled or turned around significant companies, working alongside the CEO." },
  { name: "Functional expertise", body: "Specialists in pricing, procurement, finance, people, technology and M&A, engaged when a specific problem calls for them." },
  { name: "A selective community", body: "Owners chosen for the quality of their business and character, learning from each other in confidential forums." },
  { name: "E3 Compass", body: "Our value creation intelligence platform, keeping the thesis, priorities, commitments and evidence in one place." },
];

export const e3ModelSteps = [
  { step: "Establish a value creation thesis", body: "Where can enterprise value come from, what is holding it back, and which economic levers matter most? We agree a baseline and an ambition with the owner." },
  { step: "Identify the highest-value opportunities and constraints", body: "Separate symptoms from causes. Rank opportunities by their effect on enterprise value and the effort they demand." },
  { step: "Build a focused 100-day plan", body: "A small number of priorities, each with an owner, milestones and the decisions required, rather than a long list of initiatives." },
  { step: "Install an execution and accountability rhythm", body: "Regular operating reviews with the Lead Operating Partner. Commitments and evidence are tracked in E3 Compass." },
  { step: "Engage the right expertise", body: "Bring in Strategic and Delivery Operating Partners for the specific problems that need them, for as long as they need them." },
  { step: "Measure progress against enterprise value", body: "Track progress against the agreed business and enterprise-value objectives, and revise the thesis as evidence changes." },
];

export const e3Phases = [
  { name: "Envision", months: "First 100 days", body: "Value creation thesis, baseline, priorities and the 100-day plan." },
  { name: "Execute", months: "Ongoing", body: "Operating rhythm, specialist expertise and management development." },
  { name: "Expand", months: "As the business matures", body: "Repeatable systems, a stronger leadership bench and new opportunities for the owner." },
];

export const e3Roles = [
  {
    name: "Lead Operating Partner",
    oneLine: "Your senior counterpart",
    body: "A dedicated senior operator who learns the business in depth, challenges assumptions, coaches the CEO and keeps attention on the highest-value priorities.",
    when: "Throughout the membership",
    not: "Not an interim executive. Management keeps responsibility for running the company.",
  },
  {
    name: "Strategic Operating Partners",
    oneLine: "Specialist judgment for pivotal decisions",
    body: "Experienced functional leaders who bring deep expertise to specific decisions: pricing, organisation design, acquisitions, capital allocation.",
    when: "Engaged for a defined decision or problem",
    not: "Not a standing committee. They join when the thesis calls for them.",
  },
  {
    name: "Delivery Operating Partners",
    oneLine: "Hands-on implementation capacity",
    body: "Practitioners who work with your team to implement a defined initiative and build the capability to sustain it.",
    when: "For the duration of an initiative",
    not: "Not open-ended consulting. Each initiative has a scope, owner and end point.",
  },
];

export const e3Audiences = [
  {
    id: "founder",
    name: "Founder-led and family-owned businesses",
    body: "Membership for owners who want to increase enterprise value, strengthen their management team and step back from day-to-day operations.",
    href: "/e3-scale-network/membership#inquire",
    action: "Explore membership",
  },
  {
    id: "portfolio",
    name: "Private equity-backed portfolio companies",
    body: "Operating partners and specialist expertise placed in portfolio companies, aligned with the sponsor's value creation plan and management incentive arrangements where agreed.",
    href: "/e3-scale-network/institutional-partnerships",
    action: "How portfolio engagements work",
  },
  {
    id: "institution",
    name: "Institutional investment partners",
    body: "For private equity firms, independent sponsors and family offices: governance and operating capability across a portfolio and support in diligence and underwriting.",
    href: "/e3-scale-network/institutional-partnerships",
    action: "Institutional partnerships",
  },
  {
    id: "operator",
    name: "Prospective operating partners",
    body: "Accomplished operators and functional leaders who want to help other entrepreneurs succeed and share in the value they help create.",
    href: "/contact?business=e3&audience=operator",
    action: "Introduce yourself",
  },
];

export const e3Economics = {
  title: "Economics aligned with the value we help create",
  body: [
    "E3 is not paid primarily for advice. Membership fees are set to cover the cost of delivering the operating partnership. E3's meaningful upside comes from a participation in the increase in enterprise value, so E3 does well only if the owner does.",
    "The mechanics are agreed with each member and documented in the membership agreement. They typically address how the starting valuation is set, the hurdle that must be cleared before E3 participates, how and when any participation can be exercised, and what happens on a sale or other liquidity event.",
  ],
  terms: [
    { term: "Valuation baseline", body: "Enterprise value at the start of the membership, agreed using an independent or mutually accepted method." },
    { term: "Hurdle", body: "The level of value creation the business must reach before E3's participation applies." },
    { term: "Participation", body: "E3's share of value created above the hurdle, as set out in the member's agreement. There is no standard percentage." },
    { term: "Exercise and liquidity", body: "When and how participation can be realised, including on a sale, recapitalisation or other liquidity event." },
  ],
  disclaimer:
    "Illustrative description of how E3 economics are structured. Terms vary by member and are governed solely by the definitive agreement. Value creation is an objective, not a guarantee.",
  objective:
    "Our objective is to help members materially increase enterprise value over a 36-month horizon. It is an ambition we plan and measure against, not a promised outcome.",
};

/* ------------------------------------------------------------- Capital */

export const capitalDifferentiators = [
  { name: "Proprietary relationships with business owners", body: "Board formation and operating work put us in long-term relationships with owners, often well before they consider a transaction." },
  { name: "Deep understanding of operating businesses", body: "Our underwriting draws on people who have run companies, not only analysed them." },
  { name: "Established governance capability", body: "Lodestone Global can form or strengthen the board of a company we invest in, so oversight is in place from day one." },
  { name: "Access to experienced operating partners", body: "E3 operating partners and specialists can support management after investment, where the company wants that support." },
  { name: "Disciplined investment underwriting", body: "Each opportunity is assessed on its fundamentals, downside, structure and fit with the relevant mandate, and reviewed by an investment committee." },
  { name: "A long-term ownership perspective", body: "A predominantly family-office investor base allows us to consider longer horizons, subject to each vehicle's terms." },
];

/** How the three operating businesses contribute at each stage of an investment. Empty string = no role. */
export const capitalProcess = {
  stages: ["Origination", "Underwriting", "Structuring", "Ownership"],
  lanes: [
    {
      business: "global" as const,
      cells: [
        "Long-standing relationships with owners formed through board work",
        "Assessment of governance, oversight and management",
        "",
        "Board formation or strengthening, where the company wants it",
      ],
    },
    {
      business: "e3" as const,
      cells: [
        "Familiarity with operating companies and their management",
        "Operating partners test the value creation plan",
        "",
        "Operating partners and specialists, where the company wants them",
      ],
    },
    {
      business: "capital" as const,
      cells: [
        "Network, intermediary and owner-sourced opportunities",
        "Investment analysis, downside case and committee review",
        "Terms and capital structure designed around the business",
        "Ongoing investment oversight under each vehicle's terms",
      ],
    },
  ],
  note: "Each business is engaged separately. Companies that receive investment are not required to use Lodestone Global or E3.",
};

/**
 * Strategy status. NEEDS CONFIRMATION from Lodestone Capital and compliance:
 * which strategies are currently active (investing or raising) and which are
 * in development. Values: "active" | "development" | null (not shown).
 */
export const strategyStatus: Record<string, "active" | "development" | null> = {
  "Lodestone Liquid Alternatives": null,
  "Lodestone Private Equity I": null,
  "Lodestone Private Equity II": null,
  "Lodestone Real Estate Fund": null,
  "E3 Founders Fund": null,
};

export const capitalPathways = [
  {
    id: "owner",
    name: "Business owners seeking capital",
    body: "Growth capital, acquisition financing, recapitalisations and time-sensitive situations where familiarity with the business matters.",
    action: "Discuss your business",
  },
  {
    id: "intermediary",
    name: "Intermediaries presenting opportunities",
    body: "Bankers, advisors and sponsors with a transaction that fits one of our strategies. We aim to respond promptly, including when an opportunity is not a fit.",
    action: "Present an opportunity",
  },
  {
    id: "investor",
    name: "Prospective investment partners",
    body: "Qualified investors interested in a Lodestone Capital strategy. Investments are offered only to eligible investors through definitive offering documents.",
    action: "Register interest",
  },
];

export const transactions = [
  {
    name: "Blulabs",
    date: "May 2026",
    strategy: null as string | null, // NEEDS CONFIRMATION: which vehicle made the investment
    business: "A global supply chain and manufacturing partner serving airlines, distributors, hospitality groups, retailers and Fortune 500 customers, operating across 10 countries. Built by the Garson family over multiple decades.",
    opportunity: "Blulabs needed capital to expand its supply chain platform, technology infrastructure and customer service capabilities, including an AI-enabled supply chain intelligence system.",
    rationale: "A family-led business with deep customer relationships and a capex-light operating model, at a point where governance, planning and capital infrastructure needed to scale with it.",
    role: "Lodestone Capital led a $7 million investment at a $160 million pre-money valuation, and will support governance, strategic planning, technology capabilities and capital infrastructure.",
    href: "/insights/lodestone-capital-blulabs-investment",
    image: { src: "/images/lodestone/capital-blulabs.jpg", alt: "Photograph accompanying the Blulabs investment announcement" },
  },
];
export const TRANSACTION_NOTE =
  "Selected to illustrate Lodestone Capital's approach. Not a complete list of investments and not indicative of future results.";

/* ----------------------------------------------------------------- LFA */

export const lfaProblems = [
  { name: "Several wealth managers, no one with the whole view", body: "Each manager reports on their own accounts. No one is accountable for how it all fits together." },
  { name: "Concentration in the operating business and private deals", body: "Much of the family's wealth may sit in one company and a handful of private investments." },
  { name: "Unclear total cost", body: "Management fees, fund expenses, carried interest and advisory fees are spread across statements." },
  { name: "Fragmented reporting and decisions", body: "Performance, risk and commitments are hard to see in one place, so decisions are made piecemeal." },
  { name: "Liquidity that is not planned", body: "Capital calls, taxes, spending and new opportunities compete for cash without a plan." },
  { name: "More advisors, different incentives", body: "Banks, brokers, fund sponsors and consultants each have a view, and not always an aligned one." },
  { name: "Trusts, estate and governance out of step", body: "Structures set up at different times may no longer reflect the family's intentions or its portfolio." },
  { name: "Uncertainty about direct and private investments", body: "Attractive opportunities arrive with little time and incomplete information to judge them." },
];

export const lfaSolutions = [
  { name: "Outsourced CIO and investment office", href: "/family-advisors/investment-office", solves: [0, 3] },
  { name: "Consolidated portfolio and balance sheet oversight", href: "/family-advisors/investment-office", solves: [0, 1, 3] },
  { name: "Strategic asset allocation", href: "/family-advisors/investment-office", solves: [1, 4] },
  { name: "Investment policy development", href: "/family-advisors/investment-office", solves: [3, 4] },
  { name: "Investment manager selection and oversight", href: "/family-advisors/investment-office", solves: [0, 2, 5] },
  { name: "Private investment due diligence", href: "/family-advisors/private-investments", solves: [1, 7] },
  { name: "Family office establishment and administration", href: "/family-advisors/family-office", solves: [3, 5] },
  { name: "Family governance", href: "/family-advisors/family-governance", solves: [6] },
  { name: "Coordination with legal, tax and estate professionals", href: "/family-advisors/trust-estate", solves: [5, 6] },
];

/** Entirely hypothetical family balance sheet, used only to illustrate consolidated oversight. */
export const hypotheticalBalanceSheet = {
  family: "The hypothetical Example family",
  total: 182,
  groups: [
    { name: "Operating business (60% stake)", value: 74, liquidity: "Illiquid" },
    { name: "Public equities across 3 managers", value: 41, liquidity: "Daily" },
    { name: "Fixed income and cash", value: 22, liquidity: "Daily" },
    { name: "Private equity and credit funds", value: 19, liquidity: "Fund terms" },
    { name: "Direct investments", value: 11, liquidity: "Illiquid" },
    { name: "Real estate", value: 15, liquidity: "Illiquid" },
  ],
  unfunded: 9,
  annualSpending: 3.2,
  observations: [
    { flag: "Concentration", text: "41% of the family's wealth is in the operating business, and two public equity managers hold companies in the same sector." },
    { flag: "Liquidity", text: "$9M of unfunded commitments against $22M of liquid reserves." },
    { flag: "Cost", text: "Total annual cost across managers and funds not previously consolidated." },
    { flag: "Policy", text: "No written investment policy; three managers with overlapping mandates." },
  ],
};

export const lfaCoordination = [
  { who: "Your family", role: "Sets objectives, values and the decisions it wants to keep." },
  { who: "Family CFO or administrator", role: "Accounting, payments, capital calls, records and reconciliation." },
  { who: "LFA investment team", role: "Investment policy, allocation, manager oversight, private investment analysis and consolidated reporting." },
  { who: "Custodians", role: "Hold the assets. Families keep their existing custodians where appropriate." },
  { who: "External managers", role: "Manage specific mandates, selected and monitored by LFA." },
  { who: "Legal, tax and estate advisors", role: "Provide legal, tax and estate advice. LFA coordinates; it does not give legal or tax advice." },
];

/**
 * Regulatory disclosures. NEEDS CONFIRMATION: SEC file/CRD number and the
 * approved Form ADV Part 2A/2B and Form CRS documents. Until supplied, the
 * page links to the SEC's public adviser database and offers documents on
 * request.
 */
export const lfaRegulatory = {
  adviserInfoUrl: "https://adviserinfo.sec.gov/",
  formCrsUrl: null as string | null,
  formAdvUrl: null as string | null,
};
