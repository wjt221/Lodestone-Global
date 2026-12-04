import Link from "next/link";
import { ctaClass, CtaArrow } from "@/components/ui/Cta";

/** Layout primitives shared by the E3, Capital and LFA pages. */

export const W = "mx-auto max-w-[1440px] px-5 md:px-10";

export function SectionHead({
  title,
  intro,
  tone = "light",
  as: Tag = "h2",
  id,
}: {
  title: string;
  intro?: React.ReactNode;
  tone?: "light" | "dark";
  as?: "h1" | "h2";
  id?: string;
}) {
  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16">
      <Tag id={id} className="max-w-xl font-serif text-display-2">
        {title}
      </Tag>
      {intro ? (
        <div className={`max-w-xl text-lg leading-relaxed ${tone === "dark" ? "text-on-navy" : "text-slate"}`}>{intro}</div>
      ) : null}
    </div>
  );
}

export function TextLink({ href, children, tone = "light" }: { href: string; children: React.ReactNode; tone?: "light" | "dark" }) {
  return (
    <Link href={href} className={ctaClass("text", tone)}>
      {children} <CtaArrow />
    </Link>
  );
}

/** Small uppercase label used to mark illustrative or hypothetical material. */
export function Label({ children, tone = "light" }: { children: React.ReactNode; tone?: "light" | "dark" }) {
  return (
    <span className={`text-xs font-semibold uppercase tracking-[0.12em] ${tone === "dark" ? "text-on-navy" : "text-slate"}`}>
      {children}
    </span>
  );
}

export function Disclosure({ id, title = "Important information", children }: { id?: string; title?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-20 border-t border-line bg-paper" aria-labelledby={id ? `${id}-title` : undefined}>
      <div className={`${W} grid gap-6 py-12 lg:grid-cols-[minmax(0,0.6fr)_minmax(0,1.4fr)] lg:gap-16`}>
        <h2 id={id ? `${id}-title` : undefined} className="text-base font-semibold">
          {title}
        </h2>
        <div className="max-w-4xl space-y-3 text-sm leading-relaxed text-slate">{children}</div>
      </div>
    </section>
  );
}
