import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { InquiryForm } from "@/components/InquiryForm";
import { Cta } from "@/components/ui/Cta";
import { Icon } from "@/components/ui/Icon";
import { practices, type PracticeId, type Block } from "@/lib/ecosystem-content";
import { BUSINESSES, canonicalUrl } from "@/lib/businesses";
import { ROBOTS } from "@/lib/site";
import { e3Phases, e3Economics, e3Roles } from "@/lib/practice-content";
import { E3Home, OperatingModel } from "@/components/practice/E3Home";
import { CapitalHome, StrategyTable, TransactionRecord } from "@/components/practice/CapitalHome";
import { LfaHome, LfaRegulatory } from "@/components/practice/LfaHome";
import { Compass, FamilyCycle } from "@/components/practice/interactive";
import { W, Disclosure } from "@/components/practice/shared";

/**
 * The E3, Lodestone Capital and Family Advisors sites. Each home page has its
 * own composition (components/practice/*); the section pages share one
 * template with a few section-specific visuals.
 */

const ACCENT_TEXT: Record<PracticeId, string> = { e3: "text-accent-e3", capital: "text-accent-capital", lfa: "text-accent-lfa" };

export function practiceMetadata(id: PracticeId, slug?: string): Metadata {
  const p = practices[id];
  const s = slug ? p.sections.find((b) => b.id === slug) : undefined;
  if (slug && !s) return { title: "Page not found", robots: { index: false, follow: false } };
  const title = s ? `${s.title} | ${p.name}` : `${p.name} | ${p.headline.replace(/\.$/, "")}`;
  const description = s ? s.intro : p.lead;
  const url = canonicalUrl(p.href + (slug ? "/" + slug : ""));
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: p.name, type: "website" },
    robots: ROBOTS,
  };
}

export function EcosystemBusinessPage({ id }: { id: PracticeId }) {
  return (
    <div className="bg-white text-ink">
      <Header brand={id} />
      <main id="main">{id === "e3" ? <E3Home /> : id === "capital" ? <CapitalHome /> : <LfaHome />}</main>
      <Footer brand={id} />
    </div>
  );
}

function Rows({ block, accent }: { block: Block; accent: string }) {
  return (
    <ol className="border-t border-ink">
      {block.items.map((it, i) => (
        <li key={it.title} className="grid gap-3 border-b border-line py-7 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-12">
          <h2 className="flex gap-4 font-serif text-2xl leading-tight">
            <span className={`mt-1.5 shrink-0 text-sm tabular-nums ${accent}`}>{String(i + 1).padStart(2, "0")}</span>
            {it.title}
          </h2>
          <p className="max-w-2xl text-lg leading-relaxed text-slate">{it.body}</p>
        </li>
      ))}
    </ol>
  );
}

function DetailBody({ id, block }: { id: PracticeId; block: Block }) {
  const accent = ACCENT_TEXT[id];
  if (id === "capital" && block.id === "strategies") return <StrategyTable />;
  if (id === "capital" && block.id === "announcements") return <TransactionRecord />;
  if (id === "lfa" && block.id === "who-we-serve") return <FamilyCycle items={block.items} />;
  if (id === "e3" && block.id === "compass")
    return (
      <div className="bg-navy p-6 text-white md:p-12">
        <Compass items={block.items.slice(0, 4)} thesis={block.items[4]} />
      </div>
    );
  if (id === "e3" && block.id === "operating-partners")
    return (
      <div className="grid gap-12">
        <div className="bg-navy p-6 md:p-10">
          <OperatingModel />
        </div>
        <ol className="border-t border-ink">
          {e3Roles.map((r) => (
            <li key={r.name} className="grid gap-3 border-b border-line py-7 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-12">
              <div>
                <h2 className="font-serif text-2xl leading-tight">{r.name}</h2>
                <p className={`mt-1 text-sm ${accent}`}>{r.oneLine}</p>
              </div>
              <div className="max-w-2xl">
                <p className="text-lg leading-relaxed">{r.body}</p>
                <p className="mt-3 text-sm text-slate"><span className="font-medium text-ink">When: </span>{r.when}</p>
                <p className="mt-1 text-sm text-slate">{r.not}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    );
  if (id === "e3" && block.id === "approach")
    return (
      <div className="grid gap-16">
        <div className="grid gap-px border border-line bg-line md:grid-cols-3">
          {block.items.map((it, i) => (
            <div key={it.title} className="bg-white p-6 md:p-8">
              <div className="flex items-baseline justify-between gap-4 border-b-2 border-accent-e3 pb-3">
                <h2 className="font-serif text-2xl">{it.title}</h2>
                <span className="text-sm text-slate">{e3Phases[i]?.months}</span>
              </div>
              <p className="mt-4 leading-relaxed text-slate">{it.body}</p>
            </div>
          ))}
        </div>
        <div id="economics" className="scroll-mt-20">
          <h2 className="font-serif text-display-3">{e3Economics.title}</h2>
          <div className="mt-5 max-w-3xl space-y-4 text-lg leading-relaxed text-slate">
            {e3Economics.body.map((b) => (
              <p key={b}>{b}</p>
            ))}
          </div>
          <dl className="mt-8 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {e3Economics.terms.map((t) => (
              <div key={t.term} className="bg-white p-6">
                <dt className="font-medium">{t.term}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-slate">{t.body}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 max-w-3xl border-l-2 border-accent-e3 pl-5 leading-relaxed">{e3Economics.objective}</p>
          <p className="mt-4 max-w-3xl text-sm text-slate">{e3Economics.disclaimer}</p>
        </div>
      </div>
    );
  return <Rows block={block} accent={accent} />;
}

function Related({ id, slug }: { id: PracticeId; slug: string }) {
  const p = practices[id];
  const b = BUSINESSES[id];
  return (
    <aside className="border-t border-line bg-mist">
      <div className={`${W} grid gap-8 py-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16`}>
        <div>
          <h2 className="font-serif text-2xl">More from {p.name}</h2>
          <div className="mt-6">
            <Cta href={b.cta.href}>{b.cta.label}</Cta>
          </div>
        </div>
        <nav aria-label={`${p.name} pages`}>
          <ul className="grid gap-x-8 sm:grid-cols-2">
            {p.sections
              .filter((s) => s.id !== slug)
              .map((s) => (
                <li key={s.id} className="border-b border-line">
                  <Link href={`${p.href}/${s.id}`} className="flex min-h-12 items-center justify-between gap-3 py-2 hover:underline">
                    {s.title}
                    <Icon name="arrow-right" size={16} />
                  </Link>
                </li>
              ))}
          </ul>
        </nav>
      </div>
    </aside>
  );
}

export function EcosystemDetailPage({ id, slug }: { id: PracticeId; slug: string }) {
  const p = practices[id];
  const s = p.sections.find((b) => b.id === slug);
  if (!s) notFound();
  const membership = id === "e3" && slug === "membership";
  return (
    <div className="bg-white text-ink">
      <Header brand={id} />
      <main id="main">
        <section className="border-b border-line bg-white">
          <div className={`${W} py-10 md:py-14`}>
            <nav aria-label="Breadcrumb">
              <Link href={p.href} className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-slate hover:text-ink">
                <Icon name="arrow-left" size={16} /> {p.name}
              </Link>
            </nav>
            <div className="mt-4 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
              <h1 className="max-w-[18ch] font-serif text-display-1">{s.title}</h1>
              <p className="max-w-xl text-lg leading-relaxed text-slate">{s.intro}</p>
            </div>
          </div>
        </section>
        <section className="bg-white">
          <div className={`${W} py-12 md:py-16`}>
            <DetailBody id={id} block={s} />
          </div>
        </section>
        {membership ? (
          <section id="inquire" className="scroll-mt-20 border-t border-line bg-paper">
            <div className={`${W} grid gap-10 py-14 md:py-20 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16`}>
              <div>
                <h2 className="font-serif text-display-2">Explore E3 membership</h2>
                <p className="mt-5 max-w-md text-lg leading-relaxed text-slate">
                  Tell us a little about your company. A member of the E3 team will reply to arrange an introductory conversation.
                </p>
                <ol className="mt-8 max-w-md space-y-4 border-t border-line pt-6 text-sm leading-relaxed text-slate">
                  {[
                    ["Introductory conversation", "Your objectives, the business and whether E3 is the right fit."],
                    ["Mutual assessment", "We learn about the business and management; you meet the people you would work with."],
                    ["Investment Committee review", "The economic opportunity, management quality and cultural alignment."],
                    ["Membership agreement", "Scope, fees and the economic terms specific to your company."],
                  ].map(([t, d], i) => (
                    <li key={t} className="grid grid-cols-[2rem_1fr]">
                      <span className="tabular-nums text-accent-e3">0{i + 1}</span>
                      <span><span className="font-medium text-ink">{t}.</span> {d}</span>
                    </li>
                  ))}
                </ol>
              </div>
              <InquiryForm business="e3" audience="founder" lockBusiness heading="Membership inquiry" submitLabel="Send membership inquiry" />
            </div>
          </section>
        ) : null}
        <Related id={id} slug={slug} />
        {id === "lfa" ? (
          <LfaRegulatory />
        ) : (
          <Disclosure>
            <p>{p.disclosure}</p>
          </Disclosure>
        )}
      </main>
      <Footer brand={id} />
    </div>
  );
}
