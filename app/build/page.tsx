import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { WorkProducts } from "@/components/global/WorkProducts";
import { Cta, ctaClass, CtaArrow } from "@/components/ui/Cta";
import { Icon } from "@/components/ui/Icon";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/seo";
import { stages } from "@/lib/board-content";
import { BUSINESSES, canonicalUrl } from "@/lib/businesses";
import { articles } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Build Your Board | Private Company Board Formation",
  description:
    "What happens when you hire Lodestone Global to build a board: readiness, advisory versus fiduciary boards, the five-stage formation process, deliverables at each stage and how owners keep control.",
  alternates: { canonical: canonicalUrl("/build") },
};

const W = "mx-auto max-w-[1440px] px-5 md:px-10";
const cta = BUSINESSES.global.cta;

const readiness = [
  { sign: "You are preparing for growth, an acquisition or outside investment.", why: "Directors who have done it before reduce expensive first-time mistakes." },
  { sign: "The business depends heavily on the founder.", why: "A board helps build the management team and decision processes that let the owner step back." },
  { sign: "You want stronger accountability for strategy and results.", why: "A regular, independent forum turns plans into commitments." },
  { sign: "The company needs expertise management does not have.", why: "A director can bring experience you could not afford to hire full-time." },
  { sign: "Succession or a generational transition is on the horizon.", why: "A board gives family shareholders and the next generation a structured, neutral forum." },
];

const boardTypes = [
  { topic: "Role", advisory: "Advises the owner and management. Recommendations are not binding.", fiduciary: "Formally governs the company and owes legal duties to it and its shareholders." },
  { topic: "Authority", advisory: "The owner retains all decision rights.", fiduciary: "Holds authority defined by the company's governing documents and law; owners still control who sits on it." },
  { topic: "Liability", advisory: "Directors generally have limited legal exposure.", fiduciary: "Directors carry fiduciary liability; D&O insurance is usually needed." },
  { topic: "Typical fit", advisory: "Founder- and family-owned companies forming their first board.", fiduciary: "Companies with outside investors, lenders that require one, or preparing for a transaction." },
  { topic: "Setup", advisory: "Charter and agreements; can be established quickly.", fiduciary: "Changes to governing documents, with legal counsel." },
];

const control = [
  { title: "You choose the directors", body: "Lodestone identifies, assesses and introduces candidates. You make every appointment and every offer." },
  { title: "You define the mandate", body: "The charter sets what the board advises on, and lists the matters reserved for the owner." },
  { title: "You keep your equity", body: "Forming a board does not by itself require you to give up ownership. Any director equity is your decision." },
  { title: "You can change course", body: "Terms are set for a defined period and reviewed annually, so the board can evolve with the business." },
];

const faqs = [
  { q: "Will I lose control of my company?", a: "No. An advisory board advises; you retain decision rights. Even with a fiduciary board, owners control who is appointed, and the charter defines reserved matters. Board formation does not by itself require giving up equity." },
  { q: "Who appoints the directors?", a: "You do. Lodestone identifies, assesses and introduces candidates; the owner makes the final selection and offer." },
  { q: "Should we start with an advisory or a fiduciary board?", a: "It depends on your ownership, your investors and lenders, and the authority you want the board to hold. Many private companies start with an advisory board. We help you decide, with your legal counsel." },
  { q: "How large should the board be?", a: "It depends on the company. In our 2015 survey of 272 companies, the median board had six members, three of them independent. We design the board around what your strategy requires, not a formula." },
  { q: "How long does the process take?", a: "Timing depends mainly on strategic readiness and on candidate availability during board development. We agree a schedule with you at the outset and keep to it." },
  { q: "How should directors be paid?", a: "Our Private Company Board Compensation Survey informs a recommendation suited to your company's size, industry and circumstances." },
  { q: "What happens after the first meeting?", a: "We debrief with you, and can continue to facilitate meetings and run the annual board evaluation." },
];

export default function BuildPage() {
  const reading = ["advisory-board-readiness", "board-of-directors-fiduciary-or-advisory", "if-i-create-a-board-of-directors-am-i-still-in-charge"]
    .map((slug) => articles.find((a) => a.slug === slug))
    .filter((a): a is NonNullable<typeof a> => !!a);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Lodestone Global", path: "/" },
            { name: "Board advisory", path: "/governance-advisory" },
            { name: "Build your board", path: "/build" },
          ]),
          faqJsonLd(faqs),
        ]}
      />
      <Header brand="global" />
      <main id="main" className="bg-white text-ink">
        {/* Hero: text-led, with the stage index visible immediately. */}
        <section className="border-b border-line">
          <div className={`${W} grid gap-10 py-12 md:py-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16`}>
            <div>
              <Link href="/governance-advisory" className="inline-flex min-h-11 items-center gap-2 text-sm text-slate hover:text-ink">
                <Icon name="arrow-left" size={15} /> Board advisory services
              </Link>
              <h1 className="mt-4 max-w-[20ch] font-serif text-display-1">What happens when you hire us to build your board</h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate">
                We work back from your strategy to define what the board is for, recruit the independent directors who can deliver
                it and make the board effective from its first meeting. You remain in control throughout.
              </p>
              <div className="mt-8"><Cta href={cta.href}>{cta.label}</Cta></div>
            </div>
            <nav aria-label="On this page" className="self-end border-t-2 border-ink pt-4">
              <ol className="grid gap-0">
                {[
                  ["#readiness", "Is your company ready?"],
                  ["#board-types", "Advisory or fiduciary"],
                  ["#control", "How you keep control"],
                  ["#process", "The five stages and deliverables"],
                  ["#work-products", "Examples of our frameworks"],
                  ["#questions", "Questions owners ask"],
                ].map(([href, label], i) => (
                  <li key={href}>
                    <a href={href} className="group flex min-h-12 items-center justify-between gap-4 border-b border-line py-2 hover:bg-mist">
                      <span><span className="mr-3 text-sm tabular-nums text-slate">{String(i + 1).padStart(2, "0")}</span>{label}</span>
                      <Icon name="chevron-down" size={16} className="text-slate" />
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </div>
        </section>

        <section id="readiness" className="scroll-mt-20">
          <div className={`${W} grid gap-10 py-16 md:py-20 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20`}>
            <div>
              <h2 className="font-serif text-display-2">When a company is ready for a board</h2>
              <p className="mt-5 max-w-md text-lg leading-relaxed text-slate">
                Size alone is not the test. These are the situations in which owners most often find a board worthwhile. If a
                board is not yet right for you, the strategic review will tell you so.
              </p>
            </div>
            <ul className="border-t border-line">
              {readiness.map((r) => (
                <li key={r.sign} className="grid gap-2 border-b border-line py-5 md:grid-cols-[1.1fr_1fr] md:gap-8">
                  <p className="flex gap-3 text-lg font-medium"><Icon name="check" size={20} className="mt-1 text-accent-global" />{r.sign}</p>
                  <p className="leading-relaxed text-slate">{r.why}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="board-types" className="scroll-mt-20 bg-mist">
          <div className={`${W} py-16 md:py-20`}>
            <h2 className="font-serif text-display-2">Advisory or fiduciary board</h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate">
              The right structure depends on your ownership, investors and objectives. Many private companies begin with an
              advisory board and formalise later.
            </p>
            <div className="relative mt-10 overflow-x-auto">
              <table className="w-full min-w-[680px] border-collapse bg-white text-left">
                <thead>
                  <tr className="border-b-2 border-ink">
                    <th scope="col" className="w-[16%] p-4 text-sm font-medium text-slate"><span className="sr-only">Topic</span></th>
                    <th scope="col" className="p-4 font-serif text-xl font-normal">Advisory board</th>
                    <th scope="col" className="p-4 font-serif text-xl font-normal">Fiduciary board</th>
                  </tr>
                </thead>
                <tbody>
                  {boardTypes.map((r) => (
                    <tr key={r.topic} className="border-b border-line align-top">
                      <th scope="row" className="p-4 text-sm font-semibold">{r.topic}</th>
                      <td className="p-4 leading-relaxed">{r.advisory}</td>
                      <td className="p-4 leading-relaxed">{r.fiduciary}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-sm text-slate">General information, not legal advice. Your counsel should confirm the appropriate structure.</p>
          </div>
        </section>

        <section id="control" className="scroll-mt-20 bg-navy text-white">
          <div className={`${W} grid gap-10 py-16 md:py-20 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20`}>
            <div>
              <h2 className="font-serif text-display-2">You keep the decisions that matter</h2>
              <p className="mt-5 max-w-md text-lg leading-relaxed text-on-navy">
                The most common concern owners raise is control. A well-designed board adds judgment without taking away authority.
              </p>
            </div>
            <ul className="grid gap-px bg-white/15 sm:grid-cols-2">
              {control.map((c) => (
                <li key={c.title} className="bg-navy p-6 md:p-7">
                  <h3 className="font-serif text-2xl">{c.title}</h3>
                  <p className="mt-2 leading-relaxed text-on-navy">{c.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="process" className="scroll-mt-20">
          <div className={`${W} py-16 md:py-20`}>
            <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
              <h2 className="font-serif text-display-2">The five stages, and what you receive at each</h2>
              <p className="max-w-xl text-lg leading-relaxed text-slate">
                Most of the elapsed time sits in board development, where timing depends on candidate availability. We agree a
                schedule with you before we begin.
              </p>
            </div>
            <ol className="mt-12 border-t-2 border-ink">
              {stages.map((s, i) => (
                <li key={s.name} className="grid gap-6 border-b border-line py-9 lg:grid-cols-[4rem_minmax(0,1fr)_minmax(0,0.9fr)] lg:gap-10">
                  <span className="font-serif text-4xl text-accent-global">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="font-serif text-[1.85rem] leading-tight">{s.name}</h3>
                    <p className="mt-1 text-lg font-medium">{s.question}</p>
                    <p className="mt-4 max-w-2xl leading-relaxed text-slate">{s.body}</p>
                    {s.framework && (
                      <p className="mt-4 inline-block border border-line px-3 py-1 text-sm font-medium">{s.framework}</p>
                    )}
                  </div>
                  <div className="bg-mist p-5 md:p-6">
                    <h4 className="text-sm font-semibold">Work completed</h4>
                    <ul className="mt-2 grid gap-1.5">
                      {s.work.map((w) => (
                        <li key={w} className="flex gap-2 leading-snug"><Icon name="check" size={17} className="mt-0.5 text-accent-global" />{w}</li>
                      ))}
                    </ul>
                    <h4 className="mt-5 text-sm font-semibold">Deliverable</h4>
                    <p className="mt-1 leading-relaxed">{s.deliverable}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="work-products" className="scroll-mt-20 bg-mist">
          <div className={`${W} py-16 md:py-20`}>
            <h2 className="max-w-3xl font-serif text-display-2">Examples of the frameworks we use</h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate">
              Anonymised illustrations of the documents an owner receives during a board formation engagement.
            </p>
            <div className="mt-10"><WorkProducts /></div>
          </div>
        </section>

        <section className="bg-white">
          <div className={`${W} grid gap-10 py-16 md:grid-cols-2 md:py-20`}>
            {[
              { quote: "I want to thank you and your team for an incredible job at taking the lead in board design, development & my first few meetings. There was a lot of work to be done and you forced me to think about things that I otherwise would not have. The result has been outstanding!", name: "Donn Lux", role: "President & CEO, Luxco" },
              { quote: "Lodestone Global has been absolutely instrumental in the process of creating an Advisory Board for my family business.", name: "Jeff Tapick", role: "President & CEO, Martin Preferred Foods" },
            ].map((t) => (
              <figure key={t.name} className="border-l-2 border-accent-global pl-6">
                <blockquote className="font-serif text-[1.45rem] leading-snug">&ldquo;{t.quote}&rdquo;</blockquote>
                <figcaption className="mt-4"><span className="font-medium">{t.name}</span><span className="block text-sm text-slate">{t.role}</span></figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section id="questions" className="scroll-mt-20 border-t border-line">
          <div className={`${W} grid gap-10 py-16 md:py-20 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-20`}>
            <h2 className="font-serif text-display-2">Questions owners ask</h2>
            <div className="border-t border-line">
              {faqs.map((f) => (
                <details key={f.q} className="group border-b border-line">
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-4 text-lg font-medium [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <Icon name="plus" size={20} className="transition-transform group-open:rotate-45" />
                  </summary>
                  <p className="max-w-2xl pb-6 leading-relaxed text-slate">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {reading.length > 0 && (
          <section className="bg-paper">
            <div className={`${W} py-14`}>
              <h2 className="font-serif text-2xl">Further reading</h2>
              <ul className="mt-6 grid gap-6 md:grid-cols-3">
                {reading.map((a) => (
                  <li key={a.slug} className="border-t border-[#d9d4c8] pt-4">
                    <Link href={`/insights/${a.slug}`} className="group block">
                      <span className="text-lg font-medium group-hover:underline">{a.title}</span>
                      <span className="mt-2 block leading-relaxed text-slate">{a.summary}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <section className="bg-navy text-white">
          <div className={`${W} flex flex-col gap-6 py-14 lg:flex-row lg:items-center lg:justify-between`}>
            <h2 className="max-w-2xl font-serif text-display-2">Start with a strategic review</h2>
            <Cta href={cta.href} tone="dark">{cta.label}</Cta>
          </div>
        </section>
      </main>
      <Footer brand="global" />
    </>
  );
}
