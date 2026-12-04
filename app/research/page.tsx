import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { ReportCartNotice } from "@/components/ReportCart";
import { BuyReportButton } from "@/components/BuyReportButton";
import { FreeSampleForm } from "@/components/FreeSampleForm";
import { MedianCompensationChart, EbitdaChart } from "@/components/global/EvidenceChart";
import { Cta, ctaClass, CtaArrow } from "@/components/ui/Cta";
import { breadcrumbJsonLd, surveyDatasetJsonLd } from "@/lib/seo";
import { canonicalUrl } from "@/lib/businesses";
import { reportEditions, latestEdition, licenseNote, forthcomingEdition } from "@/lib/reports";
import { coverage, observations, benchmarkCategories, HEADLINE_EBITDA, PERFORMANCE_CAVEAT, medianCompensation } from "@/lib/research-findings";

export const metadata: Metadata = {
  title: "Private Company Board Compensation Survey",
  description:
    "Benchmark what private companies pay their directors by revenue, industry, size and ownership. The latest edition, past editions, methodology, a free executive summary and custom benchmarking.",
  alternates: { canonical: canonicalUrl("/research") },
  openGraph: {
    title: "Private Company Board Compensation Survey",
    description: "Benchmark what private companies pay their directors.",
    url: canonicalUrl("/research"),
  },
};

const W = "mx-auto max-w-[1440px] px-5 md:px-10";
const pastEditions = reportEditions.slice(1);
const latestCoverage = coverage[coverage.length - 1];
const latestMedian = medianCompensation[medianCompensation.length - 1];
const pastToc = reportEditions.find((e) => e.tableOfContents)!;

export default function ResearchPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Board compensation research", path: "/research" },
          ]),
          surveyDatasetJsonLd(),
        ]}
      />
      <Header brand="global" />
      <main id="main" className="bg-white text-ink">
        {/* Latest edition */}
        <section className="bg-mist">
          <div className={`${W} py-10 md:py-14`}>
            <ReportCartNotice />
            <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-16">
              <div className="bg-navy p-6 md:p-10">
                <Image
                  src={latestEdition.coverImage.url}
                  alt={`Cover of the ${latestEdition.year} Private Company Board Compensation Survey`}
                  width={latestEdition.coverImage.width}
                  height={latestEdition.coverImage.height}
                  priority
                  sizes="(min-width:1024px) 44vw, 100vw"
                  className="mx-auto w-full"
                />
              </div>
              <div>
                <p className="text-sm font-medium text-accent-global">
                  Latest edition · {latestEdition.year} · {latestEdition.editionOrdinal} annual survey
                </p>
                <h1 className="mt-4 max-w-[20ch] text-balance font-serif text-display-1">Private Company Board Compensation Survey</h1>
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate">
                  What comparable private companies pay their directors, broken out by revenue, industry, number of employees and
                  ownership structure. Used by owners, boards and compensation committees to set director pay.
                </p>
                <div className="mt-7 border-t border-line pt-6">
                  <p className="flex flex-wrap items-baseline gap-3">
                    <span className="font-serif text-4xl">{latestEdition.price}</span>
                    <span className="text-sm text-slate">USD · Digital PDF · Single-user license</span>
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
                    <BuyReportButton
                      slug={latestEdition.slug}
                      label={`Add ${latestEdition.year} report to cart`}
                      className="inline-flex min-h-12 items-center gap-3 bg-ink px-6 py-3 font-medium text-white hover:bg-[#1d3f59]"
                    />
                    <Link href="#summary" className={ctaClass("text", "light")}>
                      Free executive summary <CtaArrow />
                    </Link>
                  </div>
                  <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate">{licenseNote}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* On-page navigation */}
        <nav aria-label="On this page" className="border-b border-line bg-white">
          <ul className={`${W} flex gap-x-7 overflow-x-auto py-3 text-sm`}>
            {[
              ["#findings", "Findings"],
              ["#methodology", "Methodology and coverage"],
              ["#contents", "What the report covers"],
              ["#summary", "Free summary"],
              ["#editions", "Past editions"],
              ["#custom", "Custom benchmarking and licensing"],
            ].map(([href, label]) => (
              <li key={href} className="shrink-0">
                <a href={href} className="inline-flex min-h-11 items-center text-slate hover:text-ink">{label}</a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Published findings */}
        <section id="findings" className="scroll-mt-20">
          <div className={`${W} py-16 md:py-20`}>
            <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16">
              <h2 className="max-w-xl font-serif text-display-2">Selected published findings</h2>
              <p className="max-w-xl text-lg leading-relaxed text-slate">
                Excerpts released with past editions. Each figure links to the announcement it was published in. The full report has the
                breakdowns behind them.
              </p>
            </div>
            <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-16">
              <div className="border-t-2 border-ink pt-6">
                <p className="font-serif text-5xl">${latestMedian.usd.toLocaleString("en-US")}</p>
                <p className="mt-2 max-w-sm">Median total annual director compensation in the {latestMedian.year} edition.</p>
                <div className="mt-8 max-w-lg">
                  <MedianCompensationChart />
                </div>
              </div>
              <div className="border-t-2 border-ink pt-6">
                <p className="font-serif text-5xl">{HEADLINE_EBITDA.pct}%</p>
                <p className="mt-2 max-w-sm">of respondents in the {HEADLINE_EBITDA.year} edition reported higher EBITDA after implementing a board.</p>
                <p className="mt-2 max-w-md text-sm text-slate">{PERFORMANCE_CAVEAT}</p>
                <div className="mt-8 max-w-lg">
                  <EbitdaChart />
                </div>
              </div>
            </div>
            <ul className="mt-12 grid gap-px border border-line bg-line md:grid-cols-2">
              {observations.map((o) => (
                <li key={o.text} className="bg-white p-6">
                  <p className="leading-relaxed">{o.text}</p>
                  <Link href={o.source.href} className="mt-3 inline-block text-sm text-slate underline underline-offset-4 hover:text-ink">
                    Source: {o.source.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Methodology and coverage */}
        <section id="methodology" className="scroll-mt-20 bg-paper">
          <div className={`${W} grid gap-12 py-16 md:py-20 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16`}>
            <div>
              <h2 className="max-w-md font-serif text-display-2">Methodology and coverage</h2>
              <div className="mt-5 max-w-md space-y-4 text-lg leading-relaxed text-slate">
                <p>
                  Lodestone Global surveys directors, owners and executives of private companies each year about how their boards are
                  composed and paid. The {latestEdition.year} report is the {latestEdition.editionOrdinal} annual edition.
                </p>
                <p>
                  Results are reported as medians and broken out by company revenue, industry, number of employees and ownership structure,
                  for U.S. and international respondents.
                </p>
              </div>
            </div>
            <div>
              <table className="w-full border-collapse text-left">
                <caption className="mb-4 text-left text-sm font-medium text-slate">Participation in editions with published coverage figures</caption>
                <thead>
                  <tr className="border-b-2 border-ink text-sm">
                    <th scope="col" className="py-3 pr-4 font-medium">Edition</th>
                    <th scope="col" className="py-3 pr-4 text-right font-medium">Companies</th>
                    <th scope="col" className="py-3 pr-4 text-right font-medium">Industries</th>
                    <th scope="col" className="py-3 text-right font-medium">Countries</th>
                  </tr>
                </thead>
                <tbody className="tabular-nums">
                  {[...coverage].reverse().map((c) => (
                    <tr key={c.year} className="border-b border-line">
                      <th scope="row" className="py-3 pr-4 font-normal">
                        <Link href={c.source.href} className="underline-offset-2 hover:underline">{c.year}</Link>
                      </th>
                      <td className="py-3 pr-4 text-right">{c.companies}</td>
                      <td className="py-3 pr-4 text-right">{c.industries}</td>
                      <td className="py-3 text-right">{c.countries}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-4 text-sm leading-relaxed text-slate">
                The {latestCoverage.year} edition drew on {latestCoverage.companies} companies across {latestCoverage.industries} industries and{" "}
                {latestCoverage.countries} countries. Coverage for each edition, including the latest, is set out in its report.
              </p>
            </div>
          </div>
        </section>

        {/* What the report covers */}
        <section id="contents" className="scroll-mt-20">
          <div className={`${W} grid gap-12 py-16 md:py-20 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16`}>
            <div>
              <h2 className="font-serif text-display-2">What the report covers</h2>
              <dl className="mt-10 grid gap-px border border-line bg-line sm:grid-cols-2">
                {benchmarkCategories.map((b) => (
                  <div key={b.name} className="bg-white p-5">
                    <dt className="font-medium">{b.name}</dt>
                    <dd className="mt-1 text-sm leading-relaxed text-slate">{b.detail}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="bg-mist p-6 md:p-8">
              <h3 className="font-medium">Contents of the {pastToc.year} edition</h3>
              <p className="mt-1 text-sm text-slate">Shown as an example of the report&rsquo;s structure. Later editions follow a similar format.</p>
              <ol className="mt-5 columns-1 gap-6 text-sm leading-relaxed sm:columns-2 lg:columns-1 xl:columns-2">
                {pastToc.tableOfContents!.map((t, i) => (
                  <li key={t} className="mb-1.5 flex break-inside-avoid gap-2">
                    <span className="w-5 shrink-0 tabular-nums text-slate">{i + 1}</span>
                    <span>{t}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* Free summary */}
        <section id="summary" className="scroll-mt-20 bg-navy text-white">
          <div className={`${W} grid gap-10 py-16 md:py-20 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16`}>
            <div>
              <h2 className="font-serif text-display-2">Start with the free executive summary</h2>
              <p className="mt-5 max-w-md text-lg leading-relaxed text-on-navy">
                The headline findings of the {latestEdition.year} edition, sent to your inbox. If you need the full breakdowns, the complete
                report is {latestEdition.price}; for company-specific analysis, ask about custom benchmarking.
              </p>
            </div>
            <div className="text-ink">
              <FreeSampleForm slug={latestEdition.slug} year={latestEdition.year} defaultOpen />
            </div>
          </div>
        </section>

        {/* Past editions */}
        <section id="editions" className="scroll-mt-20 bg-white">
          <div className={`${W} py-16 md:py-20`}>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="font-serif text-display-2">Past editions</h2>
              <p className="text-sm text-slate">{pastEditions.length} editions · Digital PDF · Single-user license</p>
            </div>
            {forthcomingEdition ? (
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border border-dashed border-[#9FB1C1] p-5">
                <p>
                  <span className="font-medium">{forthcomingEdition.year} edition</span>
                  <span className="text-slate"> · {forthcomingEdition.editionOrdinal} annual survey · Forthcoming. No findings are published before release.</span>
                </p>
                <Link href="/contact?business=global&audience=research" className={ctaClass("text", "light")}>
                  Ask to be notified <CtaArrow />
                </Link>
              </div>
            ) : null}
            <ul className="mt-8 border-t border-ink">
              {pastEditions.map((e) => (
                <li
                  key={e.slug}
                  id={e.slug}
                  className="grid scroll-mt-24 grid-cols-[72px_1fr] items-center gap-x-4 gap-y-3 border-b border-line py-4 sm:grid-cols-[96px_1fr_auto_auto] sm:gap-x-6"
                >
                  <div className="flex h-16 items-center justify-center bg-mist p-1.5">
                    <Image src={e.coverImage.url} alt="" width={e.coverImage.width} height={e.coverImage.height} sizes="96px" className="max-h-full w-full object-contain" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl">{e.year} survey</h3>
                    <p className="mt-0.5 text-sm text-slate">{e.editionOrdinal} annual edition</p>
                  </div>
                  <span className="col-start-2 font-medium tabular-nums sm:col-start-auto">{e.price}</span>
                  <BuyReportButton
                    slug={e.slug}
                    label={`Add ${e.year} to cart`}
                    className="col-start-2 inline-flex min-h-11 items-center justify-between gap-3 border border-ink px-4 py-2 text-sm font-medium hover:bg-ink hover:text-white sm:col-start-auto sm:min-w-[170px]"
                  />
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Custom benchmarking and licensing */}
        <section id="custom" className="scroll-mt-20 border-t border-line bg-mist">
          <div className={`${W} py-16 md:py-20`}>
            <h2 className="font-serif text-display-2">Custom benchmarking and licensing</h2>
            <div className="mt-10 grid gap-px border border-line bg-line md:grid-cols-2">
              <article className="flex flex-col bg-white p-6 md:p-8">
                <h3 className="font-serif text-2xl">Custom benchmarking</h3>
                <p className="mt-3 flex-1 leading-relaxed text-slate">
                  Director pay benchmarked against companies like yours: a specific revenue band, industry, ownership structure or board role,
                  prepared for your board or compensation committee.
                </p>
                <div className="mt-6">
                  <Cta href="/contact?business=global&audience=research">Discuss a custom benchmark</Cta>
                </div>
              </article>
              <article className="flex flex-col bg-white p-6 md:p-8">
                <h3 className="font-serif text-2xl">Enterprise and advisory licensing</h3>
                <p className="mt-3 flex-1 leading-relaxed text-slate">
                  Reports are sold with a single-user license. Advisory firms, search firms and organizations that want to use the data with
                  their own clients or across teams should contact us before purchasing.
                </p>
                <div className="mt-6">
                  <Cta href="/contact?business=global&audience=research" variant="secondary">Ask about licensing</Cta>
                </div>
              </article>
            </div>
          </div>
        </section>
      </main>
      <Footer brand="global" />
    </>
  );
}
