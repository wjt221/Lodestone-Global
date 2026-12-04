import Link from "next/link";
import { practices } from "@/lib/ecosystem-content";
import { BUSINESSES } from "@/lib/businesses";
import { e3Capabilities, e3ModelSteps, e3Phases, e3Roles, e3Audiences, e3Economics } from "@/lib/practice-content";
import { Cta, ctaClass, CtaArrow } from "@/components/ui/Cta";
import { Ecosystem } from "@/components/Ecosystem";
import { Compass } from "./interactive";
import { W, SectionHead, TextLink, Disclosure } from "./shared";

const p = practices.e3;
const cta = BUSINESSES.e3.cta;
const section = (id: string) => p.sections.find((s) => s.id === id)!;

/**
 * The operating model as a diagram: the CEO and management team at the
 * centre, the three operating partner roles around them, and E3 Compass
 * underneath as the shared record. Drawn in HTML so it reflows on phones.
 */
export function OperatingModel({ compact = false }: { compact?: boolean }) {
  const role = (r: (typeof e3Roles)[number]) => (
    <div className="border border-[#3B6A86] bg-ink p-4">
      <p className="font-medium text-white">{r.name}</p>
      {!compact && <p className="mt-1 text-sm leading-snug text-on-navy">{r.oneLine}</p>}
      <p className="mt-2 text-xs text-accent-e3-soft">{r.when}</p>
    </div>
  );
  return (
    <figure className="text-white" aria-label="How E3 works with a company: three operating partner roles and E3 Compass around the CEO and management team">
      <div className="grid gap-3 sm:grid-cols-[1fr_1.15fr_1fr] sm:items-center">
        <div className="sm:order-1">{role(e3Roles[1])}</div>
        <div className="sm:order-2">
          <div className="border-2 border-accent-e3-soft bg-navy px-5 py-6 text-center">
            <p className="font-serif text-xl leading-tight">CEO & management team</p>
            <p className="mt-2 text-sm text-on-navy">Own the business, the plan and the decisions</p>
          </div>
          <div className="hidden justify-center sm:flex" aria-hidden="true">
            <span className="h-6 w-px bg-[#3B6A86]" />
          </div>
        </div>
        <div className="sm:order-3">{role(e3Roles[2])}</div>
      </div>
      <div className="mt-3 grid gap-3 sm:grid-cols-[1fr_1.15fr_1fr]">
        <div className="sm:col-start-2">{role(e3Roles[0])}</div>
      </div>
      <div className="mt-3 border border-dashed border-accent-e3-soft px-4 py-3 text-center text-sm">
        <span className="font-medium">E3 Compass</span>
        <span className="text-on-navy"> · thesis, priorities, commitments and evidence, shared by everyone above</span>
      </div>
    </figure>
  );
}

export function E3Home() {
  const approach = section("approach");
  const compass = section("compass");
  const expertise = section("functional-expertise");
  const network = section("network");
  const membership = section("membership");
  return (
    <>
      {/* Hero: proposition, CTA and the model itself, so the visitor sees how E3 works before scrolling. */}
      <section className="bg-navy text-white">
        <div className={`${W} grid gap-10 py-12 md:py-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] lg:items-center lg:gap-16 lg:py-16`}>
          <div>
            <p className="text-[0.95rem] font-medium text-accent-e3-soft">E3 Scale Network</p>
            <h1 className="mt-4 max-w-[17ch] text-balance font-serif text-[clamp(2.3rem,4.1vw,3.8rem)] leading-[1.05] tracking-[-0.015em]">{p.headline}</h1>
            <p className="mt-5 max-w-[36rem] text-lg leading-relaxed text-on-navy">{p.lead}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Cta href={cta.href} tone="dark">{cta.label}</Cta>
              <Link href="#model" className={ctaClass("text", "dark")}>
                How the model works <CtaArrow />
              </Link>
            </div>
          </div>
          <OperatingModel compact />
        </div>
        <div className="border-t border-white/15">
          <ul className={`${W} grid sm:grid-cols-2 lg:grid-cols-4`}>
            {e3Capabilities.map((c, i) => (
              <li key={c.name} className={`py-5 sm:pr-6 ${i > 0 ? "border-t border-white/15 sm:border-t-0" : ""} lg:border-l lg:border-white/15 lg:pl-6 lg:first:border-l-0 lg:first:pl-0`}>
                <p className="font-medium">{c.name}</p>
                <p className="mt-1 text-sm leading-snug text-on-navy">{c.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* What E3 is, and is not */}
      <section className="bg-white">
        <div className={`${W} grid gap-10 py-16 md:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16`}>
          <div>
            <h2 className="max-w-xl font-serif text-display-2">{p.problemTitle}</h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate">{p.problem}</p>
          </div>
          <table className="w-full self-start border-collapse text-left">
            <caption className="sr-only">How E3 differs from other forms of outside help</caption>
            <thead>
              <tr className="border-b-2 border-ink text-sm">
                <th scope="col" className="py-3 pr-4 font-medium text-slate">Often</th>
                <th scope="col" className="py-3 font-medium">With E3</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["A consultant delivers recommendations and leaves", "Operating partners stay to help management execute, and are measured on results"],
                ["A coach works with the CEO alone", "The CEO and leadership team are developed together, around real decisions"],
                ["A CEO peer group offers perspective", "Peer forums sit alongside a dedicated operating partnership and specialist bench"],
                ["Fees are paid regardless of outcome", "E3's meaningful upside depends on growth in enterprise value"],
              ].map(([a, b]) => (
                <tr key={a} className="border-b border-line align-top">
                  <td className="py-4 pr-4 text-slate">{a}</td>
                  <td className="py-4 font-medium">{b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* The model: six steps grouped into Envision, Execute, Expand */}
      <section id="model" className="scroll-mt-20 bg-mist">
        <div className={`${W} py-16 md:py-20`}>
          <SectionHead
            title="How the E3 model works"
            intro="A value creation discipline run with management, not delivered to it. Each step has an output the owner can see and hold us to."
          />
          <div className="mt-12 grid gap-px border border-line bg-line lg:grid-cols-3">
            {e3Phases.map((ph, pi) => {
              const steps = pi === 0 ? e3ModelSteps.slice(0, 3) : pi === 1 ? e3ModelSteps.slice(3, 5) : e3ModelSteps.slice(5);
              const offset = pi === 0 ? 0 : pi === 1 ? 3 : 5;
              return (
                <div key={ph.name} className="bg-white p-6 md:p-8">
                  <div className="flex items-baseline justify-between gap-4 border-b-2 border-accent-e3 pb-3">
                    <h3 className="font-serif text-2xl">{ph.name}</h3>
                    <span className="text-sm text-slate">{ph.months}</span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate">{ph.body}</p>
                  <ol className="mt-6 space-y-5">
                    {steps.map((s, i) => (
                      <li key={s.step} className="grid grid-cols-[2rem_1fr]">
                        <span className="tabular-nums text-sm text-accent-e3">{String(offset + i + 1).padStart(2, "0")}</span>
                        <div>
                          <p className="font-medium">{s.step}</p>
                          <p className="mt-1 text-sm leading-relaxed text-slate">{s.body}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              );
            })}
          </div>
          <div className="mt-8">
            <TextLink href={`${p.href}/approach`}>{approach.title} in detail</TextLink>
          </div>
        </div>
      </section>

      {/* Operating partners: three roles, defined by what they do, when, and what they are not */}
      <section id="operating-partners" className="scroll-mt-20 bg-white">
        <div className={`${W} py-16 md:py-20`}>
          <SectionHead title="Three operating partner roles" intro={section("operating-partners").intro} />
          <div className="relative mt-12 overflow-x-auto">
            <table className="w-full min-w-[760px] border-collapse text-left">
              <caption className="sr-only">The three E3 operating partner roles</caption>
              <thead>
                <tr className="border-b-2 border-ink text-sm text-slate">
                  <th scope="col" className="w-[22%] py-3 pr-6 font-medium">Role</th>
                  <th scope="col" className="w-[38%] py-3 pr-6 font-medium">What they do</th>
                  <th scope="col" className="w-[18%] py-3 pr-6 font-medium">When</th>
                  <th scope="col" className="py-3 font-medium">What they are not</th>
                </tr>
              </thead>
              <tbody>
                {e3Roles.map((r) => (
                  <tr key={r.name} className="border-b border-line align-top">
                    <th scope="row" className="py-6 pr-6 text-left font-normal">
                      <span className="block font-serif text-xl leading-tight">{r.name}</span>
                      <span className="mt-1 block text-sm text-accent-e3">{r.oneLine}</span>
                    </th>
                    <td className="py-6 pr-6 leading-relaxed">{r.body}</td>
                    <td className="py-6 pr-6 text-sm text-slate">{r.when}</td>
                    <td className="py-6 text-sm leading-relaxed text-slate">{r.not}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-8">
            <TextLink href={`${p.href}/operating-partners`}>About our operating partners</TextLink>
          </div>
        </div>
      </section>

      {/* Functional expertise */}
      <section id="functional-expertise" className="scroll-mt-20 border-t border-line bg-white">
        <div className={`${W} py-16 md:py-20`}>
          <SectionHead title="Specialist expertise when the problem calls for it" intro={expertise.intro} />
          <ul className="mt-10 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
            {expertise.items.map((it) => (
              <li key={it.title} className="bg-white p-6">
                <h3 className="font-medium">{it.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate">{it.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Compass */}
      <section id="compass" className="scroll-mt-20 bg-navy text-white">
        <div className={`${W} py-16 md:py-20`}>
          <SectionHead title="E3 Compass" intro={compass.intro} tone="dark" />
          <div className="mt-12">
            <Compass items={compass.items.slice(0, 4)} thesis={compass.items[4]} />
          </div>
          <div className="mt-10">
            <TextLink href={`${p.href}/compass`} tone="dark">How Compass supports the partnership</TextLink>
          </div>
        </div>
      </section>

      {/* Economics */}
      <section id="economics" className="scroll-mt-20 bg-paper">
        <div className={`${W} py-16 md:py-20`}>
          <SectionHead
            title={e3Economics.title}
            intro={
              <>
                {e3Economics.body.map((b) => (
                  <p key={b} className="mb-4 last:mb-0">{b}</p>
                ))}
              </>
            }
          />
          <dl className="mt-12 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {e3Economics.terms.map((t, i) => (
              <div key={t.term} className="bg-white p-6">
                <dt className="flex items-baseline gap-3">
                  <span className="tabular-nums text-sm text-accent-e3">{i + 1}</span>
                  <span className="font-medium">{t.term}</span>
                </dt>
                <dd className="mt-2 text-sm leading-relaxed text-slate">{t.body}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <p className="border-l-2 border-accent-e3 pl-5 leading-relaxed">{e3Economics.objective}</p>
            <p className="text-sm leading-relaxed text-slate">{e3Economics.disclaimer}</p>
          </div>
        </div>
      </section>

      {/* Who E3 works with */}
      <section id="who-we-work-with" className="scroll-mt-20 bg-white">
        <div className={`${W} py-16 md:py-20`}>
          <SectionHead title="Who E3 works with" intro="Four distinct relationships, each with its own terms and its own way in." />
          <div className="mt-12 grid gap-px border border-line bg-line md:grid-cols-2">
            {e3Audiences.map((a) => (
              <article key={a.id} className="flex flex-col bg-white p-6 md:p-8">
                <h3 className="font-serif text-2xl leading-tight">{a.name}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-slate">{a.body}</p>
                <div className="mt-6">
                  <TextLink href={a.href}>{a.action}</TextLink>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Community */}
      <section id="network" className="scroll-mt-20 bg-mist">
        <div className={`${W} grid gap-10 py-16 md:py-20 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16`}>
          <div>
            <h2 className="max-w-md font-serif text-display-2">A selective community of owners</h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-slate">{network.intro}</p>
            <p className="mt-3 text-sm text-slate">The size of the community is an ambition, not a current membership figure.</p>
            <div className="mt-8">
              <TextLink href={`${p.href}/network`}>Community and academy</TextLink>
            </div>
          </div>
          <ul className="grid gap-px self-start border border-line bg-line sm:grid-cols-2">
            {network.items.map((it) => (
              <li key={it.title} className="bg-white p-6">
                <h3 className="font-medium">{it.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate">{it.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Membership */}
      <section id="membership" className="scroll-mt-20 bg-navy text-white">
        <div className={`${W} grid gap-10 py-16 md:py-20 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16`}>
          <div>
            <h2 className="max-w-md font-serif text-display-2">How members are selected</h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-on-navy">{membership.intro}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Cta href={cta.href} tone="dark">{cta.label}</Cta>
            </div>
          </div>
          <ol className="self-start border-t border-white/20">
            {membership.items.map((it, i) => (
              <li key={it.title} className="grid grid-cols-[2.5rem_1fr] border-b border-white/20 py-5">
                <span className="tabular-nums text-sm text-accent-e3-soft">0{i + 1}</span>
                <div>
                  <h3 className="font-medium">{it.title}</h3>
                  <p className="mt-1 leading-relaxed text-on-navy">{it.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Ecosystem focus="e3" tone="paper" />

      <Disclosure>
        <p>{p.disclosure}</p>
      </Disclosure>
    </>
  );
}

