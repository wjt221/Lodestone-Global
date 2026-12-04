/**
 * Published findings from the Private Company Board Compensation Survey.
 *
 * Every figure here appears in a Lodestone survey announcement that is
 * published on this site (content/insights/*). Each carries its source so it
 * can be checked. Do not add a figure without a published source, and never
 * add data for an edition that has not been released (e.g. 2027).
 *
 * Interpretation: performance figures are self-reported by respondents and
 * describe association, not causation. Respondent counts describe survey
 * participants, not Lodestone's client base.
 */

export type Source = { label: string; href: string };

const SRC = {
  y2015: { label: "2015 survey announcement", href: "/insights/private-company-compensation-grows-8-in-2015-new-data-shows" },
  y2021: { label: "2021 survey announcement", href: "/insights/2021-private-company-director-compensation" },
  y2022: { label: "2022 survey announcement", href: "/insights/2022-private-company-board-compensation-survey-director-compensation-growth-resumes-post-covid-19" },
  y2023: { label: "2023 survey announcement", href: "/insights/private-director-compensation-growth-accelerates-2023-private-company-board-compensation-survey" },
  y2026: { label: "2026 Private Company Board Compensation Survey", href: "/research" },
} satisfies Record<string, Source>;

/** Share of respondents reporting increased EBITDA since implementing a board, by edition. */
export const ebitdaByEdition: { year: string; pct: number; source: Source }[] = [
  { year: "2015", pct: 81, source: SRC.y2015 },
  { year: "2021", pct: 93, source: SRC.y2021 },
  { year: "2022", pct: 94, source: SRC.y2022 },
  { year: "2023", pct: 91, source: SRC.y2023 },
  { year: "2026", pct: 90, source: SRC.y2026 },
];

export const HEADLINE_EBITDA = ebitdaByEdition[ebitdaByEdition.length - 1];

/** Share reporting increased revenue since implementing a board, where published. */
export const revenueByEdition: { year: string; pct: number; source: Source }[] = [
  { year: "2015", pct: 87, source: SRC.y2015 },
  { year: "2021", pct: 96, source: SRC.y2021 },
  { year: "2022", pct: 97, source: SRC.y2022 },
  { year: "2023", pct: 96, source: SRC.y2023 },
];

/** Median total annual director compensation (USD), as published for each edition. */
export const medianCompensation: { year: string; usd: number; note?: string; source: Source }[] = [
  { year: "2015", usd: 34000, source: SRC.y2015 },
  { year: "2020", usd: 43500, note: "As reported in the 2021 announcement", source: SRC.y2021 },
  { year: "2021", usd: 42750, source: SRC.y2021 },
  { year: "2022", usd: 44850, source: SRC.y2022 },
  { year: "2023", usd: 49200, source: SRC.y2023 },
];

/** Survey coverage by edition: participating companies, industries and countries. */
export const coverage: { year: string; companies: number; industries: number; countries: number; source: Source }[] = [
  { year: "2015", companies: 272, industries: 31, countries: 51, source: SRC.y2015 },
  { year: "2021", companies: 625, industries: 41, countries: 40, source: SRC.y2021 },
  { year: "2022", companies: 576, industries: 41, countries: 39, source: SRC.y2022 },
  { year: "2023", companies: 782, industries: 50, countries: 38, source: SRC.y2023 },
];

/** Other published observations, useful as report excerpts. */
export const observations: { text: string; source: Source }[] = [
  { text: "Median total director compensation rose 9.7% in the 2023 edition, to $49,200.", source: SRC.y2023 },
  { text: "Respondents reported a median of four formal and four informal board meetings a year (2023).", source: SRC.y2023 },
  { text: "More than 65% of respondents preferred at least two in-person meetings a year (2023).", source: SRC.y2023 },
  { text: "The median board had six members, three of them independent (2015).", source: SRC.y2015 },
];

/**
 * Benchmarking dimensions the report is segmented by. Taken from the published
 * edition descriptions and the 2019 table of contents in lib/reports.ts.
 */
export const benchmarkCategories = [
  { name: "Revenue", detail: "Director pay by company revenue band" },
  { name: "Industry", detail: "Retainers, meeting fees and total pay by sector" },
  { name: "Employees", detail: "Compensation by number of employees" },
  { name: "Ownership structure", detail: "Director pay by ownership structure" },
  { name: "Pay components", detail: "Annual retainer, per-meeting and per-call fees, equity versus cash" },
  { name: "Chairs and committees", detail: "Chair and committee chair fees, committee prevalence" },
  { name: "Board practice", detail: "Board size, meeting cadence and composition" },
  { name: "Domestic and international", detail: "Pay spreads between U.S. and international respondents" },
];

export const PERFORMANCE_CAVEAT =
  "Self-reported by survey respondents. Shows association, not causation: many factors affect company performance, and results vary.";
