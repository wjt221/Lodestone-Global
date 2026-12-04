import Image from "next/image";
import Link from "next/link";
import { practices } from "@/lib/ecosystem-content";
import { BUSINESSES } from "@/lib/businesses";
import { lfaProblems, lfaSolutions, hypotheticalBalanceSheet as hb, lfaCoordination, lfaRegulatory } from "@/lib/practice-content";
import { Cta, ctaClass, CtaArrow } from "@/components/ui/Cta";
import { Ecosystem } from "@/components/Ecosystem";
import { FamilyCycle } from "./interactive";
import { W, SectionHead, TextLink, Label } from "./shared";

const p = practices.lfa;
const cta = BUSINESSES.lfa.cta;
const section = (id: string) => p.sections.find((s) => s.id === id)!;
const pct = (v: number) => Math.round((v / hb.total) * 100);

/**
 * Hypothetical consolidated balance sheet and the observations an investment
 * office would draw from it. Single-hue ranked bars (magnitude), values
 * labelled directly, and a table underneath for screen readers.
 */
export function OversightIllustration() {
  const groups = [...hb.groups].sort((a, b) => b.value - a.value);
  const max = groups[0].value;
  const liquid = hb.groups.filter((g) => g.liquidity === "Daily").reduce((s, g) => s + g.value, 0);
  const stats = [
    { label: "Total family balance sheet", value: `$${hb.total}M` },
    { label: "Available daily", value: `${pct(liquid)}%` },
    { label: "Unfunded commitments", value: `$${hb.unfunded}M` },
    { label: "Annual family spending", value: `$${hb.annualSpending}M` },
  ];
  return (
    <figure className="border border-line bg-white">
      <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-line px-5 py-4 md:px-8">
        <figcaption className="font-medium">{hb.family}: consolidated view</figcaption>
        <Label>Hypothetical illustration</Label>
      </div>
      <dl className="grid grid-cols-2 border-b border-line lg:grid-cols-4">
        {stats.map((s, i) => (
          <div key={s.label} className={`px-5 py-5 md:px-8 ${i % 2 ? "border-l border-line" : ""} ${i >= 2 ? "border-t border-line lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}>
            <dt className="text-sm text-slate">{s.label}</dt>
            <dd className="mt-1 font-serif text-3xl">{s.value}</dd>
          </div>
        ))}
      </dl>
      <div className="relative grid gap-8 px-5 py-6 md:px-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-12">
        <div>
          <p className="text-sm font-medium">Where the wealth sits ($ millions)</p>
          <ul className="mt-4 space-y-3" aria-hidden="true">
            {groups.map((g) => (
              <li key={g.name} className="grid grid-cols-[minmax(0,11rem)_1fr] items-center gap-3 text-sm sm:grid-cols-[minmax(0,15rem)_1fr]">
                <span className="leading-snug">{g.name}</span>
                <span className="flex items-center gap-2">
                  <span className="h-3 rounded-r-[4px] bg-accent-lfa" style={{ width: `${(g.value / max) * 78}%` }} />
                  <span className="tabular-nums text-slate">{g.value}</span>
                </span>
              </li>
            ))}
          </ul>
          <div className="sr-only">
          <table>
            <caption>Hypothetical family balance sheet, $ millions</caption>
            <thead>
              <tr><th scope="col">Holding</th><th scope="col">Value ($M)</th><th scope="col">Share</th><th scope="col">Liquidity</th></tr>
            </thead>
            <tbody>
              {groups.map((g) => (
                <tr key={g.name}><th scope="row">{g.name}</th><td>{g.value}</td><td>{pct(g.value)}%</td><td>{g.liquidity}</td></tr>
              ))}
            </tbody>
          </table>
          </div>
        </div>
        <div>
          <p className="text-sm font-medium">What the consolidated view shows</p>
          <ul className="mt-4 divide-y divide-line border-y border-line">
            {hb.observations.map((o) => (
              <li key={o.flag} className="py-3">
                <p className="text-sm font-semibold text-accent-lfa">{o.flag}</p>
                <p className="mt-1 text-sm leading-relaxed">{o.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="border-t border-line px-5 py-3 text-xs leading-relaxed text-slate md:px-8">
        A hypothetical family created to show the format of consolidated oversight. It does not represent any client, actual holdings or results.
      </p>
    </figure>
  );
}

/** Who does what: the family, its CFO, LFA, custodians, external managers and professional advisors. */
export function Coordination() {
  const [family, cfo, lfa, custodians, managers, advisors] = lfaCoordination;
  const box = (c: (typeof lfaCoordination)[number], strong = false) => (
    <div className={`h-full p-5 ${strong ? "bg-accent-lfa text-white" : "border border-line bg-white"}`}>
      <p className={strong ? "font-serif text-xl" : "font-medium"}>{c.who}</p>
      <p className={`mt-2 text-sm leading-relaxed ${strong ? "text-white" : "text-slate"}`}>{c.role}</p>
    </div>
  );
  const connector = (
    <div className="flex justify-center" aria-hidden="true">
      <span className="h-6 w-px bg-[#9DB5A2]" />
    </div>
  );
  return (
    <div role="group" aria-label="How the family, its CFO, LFA, custodians, external managers and professional advisors work together">
      <div className="mx-auto max-w-md">{box(family)}</div>
      {connector}
      <div className="grid gap-3 md:grid-cols-[1fr_1.3fr_1fr] md:items-stretch">
        <div className="md:order-1">{box(cfo)}</div>
        <div className="md:order-2">{box(lfa, true)}</div>
        <div className="md:order-3">{box(advisors)}</div>
      </div>
      {connector}
      <div className="mx-auto grid max-w-3xl gap-3 sm:grid-cols-2">
        {box(custodians)}
        {box(managers)}
      </div>
    </div>
  );
}

export function LfaRegulatory() {
  return (
    <section id="disclosures" className="scroll-mt-20 border-t border-line bg-paper" aria-labelledby="disclosures-title">
      <div className={`${W} grid gap-6 py-12 lg:grid-cols-[minmax(0,0.6fr)_minmax(0,1.4fr)] lg:gap-16`}>
        <h2 id="disclosures-title" className="text-base font-semibold">Regulatory disclosures</h2>
        <div className="max-w-4xl space-y-3 text-sm leading-relaxed text-slate">
          <p>{p.disclosure}</p>
          <p>
            Information about Lodestone Family Advisors, LLC, including its Form ADV, is available on the SEC&rsquo;s Investment Adviser
            Public Disclosure website.{" "}
            {lfaRegulatory.formAdvUrl || lfaRegulatory.formCrsUrl
              ? "Our current client disclosure documents are linked below."
              : "Our Form ADV Part 2 brochure and Form CRS are available on request."}
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 pt-1">
            <li>
              <a href={lfaRegulatory.adviserInfoUrl} className="inline-flex items-center gap-1 font-medium text-ink underline underline-offset-4" target="_blank" rel="noopener noreferrer">
                SEC Investment Adviser Public Disclosure <CtaArrow external /><span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            {lfaRegulatory.formAdvUrl ? (
              <li><a href={lfaRegulatory.formAdvUrl} className="font-medium text-ink underline underline-offset-4">Form ADV Part 2A</a></li>
            ) : null}
            {lfaRegulatory.formCrsUrl ? (
              <li><a href={lfaRegulatory.formCrsUrl} className="font-medium text-ink underline underline-offset-4">Form CRS</a></li>
            ) : null}
            <li>
              <Link href="/contact?business=lfa&audience=professional" className="font-medium text-ink underline underline-offset-4">Request disclosure documents</Link>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export function LfaHome() {
  const office = section("investment-office");
  const howWeWork = section("how-we-work");
  return (
    <>
      {/* Hero: image left, text right, on white: the quietest of the four compositions. */}
      <section className="bg-white">
        <div className="mx-auto grid max-w-[1440px] lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
          <div className="relative order-2 min-h-[240px] sm:min-h-[320px] lg:order-1 lg:min-h-[520px]">
            <Image
              src="/images/lfa/family-hero.webp"
              alt="Three generations of a family together on a terrace overlooking the coast"
              fill
              priority
              sizes="(min-width:1024px) 46vw, 100vw"
              className="object-cover"
            />
            <span className="absolute left-3 top-3 bg-white/90 px-2 py-1 text-xs text-slate">Illustrative image</span>
          </div>
          <div className="order-1 flex flex-col justify-center px-5 py-12 md:px-10 md:py-14 lg:order-2 lg:py-16 lg:pl-14">
            <p className="text-[0.95rem] font-medium text-accent-lfa">Lodestone Family Advisors</p>
            <h1 className="mt-4 max-w-[19ch] font-serif text-balance text-[clamp(2.3rem,4.1vw,3.8rem)] leading-[1.05] tracking-[-0.015em]">{p.headline}</h1>
            <p className="mt-5 max-w-[36rem] text-lg leading-relaxed text-slate">{p.lead}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Cta href={cta.href}>{cta.label}</Cta>
              <Link href="#how-we-work" className={ctaClass("text", "light")}>
                How an engagement begins <CtaArrow />
              </Link>
            </div>
          </div>
        </div>
        <div className="border-y border-line bg-mist">
          <dl className={`${W} grid sm:grid-cols-2 lg:grid-cols-4`}>
            {[
              ["Who we serve", "Entrepreneurial families, generally with $25 million to $1 billion in wealth"],
              ["How we are paid", "An agreed advisory fee, not product sales commissions"],
              ["Where assets stay", "With your existing custodians, where appropriate"],
              ["Regulation", "An SEC-registered investment adviser"],
            ].map(([k, v], i) => (
              <div key={k} className={`py-5 sm:pr-6 ${i > 0 ? "border-t border-line sm:border-t-0" : ""} lg:border-l lg:border-line lg:pl-6 lg:first:border-l-0 lg:first:pl-0`}>
                <dt className="text-sm text-slate">{k}</dt>
                <dd className="mt-1 font-medium leading-snug">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* The eight problems */}
      <section id="challenges" className="scroll-mt-20 bg-white">
        <div className={`${W} py-16 md:py-20`}>
          <SectionHead title={p.problemTitle} intro={p.problem} />
          <ol className="mt-12 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {lfaProblems.map((pr, i) => (
              <li key={pr.name} className="bg-white p-6">
                <span className="tabular-nums text-sm text-accent-lfa">0{i + 1}</span>
                <h3 className="mt-3 font-medium leading-snug">{pr.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate">{pr.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* What LFA does about them */}
      <section id="investment-office" className="scroll-mt-20 bg-mist">
        <div className={`${W} py-16 md:py-20`}>
          <SectionHead title="One investment office for the whole balance sheet" intro={office.intro} />
          <ul className="mt-12 border-t border-ink">
            {lfaSolutions.map((s) => (
              <li key={s.name} className="grid gap-2 border-b border-line py-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:gap-6">
                <Link href={s.href} className="group inline-flex items-center gap-2 font-serif text-xl hover:underline">
                  {s.name}
                  <CtaArrow />
                </Link>
                <p className="text-sm text-slate">
                  Addresses{" "}
                  {s.solves.map((n, i) => (
                    <span key={n}>
                      {i > 0 ? ", " : ""}
                      <span className="tabular-nums text-ink">0{n + 1}</span>
                    </span>
                  ))}
                  <span className="sr-only">: {s.solves.map((n) => lfaProblems[n].name).join("; ")}</span>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Consolidated oversight, illustrated */}
      <section id="oversight" className="scroll-mt-20 bg-white">
        <div className={`${W} py-16 md:py-20`}>
          <SectionHead
            title="Seeing the whole picture"
            intro="Most families have never seen their wealth on one page. A consolidated view of holdings, liquidity, commitments and costs is where better decisions start."
          />
          <div className="mt-12">
            <OversightIllustration />
          </div>
        </div>
      </section>

      {/* Coordination */}
      <section id="coordination" className="scroll-mt-20 bg-paper">
        <div className={`${W} py-16 md:py-20`}>
          <SectionHead
            title="Who does what"
            intro="LFA does not replace your CFO, custodians or attorneys. We make sure the investment decisions across all of them are coordinated, and that someone is accountable for the whole."
          />
          <div className="mt-12">
            <Coordination />
          </div>
        </div>
      </section>

      {/* Time back: the secondary message */}
      <section className="bg-navy text-white">
        <div className="mx-auto grid max-w-[1440px] lg:grid-cols-2">
          <div className="flex flex-col justify-center px-5 py-14 md:px-10 lg:py-20 lg:pr-16">
            <h2 className="font-serif text-display-2">Get your time back.</h2>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-on-navy">
              Running the family&rsquo;s wealth should not be a second full-time job. With an investment office accountable for the whole,
              you decide what matters and spend less time chasing managers, statements and capital calls.
            </p>
            <ul className="mt-8 grid max-w-lg gap-3 text-on-navy">
              {[
                "One point of accountability for investment decisions",
                "Fewer meetings, with better information in each",
                "Decisions made against a written policy, not case by case",
              ].map((t) => (
                <li key={t} className="border-l-2 border-accent-lfa-soft pl-4">{t}</li>
              ))}
            </ul>
          </div>
          <div className="relative min-h-[260px] lg:min-h-[460px]">
            <Image src="/images/lfa/time-back.webp" alt="A family walking along a path through the dunes to the beach" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
            <span className="absolute right-3 top-3 bg-white/90 px-2 py-1 text-xs text-slate">Illustrative image</span>
          </div>
        </div>
      </section>

      {/* Who we serve */}
      <section id="who-we-serve" className="scroll-mt-20 bg-white">
        <div className={`${W} py-16 md:py-20`}>
          <SectionHead title="Families at every stage of wealth" intro={section("who-we-serve").intro} />
          <div className="mt-12">
            <FamilyCycle items={section("who-we-serve").items} />
          </div>
        </div>
      </section>

      {/* Beyond the portfolio */}
      <section className="border-t border-line bg-white">
        <div className={`${W} py-16 md:py-20`}>
          <h2 className="font-serif text-display-2">Beyond the investment portfolio</h2>
          <div className="mt-10 grid gap-px border border-line bg-line md:grid-cols-2 lg:grid-cols-4">
            {["private-investments", "family-office", "trust-estate", "family-governance"].map((slug) => {
              const s = section(slug);
              return (
                <Link key={slug} href={`${p.href}/${slug}`} className="group flex flex-col bg-white p-6 hover:bg-mist">
                  <h3 className="font-serif text-xl leading-tight">{s.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-slate">{s.intro}</p>
                  <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium">Learn more <CtaArrow /></span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* How we begin */}
      <section id="how-we-work" className="scroll-mt-20 bg-mist">
        <div className={`${W} py-16 md:py-20`}>
          <SectionHead title="How an engagement begins" intro={howWeWork.intro} />
          <ol className="mt-12 grid gap-px border border-line bg-line md:grid-cols-5">
            {howWeWork.items.map((it, i) => (
              <li key={it.title} className="bg-white p-5">
                <span className="tabular-nums text-sm text-accent-lfa">0{i + 1}</span>
                <h3 className="mt-3 font-medium leading-snug">{it.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate">{it.body}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Cta href={cta.href}>{cta.label}</Cta>
            <p className="max-w-md text-sm text-slate">Please do not send account statements or other financial documents through the website. We will arrange a secure way to share them after an NDA is in place.</p>
          </div>
        </div>
      </section>

      <Ecosystem focus="lfa" tone="paper" />

      <LfaRegulatory />
    </>
  );
}
