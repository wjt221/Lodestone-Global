import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Section } from "@/components/Section";
import { Container } from "@/components/Container";
import { JsonLd } from "@/components/JsonLd";
import { ReportCartNotice } from "@/components/ReportCart";
import { BuyReportButton } from "@/components/BuyReportButton";
import { FreeSampleForm } from "@/components/FreeSampleForm";
import { breadcrumbJsonLd, surveyDatasetJsonLd } from "@/lib/seo";
import { reportEditions, latestEdition, licenseNote, surveyHighlights } from "@/lib/reports";
import { Icon } from "@/components/ui/Icon";

export const metadata: Metadata = {
  title: "Board Compensation Research",
  description:
    "The Private Company Board Compensation Survey: one of the most comprehensive studies of how private companies pay their directors, by revenue, industry, size, and structure.",
  alternates: { canonical: "/research" },
  openGraph: {
    title: "Private Company Board Compensation Survey",
    description:
      "One of the most comprehensive studies of private-company director compensation.",
    url: "/research",
  },
};

export default function ResearchPage() {
  return (
    <>
      <JsonLd data={[breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Insights", path: "/insights" }, { name: "Board Compensation Research", path: "/research" }]), surveyDatasetJsonLd()]} />
      <Header />
      <main id="main">
        <section className="bg-[#e8eff5] text-[#10243a]">
          <Container className="py-12 md:py-20">
            <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-[#b7c7d5] pb-4 text-sm">
              <span>Research / Board compensation</span>
              <Link href="#editions" className="underline underline-offset-4">Browse past editions</Link>
            </div>
            <ReportCartNotice />
            <div className="grid items-center gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
              <div className="relative overflow-hidden bg-[#07192b] px-8 py-12 md:px-14 md:py-20">
                <span aria-hidden="true" className="absolute right-4 top-0 text-[clamp(5rem,14vw,11rem)] leading-none tracking-[-.08em] text-white/10">{latestEdition.year}</span>
                <Image src={latestEdition.coverImage.url} alt="2026 Private Company Board Compensation Survey cover" width={latestEdition.coverImage.width} height={latestEdition.coverImage.height} priority className="relative mx-auto w-full shadow-2xl" />
                <div className="relative mt-7 flex justify-between border-t border-white/30 pt-4 text-sm text-white"> <span>Lodestone Global</span><span>{latestEdition.editionOrdinal} annual edition</span></div>
              </div>
              <div>
                <span className="inline-block border border-[#526478] px-3 py-1 text-xs font-medium">Latest edition · {latestEdition.year}</span>
                <h1 className="mt-5 text-[clamp(2.5rem,4.6vw,4.8rem)] font-normal leading-[1.02] tracking-[-.055em]">Private Company Board Compensation Survey</h1>
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#526478]">Know what comparable private companies pay their directors. Benchmark compensation by industry, revenue, company size and ownership.</p>
                <div className="mt-7 border-t border-[#b7c7d5] pt-5">
                  <div className="flex flex-wrap items-baseline gap-3"><span className="text-4xl font-medium tracking-tight">{latestEdition.price}</span><span className="text-sm text-[#526478]">USD · Single-user license</span></div>
                  <div className="mt-5 flex flex-wrap items-start gap-4"><BuyReportButton slug={latestEdition.slug} label="Add 2026 report to cart" className="inline-flex min-h-[48px] items-center gap-4 bg-[#10243a] px-6 py-3 text-base font-medium text-white hover:bg-[#42617a]"/><FreeSampleForm slug={latestEdition.slug} year={latestEdition.year} /></div>
                  <p className="mt-4 text-sm leading-relaxed text-[#526478]">{licenseNote}</p>
                </div>
              </div>
            </div>
          </Container>
        </section>
        <Section tone="light">
          <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
            <div><h2 className="text-3xl font-normal tracking-tight md:text-4xl">Inside the survey</h2><p className="mt-4 max-w-md leading-relaxed text-[#526478]">Proprietary research for directors, executives and compensation committees.</p></div>
            <ul className="grid gap-x-8 sm:grid-cols-2">{surveyHighlights.map((h,i)=><li key={h} className="flex gap-3 border-t border-[#d5dde5] py-5 leading-relaxed"><span aria-hidden="true" className="text-sm text-[#526478]">0{i+1}</span><span>{h}</span></li>)}</ul>
          </div>
        </Section>
        <section id="editions" className="bg-[#f4f7fa] py-12 md:py-20">
          <Container>
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[#c5d1dc] pb-6"><div><h2 className="text-3xl font-normal tracking-tight md:text-5xl">Previous editions</h2><p className="mt-3 text-[#526478]">Explore historical compensation data and trends.</p></div><span className="text-sm text-[#526478]">{reportEditions.length-1} editions</span></div>
            <ul className="divide-y divide-[#c5d1dc] border-b border-[#c5d1dc]">
              {reportEditions.slice(1).map(e=><li key={e.slug} id={e.slug} className="grid scroll-mt-28 grid-cols-[70px_1fr] items-center gap-x-4 gap-y-3 py-5 sm:grid-cols-[110px_1fr_auto_auto] sm:gap-x-6">
                <div className="flex h-16 items-center justify-center overflow-hidden bg-[#e0e8ef] p-2 sm:h-20"><Image src={e.coverImage.url} alt={`${e.year} survey cover`} width={e.coverImage.width} height={e.coverImage.height} className="max-h-full w-full object-contain" /></div>
                <div><h3 className="text-xl font-medium tracking-tight sm:text-2xl">{e.year} survey</h3><p className="mt-1 text-sm text-[#526478]">{e.editionOrdinal} annual edition · Digital PDF</p></div>
                <span className="text-lg font-medium">{e.price}</span>
                <BuyReportButton slug={e.slug} label={"Add "+e.year+" to cart"} className="inline-flex min-h-[44px] items-center justify-between gap-3 border border-[#10243a] px-4 py-2 text-sm font-medium text-[#10243a] transition-colors hover:bg-[#10243a] hover:text-white sm:min-w-[174px]"/>
              </li>)}
            </ul>
          </Container>
        </section>
        <section className="border-t border-[#d5dde5] bg-white py-10 md:py-14"><Container className="flex flex-wrap items-center justify-between gap-6"><div><h2 className="text-2xl font-medium tracking-tight md:text-3xl">Need a custom compensation benchmark?</h2><p className="mt-2 max-w-xl text-[#526478]">Talk to us about company-specific research or enterprise licensing.</p></div><Link href="/contact" className="btn-primary">Contact us <span aria-hidden="true"> <Icon name="arrow-right" size={16} className="inline-block" /></span></Link></Container></section>
      </main>
      <Footer />
    </>
  );
}
