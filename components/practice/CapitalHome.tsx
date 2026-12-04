import Image from "next/image";
import Link from "next/link";
import { practices } from "@/lib/ecosystem-content";
import { BUSINESSES } from "@/lib/businesses";
import {
  capitalDifferentiators,
  capitalProcess,
  strategyStatus,
  capitalPathways,
  transactions,
  TRANSACTION_NOTE,
} from "@/lib/practice-content";
import { Cta, ctaClass, CtaArrow } from "@/components/ui/Cta";
import { Ecosystem } from "@/components/Ecosystem";
import { W, SectionHead, TextLink, Disclosure } from "./shared";

const p = practices.capital;
const cta = BUSINESSES.capital.cta;
const section = (id: string) => p.sections.find((s) => s.id === id)!;

/** Short mandate labels, in strategy order. Descriptive only, drawn from each strategy's description. */
const MANDATE = ["Emerging managers", "Tactical, time-sensitive opportunities", "Platform building", "Complex real estate", "E3 investment rights"];

const STATUS_LABEL = { active: "Active", development: "In development" } as const;

export function StrategyTable() {
  const items = section("strategies").items;
  return (
    <div className="relative overflow-x-auto">
      <table className="w-full min-w-[720px] border-collapse text-left">
        <caption className="sr-only">Lodestone Capital investment strategies</caption>
        <thead>
          <tr className="border-b-2 border-ink text-sm text-slate">
            <th scope="col" className="w-[26%] py-3 pr-6 font-medium">Strategy</th>
            <th scope="col" className="w-[20%] py-3 pr-6 font-medium">Focus</th>
            <th scope="col" className="py-3 font-medium">Mandate</th>
          </tr>
        </thead>
        <tbody>
          {items.map((it, i) => {
            const status = strategyStatus[it.title];
            return (
              <tr key={it.title} className="border-b border-line align-top">
                <th scope="row" className="py-5 pr-6 text-left font-normal">
                  <span className="block font-serif text-xl leading-tight">{it.title}</span>
                  {status ? (
                    <span className="mt-2 inline-block border border-accent-capital px-2 py-0.5 text-xs font-medium text-accent-capital">
                      {STATUS_LABEL[status]}
                    </span>
                  ) : null}
                </th>
                <td className="py-5 pr-6 text-sm font-medium">{MANDATE[i]}</td>
                <td className="py-5 leading-relaxed text-slate">{it.body}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export function TransactionRecord() {
  return (
    <div className="grid gap-10">
      {transactions.map((t) => (
        <article key={t.name} className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-14">
          <div>
            <div className="relative aspect-[4/3] overflow-hidden bg-ink">
              <Image src={t.image.src} alt={t.image.alt} fill sizes="(min-width:1024px) 38vw, 100vw" className="object-cover" />
            </div>
            <p className="mt-3 text-sm text-slate">{t.date}{t.strategy ? ` · ${t.strategy}` : ""}</p>
          </div>
          <div>
            <h3 className="font-serif text-3xl">{t.name}</h3>
            <dl className="mt-6 border-t border-line">
              {(
                [
                  ["The business", t.business],
                  ["The opportunity", t.opportunity],
                  ["Investment rationale", t.rationale],
                  ["Lodestone's role", t.role],
                ] as const
              ).map(([k, v]) => (
                <div key={k} className="grid gap-1 border-b border-line py-4 sm:grid-cols-[11rem_1fr] sm:gap-6">
                  <dt className="text-sm font-medium text-accent-capital">{k}</dt>
                  <dd className="leading-relaxed">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-6">
              <TextLink href={t.href}>Read the announcement</TextLink>
            </div>
          </div>
        </article>
      ))}
      <p className="text-sm text-slate">{TRANSACTION_NOTE}</p>
    </div>
  );
}

export function CapitalHome() {
  const latest = transactions[0];
  return (
    <>
      {/* Hero: light, warm ground and an operating asset, distinct from the navy heroes of Global and E3. */}
      <section className="bg-paper">
        <div className="mx-auto grid max-w-[1440px] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
          <div className="flex flex-col justify-center px-5 py-12 md:px-10 md:py-14 lg:py-16 lg:pr-14">
            <p className="text-[0.95rem] font-medium text-accent-capital">Lodestone Capital</p>
            <h1 className="mt-4 max-w-[18ch] text-balance font-serif text-[clamp(2.3rem,4.1vw,3.8rem)] leading-[1.05] tracking-[-0.015em]">{p.headline}</h1>
            <p className="mt-5 max-w-[36rem] text-lg leading-relaxed text-slate">{p.lead}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Cta href={cta.href}>{cta.label}</Cta>
              <Link href="#strategies" className={ctaClass("text", "light")}>
                Investment strategies <CtaArrow />
              </Link>
            </div>
          </div>
          <div className="relative min-h-[240px] sm:min-h-[320px] lg:min-h-[500px]">
            <Image
              src="/images/lfa/private-investments.webp"
              alt="The production floor of an industrial operating business"
              fill
              priority
              sizes="(min-width:1024px) 46vw, 100vw"
              className="object-cover"
            />
            <span className="absolute right-3 top-3 bg-white/90 px-2 py-1 text-xs text-slate">Illustrative image</span>
            <Link
              href="#transactions"
              className="group absolute bottom-0 left-0 hidden max-w-[340px] bg-white p-5 text-ink lg:block"
            >
              <span className="text-xs font-semibold uppercase tracking-[0.12em] text-slate">Latest transaction · {latest.date}</span>
              <span className="mt-2 block font-serif text-2xl">{latest.name}</span>
              <span className="mt-1 block text-sm leading-snug">Lodestone Capital led a $7 million investment in a family-built global supply chain partner.</span>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium underline underline-offset-4">
                Transaction details <CtaArrow />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Six differentiators */}
      <section id="philosophy" className="scroll-mt-20 bg-white">
        <div className={`${W} py-16 md:py-20`}>
          <SectionHead title={p.problemTitle} intro={p.problem} />
          <ol className="mt-12 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {capitalDifferentiators.map((d, i) => (
              <li key={d.name} className="bg-white p-6 md:p-8">
                <span className="tabular-nums text-sm text-accent-capital">0{i + 1}</span>
                <h3 className="mt-3 font-serif text-xl leading-tight">{d.name}</h3>
                <p className="mt-3 leading-relaxed text-slate">{d.body}</p>
              </li>
            ))}
          </ol>
          <div className="mt-8">
            <TextLink href={`${p.href}/philosophy`}>Investment philosophy</TextLink>
          </div>
        </div>
      </section>

      {/* How the ecosystem combines in the investment process */}
      <section id="process" className="scroll-mt-20 bg-navy text-white">
        <div className={`${W} py-16 md:py-20`}>
          <SectionHead
            title="Operating and governance expertise, at every stage of an investment"
            intro="Lodestone Capital makes the investment decision. Lodestone Global and E3 contribute what they know about governance and operations, where relevant and where the company wants it."
            tone="dark"
          />
          <div className="relative mt-12 overflow-x-auto">
            <table className="w-full min-w-[820px] border-collapse text-left">
              <caption className="sr-only">Contribution of each Lodestone business at each stage of an investment</caption>
              <thead>
                <tr>
                  <td className="w-[16%]" />
                  {capitalProcess.stages.map((s, i) => (
                    <th key={s} scope="col" className="border-b border-white/25 px-4 pb-3 text-left font-normal">
                      <span className="block text-sm tabular-nums text-accent-capital-soft">0{i + 1}</span>
                      <span className="font-serif text-xl">{s}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {capitalProcess.lanes.map((lane) => {
                  const b = BUSINESSES[lane.business];
                  return (
                    <tr key={lane.business} className="border-b border-white/15 align-top">
                      <th scope="row" className="py-5 pr-4 text-left font-medium">
                        <span className="block h-1 w-8" style={{ backgroundColor: b.accentSoft }} aria-hidden="true" />
                        <span className="mt-3 block">{b.name}</span>
                      </th>
                      {lane.cells.map((c, i) => (
                        <td key={i} className="px-4 py-5 text-sm leading-relaxed text-on-navy">
                          {c ? (
                            <span className="block border-l-2 pl-3" style={{ borderColor: b.accentSoft }}>{c}</span>
                          ) : (
                            <span className="sr-only">No role</span>
                          )}
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="mt-6 max-w-3xl text-sm text-on-navy">{capitalProcess.note}</p>
        </div>
      </section>

      {/* Strategies */}
      <section id="strategies" className="scroll-mt-20 bg-white">
        <div className={`${W} py-16 md:py-20`}>
          <SectionHead title="Investment strategies" intro={section("strategies").intro} />
          <div className="mt-12">
            <StrategyTable />
          </div>
          <p className="mt-6 max-w-3xl text-sm leading-relaxed text-slate">
            Strategies may be at different stages of formation and availability. Information about any strategy is provided only to
            eligible investors through its definitive offering documents.
          </p>
        </div>
      </section>

      {/* Selected transaction */}
      <section id="transactions" className="scroll-mt-20 bg-paper">
        <div className={`${W} py-16 md:py-20`}>
          <h2 className="font-serif text-display-2">Selected transactions</h2>
          <div className="mt-10">
            <TransactionRecord />
          </div>
        </div>
      </section>

      {/* Pathways */}
      <section id="work-with-us" className="scroll-mt-20 bg-white">
        <div className={`${W} py-16 md:py-20`}>
          <SectionHead title="Working with Lodestone Capital" intro="Three ways in. Each inquiry goes directly to the Lodestone Capital team." />
          <div className="mt-12 grid gap-px border border-line bg-line md:grid-cols-3">
            {capitalPathways.map((pw) => (
              <article key={pw.id} className="flex flex-col bg-white p-6 md:p-8">
                <h3 className="font-serif text-2xl leading-tight">{pw.name}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-slate">{pw.body}</p>
                <div className="mt-6">
                  <TextLink href={`/contact?business=capital&audience=${pw.id}`}>{pw.action}</TextLink>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Ecosystem focus="capital" tone="paper" />

      <Disclosure id="disclosures" title="Important information">
        <p>{p.disclosure}</p>
        <p>
          Investments in Lodestone Capital vehicles are available only to investors who meet the applicable eligibility requirements,
          such as accredited investor or qualified purchaser standards, and only through definitive offering documents. Nothing on this
          site is an offer to sell, or a solicitation of an offer to buy, any security.
        </p>
        <p>
          Lodestone Capital&rsquo;s investment activities are separate from the advisory services of Lodestone Family Advisors, LLC, an
          SEC-registered investment adviser. Any relationship between them is subject to the conflicts disclosures described in Lodestone
          Family Advisors&rsquo; Form ADV.
        </p>
      </Disclosure>
    </>
  );
}
