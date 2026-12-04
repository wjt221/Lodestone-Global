import Image from "next/image";
import Link from "next/link";
import { CONTACT } from "@/lib/content";
import { BOARD_TAGLINE } from "@/lib/site";
import { BUSINESSES, businessList, type BusinessId } from "@/lib/businesses";
import { practices } from "@/lib/ecosystem-content";
import { Icon } from "@/components/ui/Icon";

/**
 * Shared footer. The active business's logo and primary action lead; every
 * business is listed with the same links on every domain; About, people and
 * legal pages live here rather than in the primary navigation.
 */
export function Footer({ brand = "global" }: { brand?: BusinessId; ecosystem?: boolean } = {}) {
  const b = BUSINESSES[brand];
  const year = new Date().getFullYear();
  const columns: { title: string; links: { label: string; href: string }[] }[] = businessList.map((x) => ({
    title: x.name,
    links: [
      { label: x.id === "global" ? "Board advisory" : "Overview", href: x.basePath },
      ...x.nav.filter((g) => g.title !== "Firm").flatMap((g) => g.links).slice(0, 4),
    ],
  }));
  const disclosure = brand === "global" ? null : practices[brand].disclosure;

  return (
    <footer id="footer" className="bg-navy text-white">
      <div className="mx-auto max-w-[1440px] px-5 pb-8 pt-12 md:px-10">
        <div className="flex flex-col gap-8 border-b border-white/15 pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Link href={b.basePath} aria-label={`${b.name} home`} className="inline-flex items-center gap-3">
              <Image
                src={b.logo.src}
                alt=""
                width={b.logo.width}
                height={b.logo.height}
                sizes="220px"
                className={`h-12 w-auto max-w-[220px] object-contain object-left ${b.logo.onDark === "invert" ? "brightness-0 invert" : ""}`}
              />
              {brand === "e3" && <span className="border-l border-white/30 pl-3 text-lg font-medium">Scale Network</span>}
            </Link>
            {brand === "global" && (
              <p className="mt-5 font-serif text-[clamp(1.4rem,2.4vw,2.1rem)] leading-tight">{BOARD_TAGLINE}</p>
            )}
            {brand !== "global" && (
              <p className="mt-4 max-w-md text-[0.95rem] leading-relaxed text-on-navy">
                Part of the Lodestone ecosystem of independently managed businesses.
              </p>
            )}
          </div>
          <Link
            href={b.cta.href}
            className="group inline-flex min-h-12 w-fit items-center gap-3 bg-white px-6 font-medium text-ink hover:bg-[#dce8f2]"
          >
            {b.cta.label} <Icon name="arrow-right" />
          </Link>
        </div>

        <div className="grid gap-x-8 gap-y-10 py-10 sm:grid-cols-2 lg:grid-cols-6">
          {columns.map((c, i) => (
            <nav key={c.title} aria-label={c.title} className="lg:col-span-1">
              <h2 className="flex items-center gap-2 text-sm font-semibold text-white">
                <span aria-hidden="true" className="h-3 w-[3px]" style={{ background: businessList[i].accentSoft }} />
                {c.title}
              </h2>
              <ul className="mt-4 grid gap-2.5">
                {c.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-[0.95rem] text-on-navy hover:text-white hover:underline">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <nav aria-label="Firm">
            <h2 className="text-sm font-semibold">Firm</h2>
            <ul className="mt-4 grid gap-2.5">
              {[
                { label: "About Us", href: "/about" },
                { label: "Our people", href: "/about#team" },
                { label: "Insights", href: "/insights" },
                { label: "Contact", href: "/contact" },
                { label: "Privacy policy", href: "/privacy" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-[0.95rem] text-on-navy hover:text-white hover:underline">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h2 className="text-sm font-semibold">Get in touch</h2>
            <address className="mt-4 grid gap-2.5 text-[0.95rem] not-italic text-on-navy">
              <span>{CONTACT.location}</span>
              <a href={`mailto:${CONTACT.email}`} className="break-all hover:text-white hover:underline">
                {CONTACT.email}
              </a>
              <a href={CONTACT.phoneHref} className="hover:text-white hover:underline">
                {CONTACT.phone}
              </a>
              <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-white hover:underline">
                LinkedIn <Icon name="arrow-up-right" size={14} />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </address>
          </div>
        </div>

        <div className="border-t border-white/15 pt-6 text-sm leading-relaxed text-on-navy">
          {disclosure && <p className="max-w-5xl">{disclosure}</p>}
          <p className={`max-w-5xl ${disclosure ? "mt-3" : ""}`}>
            Lodestone Global, E3 Scale Network, Lodestone Capital and Lodestone Family Advisors are separately managed
            businesses. Clients may engage any one of them without engaging the others. Lodestone Family Advisors, LLC
            provides investment advisory services; Lodestone Capital conducts investment activities. Nothing on this site is
            an offer to sell or a solicitation of an offer to buy any security, or investment, legal or tax advice.
            Investing involves risk, including possible loss of principal.
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
            <span>
              © {year} {CONTACT.legalEntity}. All rights reserved.
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
