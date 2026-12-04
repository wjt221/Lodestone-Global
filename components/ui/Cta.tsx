import Link from "next/link";
import { Icon } from "./Icon";

/**
 * The site's link-buttons. Three variants, one shape: square corners, a
 * reliable SVG arrow and a 48px minimum target.
 *   primary  - the single primary action of a page or section
 *   secondary- outlined companion action
 *   text     - inline, underlined
 * `tone` flips colors for use on navy.
 */
type Variant = "primary" | "secondary" | "text";
type Tone = "light" | "dark";

const base = "group inline-flex items-center font-medium transition-colors duration-200";
const styles: Record<Tone, Record<Variant, string>> = {
  light: {
    primary: "min-h-12 gap-3 bg-ink px-6 py-3 text-white hover:bg-[#1d3f59]",
    secondary: "min-h-12 gap-3 border border-ink px-6 py-3 text-ink hover:bg-mist",
    text: "min-h-11 gap-2 border-b border-ink/40 pb-1 text-ink hover:border-ink",
  },
  dark: {
    primary: "min-h-12 gap-3 bg-white px-6 py-3 text-ink hover:bg-[#dce8f2]",
    secondary: "min-h-12 gap-3 border border-white/60 px-6 py-3 text-white hover:bg-white/10",
    text: "min-h-11 gap-2 border-b border-white/50 pb-1 text-white hover:border-white",
  },
};

export function ctaClass(variant: Variant = "primary", tone: Tone = "light", extra = "") {
  return `${base} ${styles[tone][variant]} ${extra}`.trim();
}

export function CtaArrow({ external = false }: { external?: boolean }) {
  return (
    <Icon
      name={external ? "arrow-up-right" : "arrow-right"}
      size={18}
      className="transition-transform duration-200 motion-safe:group-hover:translate-x-0.5"
    />
  );
}

export function Cta({
  href,
  children,
  variant = "primary",
  tone = "light",
  className = "",
  external,
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  tone?: Tone;
  className?: string;
  external?: boolean;
}) {
  const isExternal = external ?? /^https?:\/\//.test(href);
  const cls = ctaClass(variant, tone, className);
  if (isExternal) {
    return (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
        {children}
        <CtaArrow external />
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
      <CtaArrow />
    </Link>
  );
}
