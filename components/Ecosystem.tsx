import Link from "next/link";
import { BUSINESSES, BUSINESS_ORDER, type BusinessId } from "@/lib/businesses";
import { Icon } from "@/components/ui/Icon";

/**
 * The Lodestone ecosystem, drawn as a network rather than a sequence: the
 * entrepreneur and their family at the centre, the four businesses around
 * them, each connected to the centre and to its neighbours. An owner can
 * start with any one of them.
 *
 * One component for every domain. `focus` names the business whose page this
 * is: it is drawn first and in its own accent, and the practical examples are
 * re-ordered so the ones involving that business come first.
 */

const ROLE: Record<BusinessId, string> = {
  global: "A high-performing board that strengthens strategy, management and accountability.",
  e3: "Operating partners and specialist expertise that turn strategy into enterprise value.",
  capital: "Investment capital paired with governance and operating capability.",
  lfa: "A dedicated investment office for the family's wealth beyond the business.",
};

type Example = { from: BusinessId; to: BusinessId; title: string; body: string };

const EXAMPLES: Example[] = [
  {
    from: "global",
    to: "e3",
    title: "The board identifies a constraint. Operating expertise helps resolve it.",
    body: "A board concludes that pricing discipline is limiting margins. Management can address it with its own team or a consultant, or draw on an E3 Strategic Operating Partner who has led pricing work before. The board stays focused on oversight.",
  },
  {
    from: "e3",
    to: "capital",
    title: "A growth plan needs capital as well as execution.",
    body: "An E3 member's plan includes an acquisition. The owner can raise capital from any source; Lodestone Capital can evaluate the opportunity with an understanding of the business that a new investor would take months to build.",
  },
  {
    from: "capital",
    to: "global",
    title: "An investment comes with governance from day one.",
    body: "When Lodestone Capital invests in a founder-led company, Lodestone Global can help form or strengthen its board, so new capital arrives with clear oversight and decision rights.",
  },
  {
    from: "global",
    to: "lfa",
    title: "A liquidity event turns a business owner into an investor.",
    body: "After a partial sale, the family's balance sheet changes overnight. Lodestone Family Advisors can establish an investment policy and coordinate the family's managers and professional advisors. Any affiliated opportunity is assessed independently, with conflicts disclosed.",
  },
];

/** Node positions on the 3x3 grid: Govern top-left, Scale top-right, Steward bottom-left, Compound bottom-right. */
const POS: Record<BusinessId, string> = {
  global: "lg:col-start-1 lg:row-start-1",
  e3: "lg:col-start-3 lg:row-start-1",
  lfa: "lg:col-start-1 lg:row-start-3",
  capital: "lg:col-start-3 lg:row-start-3",
};

export function Ecosystem({
  focus,
  title = "One entrepreneur. Four businesses that can work together.",
  intro = "Each Lodestone business serves owners on its own. Together they cover the decisions an entrepreneur and their family face as a business grows, is realised and becomes the foundation of a family's wealth. You can start with any one of them, and you are never required to engage another.",
  tone = "light",
  showExamples = true,
  id = "ecosystem",
}: {
  focus?: BusinessId;
  title?: string;
  intro?: string;
  tone?: "light" | "paper";
  showExamples?: boolean;
  id?: string;
}) {
  const ordered = focus ? [focus, ...BUSINESS_ORDER.filter((b) => b !== focus)] : BUSINESS_ORDER;
  const examples = focus
    ? [...EXAMPLES].sort((a, b) => Number(b.from === focus || b.to === focus) - Number(a.from === focus || a.to === focus))
    : EXAMPLES;

  return (
    <section id={id} className={`scroll-mt-20 ${tone === "paper" ? "bg-paper" : "bg-white"} text-ink`} aria-labelledby={`${id}-title`}>
      <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-24">
        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-end lg:gap-16">
          <h2 id={`${id}-title`} className="max-w-2xl font-serif text-display-2">{title}</h2>
          <p className="max-w-xl text-lg leading-relaxed text-slate">{intro}</p>
        </div>

        {/* Network diagram */}
        <div className="relative mt-12">
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            <g stroke="#9fb1c1" strokeWidth="0.25" vectorEffect="non-scaling-stroke" fill="none">
              <path d="M17 17 L50 50 M83 17 L50 50 M17 83 L50 50 M83 83 L50 50" strokeDasharray="0" vectorEffect="non-scaling-stroke" />
              <path d="M17 17 H83 V83 H17 Z" strokeDasharray="3 3" vectorEffect="non-scaling-stroke" />
            </g>
          </svg>
          <ol className="relative grid gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_minmax(220px,0.8fr)_1fr] lg:grid-rows-[auto_minmax(150px,auto)_auto] lg:gap-x-10 lg:gap-y-6">
            <li className="order-first sm:col-span-2 lg:col-span-1 lg:col-start-2 lg:row-start-2 lg:self-center" aria-label="At the centre">
              <div className="mx-auto flex aspect-square w-full max-w-[220px] flex-col items-center justify-center rounded-full border border-ink bg-navy p-6 text-center text-white max-lg:aspect-auto max-lg:max-w-none max-lg:rounded-none max-lg:py-5">
                <p className="font-serif text-2xl leading-tight">The entrepreneur & family</p>
                <p className="mt-2 text-sm text-on-navy">Your objectives set the agenda</p>
              </div>
            </li>
            {ordered.map((id) => {
              const b = BUSINESSES[id];
              const isFocus = id === focus;
              return (
                <li key={id} className={POS[id]}>
                  <Link
                    href={b.basePath}
                    aria-current={isFocus ? "page" : undefined}
                    className={`group relative flex h-full flex-col border bg-white p-6 transition-colors md:p-7 ${
                      isFocus ? "border-ink shadow-[0_18px_40px_-28px_rgba(7,25,43,0.55)]" : "border-line hover:border-[#9fb1c1]"
                    }`}
                  >
                    <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px]" style={{ background: b.accent }} />
                    <span className="flex items-baseline justify-between gap-4">
                      <span className="font-serif text-[1.9rem] leading-none" style={{ color: b.accent }}>
                        {b.stage}
                      </span>
                      {isFocus && <span className="text-xs font-semibold uppercase tracking-[0.12em] text-slate">You are here</span>}
                    </span>
                    <span className="mt-3 text-lg font-semibold">{b.name}</span>
                    <span className="mt-2 text-[0.98rem] leading-relaxed text-slate">{ROLE[id]}</span>
                    {!isFocus && (
                      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium">
                        Explore {b.name} <Icon name="arrow-right" size={15} className="motion-safe:group-hover:translate-x-0.5" />
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ol>
        </div>

        {showExamples && (
          <div className="mt-16">
            <h3 className="font-serif text-2xl">How the businesses complement each other in practice</h3>
            <ul className="mt-6 grid gap-x-10 gap-y-8 md:grid-cols-2">
              {examples.slice(0, 4).map((ex) => (
                <li key={ex.title} className="border-t border-line pt-5">
                  <p className="flex flex-wrap items-center gap-2 text-sm font-medium">
                    <span style={{ color: BUSINESSES[ex.from].accent }}>{BUSINESSES[ex.from].stage}</span>
                    <Icon name="arrow-right" size={14} className="text-slate" />
                    <span style={{ color: BUSINESSES[ex.to].accent }}>{BUSINESSES[ex.to].stage}</span>
                  </p>
                  <p className="mt-2 text-lg font-medium leading-snug">{ex.title}</p>
                  <p className="mt-2 leading-relaxed text-slate">{ex.body}</p>
                </li>
              ))}
            </ul>
            <p className="mt-8 max-w-4xl text-sm leading-relaxed text-slate">
              Illustrative examples, not descriptions of specific clients. Each business is separately managed and engaged
              under its own agreement. No client is required or expected to use an affiliated business, and affiliated
              relationships that could create a conflict of interest are disclosed.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
