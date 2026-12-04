/**
 * Lodestone Global board-advisory content, shared by the homepage, the board
 * formation page (/build) and board services. Client results are the approved
 * figures already published on the live site; keep their qualifications.
 */
import type { Reason } from "@/components/global/BoardReasons";

export const reasons: Reason[] = [
  {
    title: "Promote accountability",
    body: "A board gives the CEO a trusted sounding board and a regular forum where commitments are made, reviewed and owned. Strategy stops being a document and becomes a set of obligations.",
    inPractice: "Management reports progress against the commitments agreed at the previous meeting, and directors ask why the misses happened and what will change.",
  },
  {
    title: "Drive performance",
    body: "Independent directors sharpen strategy, concentrate resources on the initiatives that matter most and keep the business disciplined about execution.",
    inPractice: "The board pushes the team to focus on the few initiatives that will move profitability, and to stop the ones that will not.",
  },
  {
    title: "Extend your network",
    body: "Directors bring relationships, industry knowledge and experience from outside the company's existing circle.",
    inPractice: "A director who has run a business in the target market opens a conversation with a strategic customer, or helps recruit a senior executive.",
  },
  {
    title: "Lend credibility",
    body: "A serious board signals to customers, lenders, investors and prospective employees that the company is professionally governed.",
    inPractice: "Lenders and prospective investors see independent directors overseeing strategy, financial reporting and succession.",
  },
  {
    title: "Provide air cover",
    body: "Independent directors help owners and managers navigate difficult decisions, competing shareholder interests and sensitive family or leadership dynamics.",
    inPractice: "The board supports the CEO through a difficult restructuring, or gives family shareholders a neutral forum to resolve a disagreement.",
  },
];

export const services = [
  {
    title: "Build your board",
    category: "Board formation",
    desc: "Define the mandate from the company's strategy, design the board around it and recruit independent directors who can help deliver it.",
    href: "/build",
  },
  {
    title: "Optimize your board",
    category: "Board effectiveness",
    desc: "Evaluate the board and its directors, refresh composition and strengthen the way the board works with management.",
    href: "/governance-advisory#board-optimization",
  },
  {
    title: "Compensate your board",
    category: "Research & benchmarking",
    desc: "Set director pay with the annual Private Company Board Compensation Survey or a company-specific benchmark.",
    href: "/research",
  },
  {
    title: "Facilitate & educate",
    category: "Ongoing board support",
    desc: "Prepare agendas, facilitate meetings and develop directors so the board stays focused on the work that matters.",
    href: "/governance-advisory#board-facilitation-and-education",
  },
];

/** Approved client results, as published on the live site. */
export const clientResults = [
  {
    client: "Diesco Group",
    figure: "10×",
    label: "EBITDA following board formation",
    detail:
      "Independent directors supported strategy, accountability and management development. The board was recognized as Advisory Board of the Year in 2017 and Best Family Business Board in 2024.",
  },
  {
    client: "Morgan Properties",
    figure: "$2B+",
    label: "in acquisitions guided by the board",
    detail: "Independent real estate and investment expertise supported the company's acquisition program after the board was formed in 2017.",
  },
];

/** Case summaries restate the approved published copy only; do not embellish. */
export const caseStudies = [
  {
    client: "Diesco Group",
    sector: "Packaging · Family-owned",
    theme: "Profitability",
    summary: "Independent directors supported strategy, accountability and management development, and helped the company focus on a small number of strategic goals.",
    result: "EBITDA grew roughly tenfold following board formation. Recognized as Advisory Board of the Year (2017) and Best Family Business Board (2024).",
  },
  {
    client: "Morgan Properties",
    sector: "Residential real estate",
    theme: "Growth",
    summary: "Independent real estate and investment expertise joined the boardroom when the board was formed in 2017.",
    result: "More than $2 billion of acquisitions guided by the board.",
  },
  {
    client: "Martin Preferred Foods",
    sector: "Food · Family-owned",
    theme: "Leadership",
    summary: "Board formation accompanied a generational transition in the family business.",
    result: "New sales, operations and analytics leaders joined following board formation.",
  },
  {
    client: "Symega",
    sector: "Food ingredients",
    theme: "International growth",
    summary: "The company was preparing to expand internationally.",
    result: "The board added international logistics, food-industry and marketing experience to the expansion agenda.",
  },
];

export const CASE_CAVEAT =
  "Historical client results, published with permission. Many factors contribute to business performance; results vary and are not a prediction of future outcomes.";

/**
 * Distinctive capabilities. `figure` is shown only where a number is verified.
 * NEEDS CONFIRMATION: the current number of directors in the Qualified Director
 * Database (earlier copy said "thousands"; a 2026 handoff note cited 356 in the
 * Qualified Director Network). Add `figure` once approved.
 */
export const capabilities: { name: string; body: string; figure?: string; figureLabel?: string }[] = [
  {
    name: "Qualified Director Database™",
    body: "A proprietary database of experienced directors and executives, assessed for expertise, judgment and fit with the owner's objectives.",
  },
  {
    name: "Lodestone Global Matrix™",
    body: "Our recruitment methodology. It translates the company's strategy into the specific experience, skills and personal qualities the board needs.",
  },
  {
    name: "Lodestone Global Feedback Loop™",
    body: "A structured assessment of the board and each director against critical performance parameters, turned into practical improvements.",
  },
  {
    name: "Boardroom experience",
    body: "We have formed, facilitated and advised private-company boards since 2013, across family-owned, founder-led and investor-backed businesses.",
    figure: "2013",
    figureLabel: "Advising private-company boards since",
  },
  {
    name: "Compensation research",
    body: "The Private Company Board Compensation Survey benchmarks director pay by revenue, industry, size and ownership. Research and commentary have appeared in Directors & Boards, Private Company Director, Family Business and Forbes.",
    figure: "15",
    figureLabel: "Annual editions, the latest in 2026",
  },
];

export const stages = [
  {
    name: "Strategic review",
    question: "What does the business need to achieve?",
    body: "We interview the owners and key decision-makers to understand strategic objectives, management capability and the decisions that would benefit from independent judgment. If a board is not yet appropriate, we say so and identify the work that needs to come first.",
    work: ["Owner and management interviews", "Review of strategic objectives", "Board readiness assessment"],
    deliverable: "An agreed board mandate, or a plan to prepare the company for a board.",
    framework: null as string | null,
  },
  {
    name: "Board design",
    question: "Who should be in the room?",
    body: "The Lodestone Global Matrix™ translates strategic priorities into director requirements: the experience, functional skills, judgment and culture the board needs, and the gaps in the current leadership.",
    work: ["Director skills matrix", "Board structure and size", "Draft board charter and decision rights"],
    deliverable: "A board design, director profiles and a draft charter aligned with the company's strategy.",
    framework: "Lodestone Global Matrix™",
  },
  {
    name: "Board development",
    question: "How do we attract the right directors?",
    body: "We prepare a company prospectus to attract strong candidates, search the Qualified Director Database™ and our wider network, assess candidates against the matrix and introduce a shortlist. The owner makes the final selection and offer.",
    work: ["Company prospectus", "Candidate search and assessment", "Shortlist and introductions", "Compensation recommendation"],
    deliverable: "Qualified candidates, and appointments made by the owner.",
    framework: "Qualified Director Database™",
  },
  {
    name: "First meeting",
    question: "How do we make the board effective from day one?",
    body: "We onboard the new directors, prepare a strategic agenda and board materials, and facilitate the first meeting so the owner and executives can participate fully. We debrief with the owner afterwards.",
    work: ["Director onboarding", "Strategic board agenda", "Meeting facilitation and debrief"],
    deliverable: "A working board with agreed priorities and next steps.",
    framework: null,
  },
  {
    name: "Performance review",
    question: "Is the board delivering what the business needs?",
    body: "The Lodestone Global Feedback Loop™ assesses the board and its directors against critical performance parameters. We help the owner and directors interpret the results and act on them.",
    work: ["Board and director evaluation", "Effectiveness report", "Recommendations and refresh plan"],
    deliverable: "A practical plan to improve board performance over time.",
    framework: "Lodestone Global Feedback Loop™",
  },
];
