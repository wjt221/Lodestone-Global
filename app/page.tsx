import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ClientLogoBar, ClientTestimonials } from "@/components/ClientEvidence";
import { BuyReportButton } from "@/components/BuyReportButton";
import { BoardReasons } from "@/components/global/BoardReasons";
import { EbitdaChart } from "@/components/global/EvidenceChart";
import { Ecosystem } from "@/components/Ecosystem";
import { Cta, ctaClass, CtaArrow } from "@/components/ui/Cta";
import { Icon } from "@/components/ui/Icon";
import { JsonLd } from "@/components/JsonLd";
import { organizationJsonLd, websiteJsonLd } from "@/lib/seo";
import { latestEdition } from "@/lib/reports";
import { BOARD_TAGLINE } from "@/lib/site";
import { CONTACT } from "@/lib/content";
import { BUSINESSES } from "@/lib/businesses";
import { HEADLINE_EBITDA, PERFORMANCE_CAVEAT, medianCompensation, coverage } from "@/lib/research-findings";
import { reasons, services, clientResults, caseStudies, CASE_CAVEAT, capabilities, stages } from "@/lib/board-content";

export const metadata: Metadata = {
  title: { absolute: "Lodestone Global | Private Company Board Advisory" },
  description: `${BOARD_TAGLINE} We help private and family-owned companies build and develop high-performing boards that strengthen management, improve strategic decisions and create long-term enterprise value.`,
  alternates: { canonical: "https://www.lodestoneglobal.com/" },
};

const W = "mx-auto max-w-[1440px] px-5 md:px-10";
const cta = BUSINESSES.global.cta;
const latestMedian = medianCompensation[medianCompensation.length - 1];
const latestCoverage = coverage[coverage.length - 1];

export default function Home() {
  return (
    <div className="bg-white text-ink">
      <JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />
      <Header brand="global" />
      <main id="main">
        {/* 1. Hero: value proposition and contact CTA. Compact, so evidence starts within the first screen. */}
        <section className="bg-navy text-white">
          <div className="mx-auto grid max-w-[1440px] lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)]">
            <div className="flex flex-col justify-center px-5 py-12 md:px-10 md:py-14 lg:py-16 lg:pr-14">
              <p className="text-[0.95rem] font-medium text-accent-global-soft">{BOARD_TAGLINE}</p>
              <h1 className="mt-4 max-w-[18ch] text-balance font-serif text-[clamp(2.4rem,4.3vw,4rem)] leading-[1.04] tracking-[-0.018em]">
                Build a board that drives business performance.
              </h1>
              <p className="mt-5 max-w-[34rem] text-lg leading-relaxed text-on-navy">
                We help private and family-owned companies build and develop high-performing boards that strengthen management,
                improve strategic decisions and create long-term enterprise value.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                <Cta href={cta.href} tone="dark">{cta.label}</Cta>
                <Link href="/build" className={ctaClass("text", "dark")}>
                  How we build a board <CtaArrow />
                </Link>
              </div>
            </div>
            <div className="relative min-h-[240px] sm:min-h-[320px] lg:min-h-[500px]">
              <Image
                src="/images/lodestone/hero-boardroom.jpg"
                alt="A Lodestone client boardroom prepared for a board meeting"
                fill
                priority
                sizes="(min-width:1024px) 46vw, 100vw"
                className="object-cover"
              />
              <div className="absolute bottom-0 left-0 hidden max-w-[300px] bg-white p-5 text-ink lg:block">
                <p className="font-serif text-[2.6rem] leading-none">{HEADLINE_EBITDA.pct}%</p>
                <p className="mt-2 text-sm leading-snug">
                  of surveyed companies reported higher EBITDA after implementing a board.
                </p>
                <Link href="#evidence" className="mt-3 inline-flex items-center gap-1 text-sm font-medium underline underline-offset-4">
                  See the evidence <Icon name="arrow-right" size={14} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Compact client logo carousel */}
        <ClientLogoBar />

        {/* 3. Evidence of business performance following board formation */}
        <section id="evidence" className="scroll-mt-20 bg-white">
          <div className={`${W} grid gap-12 py-16 md:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-20`}>
            <div>
              <h2 className="max-w-xl font-serif text-display-2">High-performing boards drive better business results.</h2>
              <div className="mt-8 flex items-end gap-5">
                <p className="font-serif text-[clamp(5.5rem,11vw,9.5rem)] leading-[0.82] tracking-[-0.03em] text-accent-global">
                  {HEADLINE_EBITDA.pct}%
                </p>
                <p className="mb-2 max-w-[15rem] text-lg leading-snug">
                  of surveyed companies reported improved EBITDA after implementing a board.
                </p>
              </div>
              <p className="mt-5 max-w-lg text-sm leading-relaxed text-slate">
                Source: {HEADLINE_EBITDA.source.label}. {PERFORMANCE_CAVEAT}
              </p>
              <div className="mt-10 max-w-md">
                <EbitdaChart />
              </div>
            </div>
            <div className="grid content-start gap-4">
              <p className="text-sm font-medium text-slate">Client results after board formation</p>
              {clientResults.map((r) => (
                <article key={r.client} className="grid gap-5 border-t-2 border-ink bg-mist p-6 sm:grid-cols-[auto_1fr] sm:gap-8 md:p-8">
                  <p className="font-serif text-[clamp(3.4rem,6vw,5rem)] leading-[0.9] tracking-[-0.02em]">{r.figure}</p>
                  <div>
                    <h3 className="text-lg font-semibold">{r.client}</h3>
                    <p className="mt-0.5 font-medium">{r.label}</p>
                    <p className="mt-3 leading-relaxed text-slate">{r.detail}</p>
                  </div>
                </article>
              ))}
              <p className="text-sm leading-relaxed text-slate">{CASE_CAVEAT}</p>
            </div>
          </div>
        </section>

        {/* 4. The five reasons to establish a board */}
        <section id="why-a-board" className="scroll-mt-20 bg-navy text-white">
          <div className={`${W} py-16 md:py-24`}>
            <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16">
              <h2 className="max-w-lg font-serif text-display-2">Five reasons owners establish a board</h2>
              <p className="max-w-xl text-lg leading-relaxed text-on-navy">
                The owner keeps the decision rights that matter. The board adds judgment, discipline and relationships that
                are hard to build inside the company. Select a seat to see what each looks like in practice.
              </p>
            </div>
            <div className="mt-12">
              <BoardReasons reasons={reasons} />
            </div>
          </div>
        </section>

        {/* 5. Core board advisory services */}
        <section id="services" className="scroll-mt-20 bg-white">
          <div className={`${W} py-16 md:py-20`}>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <h2 className="font-serif text-display-2">Board advisory services</h2>
              <Link href="/governance-advisory" className={ctaClass("text")}>
                All board services <CtaArrow />
              </Link>
            </div>
            <ul className="mt-10 grid border-t border-line md:grid-cols-2 xl:grid-cols-4">
              {services.map((s, i) => (
                <li key={s.title} className={`border-b border-line md:[&:nth-child(odd)]:border-r xl:border-r xl:last:border-r-0`}>
                  <Link href={s.href} className="group flex h-full flex-col p-6 transition-colors hover:bg-mist md:p-8">
                    <span className="text-sm font-medium text-accent-global">{s.category}</span>
                    <span className="mt-3 font-serif text-[1.7rem] leading-tight">{s.title}</span>
                    <span className="mt-3 leading-relaxed text-slate">{s.desc}</span>
                    <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium">
                      {i === 0 ? "See the formation process" : "Learn more"}
                      <Icon name="arrow-right" size={15} className="motion-safe:group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 6. Selected client case studies */}
        <section id="case-studies" className="scroll-mt-20 bg-paper">
          <div className={`${W} py-16 md:py-20`}>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <h2 className="max-w-2xl font-serif text-display-2">What changed after these owners formed a board</h2>
              <Link href="/case-studies" className={ctaClass("text")}>
                Client case studies <CtaArrow />
              </Link>
            </div>
            <div className="relative mt-10 overflow-x-auto">
              <table className="w-full min-w-[720px] border-collapse text-left">
                <thead>
                  <tr className="border-b-2 border-ink text-sm text-slate">
                    <th scope="col" className="w-[24%] py-3 pr-6 font-medium">Client</th>
                    <th scope="col" className="w-[38%] py-3 pr-6 font-medium">The board&rsquo;s contribution</th>
                    <th scope="col" className="py-3 font-medium">Result</th>
                  </tr>
                </thead>
                <tbody>
                  {caseStudies.map((c) => (
                    <tr key={c.client} className="border-b border-[#d9d4c8] align-top">
                      <th scope="row" className="py-6 pr-6 font-normal">
                        <span className="block font-serif text-xl">{c.client}</span>
                        <span className="mt-1 block text-sm text-slate">{c.sector}</span>
                      </th>
                      <td className="py-6 pr-6 leading-relaxed text-slate">{c.summary}</td>
                      <td className="py-6 leading-relaxed">
                        <span className="mb-1 block text-sm font-semibold text-accent-global">{c.theme}</span>
                        {c.result}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-5 max-w-3xl text-sm leading-relaxed text-slate">{CASE_CAVEAT}</p>
          </div>
        </section>

        {/* 7. Distinctive capabilities */}
        <section id="capabilities" className="scroll-mt-20 bg-white">
          <div className={`${W} grid gap-12 py-16 md:py-20 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20`}>
            <div className="lg:sticky lg:top-24 lg:self-start">
              <h2 className="font-serif text-display-2">What we bring that a search firm or consultant does not</h2>
              <p className="mt-5 max-w-md text-lg leading-relaxed text-slate">
                Proprietary tools and data, built over more than a decade of forming and advising private-company boards.
              </p>
              <div className="relative mt-8 hidden aspect-[4/3] overflow-hidden lg:block">
                <Image
                  src="/images/lodestone/govern-boardroom.jpg"
                  alt="A meeting room set for a board session"
                  fill
                  sizes="35vw"
                  className="object-cover"
                />
              </div>
            </div>
            <ol className="border-t border-line">
              {capabilities.map((c) => (
                <li key={c.name} className="grid gap-4 border-b border-line py-7 sm:grid-cols-[1fr_auto] sm:gap-10">
                  <div>
                    <h3 className="font-serif text-2xl">{c.name}</h3>
                    <p className="mt-2 max-w-xl leading-relaxed text-slate">{c.body}</p>
                  </div>
                  {c.figure && (
                    <p className="sm:text-right">
                      <span className="block font-serif text-4xl text-accent-global">{c.figure}</span>
                      <span className="mt-1 block max-w-[11rem] text-sm text-slate sm:ml-auto">{c.figureLabel}</span>
                    </p>
                  )}
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 8. Concise overview of the board formation process */}
        <section id="process" className="scroll-mt-20 bg-mist">
          <div className={`${W} py-16 md:py-20`}>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <h2 className="font-serif text-display-2">How we build a board</h2>
                <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate">
                  Five stages, working back from the company&rsquo;s strategy. You appoint every director.
                </p>
              </div>
              <Cta href="/build#process" variant="secondary">See each stage and its deliverables</Cta>
            </div>
            <ol className="relative mt-12 grid gap-8 md:grid-cols-5 md:gap-6">
              <span aria-hidden="true" className="absolute left-0 right-0 top-[19px] hidden h-px bg-[#9fb1c1] md:block" />
              {stages.map((s, i) => (
                <li key={s.name} className="relative">
                  <span className="relative flex h-10 w-10 items-center justify-center rounded-full border border-ink bg-white font-serif text-lg">
                    {i + 1}
                  </span>
                  <h3 className="mt-4 text-lg font-semibold">{s.name}</h3>
                  <p className="mt-1.5 text-[0.98rem] leading-relaxed text-slate">{s.question}</p>
                  <p className="mt-3 text-sm font-medium">{s.deliverable}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 9. Compact, automatically rotating testimonials */}
        <ClientTestimonials />

        {/* 10. Compensation research and insights */}
        <section id="research" className="scroll-mt-20 bg-white">
          <div className={`${W} grid items-center gap-12 py-16 md:py-20 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-20`}>
            <div>
              <h2 className="max-w-xl font-serif text-display-2">What should you pay your directors?</h2>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate">
                The Private Company Board Compensation Survey benchmarks director pay by revenue, industry, size and ownership.
                The {latestEdition.year} report is the {latestEdition.editionOrdinal} annual edition.
              </p>
              <dl className="mt-8 grid max-w-xl grid-cols-2 gap-6 border-t border-line pt-6">
                <div>
                  <dt className="text-sm text-slate">Median total director pay, {latestMedian.year} edition</dt>
                  <dd className="mt-1 font-serif text-3xl">${latestMedian.usd.toLocaleString("en-US")}</dd>
                </div>
                <div>
                  <dt className="text-sm text-slate">Companies in the {latestCoverage.year} edition</dt>
                  <dd className="mt-1 font-serif text-3xl">
                    {latestCoverage.companies} <span className="text-base text-slate">in {latestCoverage.countries} countries</span>
                  </dd>
                </div>
              </dl>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                <BuyReportButton
                  slug={latestEdition.slug}
                  label={`Add the ${latestEdition.year} report · ${latestEdition.price}`}
                  className={ctaClass("primary")}
                />
                <Link href="/research#summary" className={ctaClass("text")}>
                  Get the free executive summary <CtaArrow />
                </Link>
              </div>
            </div>
            <Link href="/research" className="group relative block bg-navy p-8 md:p-12" aria-label={`Explore the ${latestEdition.year} Private Company Board Compensation Survey`}>
              <Image
                src={latestEdition.coverImage.url}
                alt=""
                width={latestEdition.coverImage.width}
                height={latestEdition.coverImage.height}
                sizes="(min-width:1024px) 36vw, 90vw"
                className="h-auto w-full shadow-2xl transition-transform duration-300 motion-safe:group-hover:-translate-y-1"
              />
              <span className="mt-6 flex items-center justify-between border-t border-white/25 pt-4 text-sm text-white">
                Research, past editions and custom benchmarking <Icon name="arrow-right" size={16} />
              </span>
            </Link>
          </div>
        </section>

        {/* 11. The broader Lodestone ecosystem */}
        <Ecosystem
          focus="global"
          tone="paper"
          showExamples={false}
          title="Boards are where many owners start with Lodestone."
          intro="Lodestone Global is part of a group of four independently managed businesses built around entrepreneurs and their families. Each can be engaged on its own; none is a condition of another."
        />

        {/* 12. Final contact CTA */}
        <section className="bg-navy text-white">
          <div className={`${W} flex flex-col gap-8 py-14 md:py-16 lg:flex-row lg:items-end lg:justify-between`}>
            <div>
              <h2 className="max-w-2xl font-serif text-display-2">Considering a board for your company?</h2>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-on-navy">
                A first conversation is confidential and carries no obligation. We will tell you honestly whether a board is the
                right next step.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <Cta href={cta.href} tone="dark">{cta.label}</Cta>
              <a href={CONTACT.phoneHref} className="text-on-navy hover:text-white">or call {CONTACT.phone}</a>
            </div>
          </div>
        </section>
      </main>
      <Footer brand="global" />
    </div>
  );
}
