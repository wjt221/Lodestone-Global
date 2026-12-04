"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BUSINESSES, businessList, businessForPath, type BusinessId } from "@/lib/businesses";
import { Icon } from "@/components/ui/Icon";
import { ReportCartTrigger } from "@/components/ReportCart";

/**
 * Primary navigation: exactly five items -- the four businesses and Contact.
 * Each business has the same dropdown on every domain (defined once in
 * lib/businesses.ts). About Us lives in each dropdown's "Firm" group and in
 * the footer.
 *
 * Interaction: hover or click opens a panel on desktop; the chevron button is
 * keyboard-operable (Enter/Space), Escape closes and returns focus, and focus
 * leaving the header closes it. On mobile the same groups render as an
 * accordion inside a full-height sheet.
 */
export function Header({ brand }: { brand?: BusinessId } = {}) {
  const pathname = usePathname() || "/";
  const active: BusinessId = brand ?? businessForPath(pathname) ?? "global";
  const logo = BUSINESSES[active].logo;
  const [open, setOpen] = useState<BusinessId | null>(null);
  const [mobile, setMobile] = useState(false);
  const [mobileGroup, setMobileGroup] = useState<BusinessId | null>(active);
  const root = useRef<HTMLElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  const triggers = useRef<Partial<Record<BusinessId, HTMLButtonElement | null>>>({});

  const closeAll = useCallback(() => {
    setOpen(null);
    setMobile(false);
  }, []);

  useEffect(() => {
    closeAll();
  }, [pathname, closeAll]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key !== "Escape") return;
      setOpen((current) => {
        if (current) triggers.current[current]?.focus();
        return null;
      });
      setMobile(false);
    }
    function onPointer(e: PointerEvent) {
      if (!root.current?.contains(e.target as Node)) closeAll();
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [closeAll]);

  useEffect(() => {
    document.documentElement.style.overflow = mobile ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [mobile]);

  const hoverOpen = (id: BusinessId) => {
    window.clearTimeout(closeTimer.current);
    setOpen(id);
  };
  const hoverClose = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpen(null), 160);
  };

  return (
    <header
      ref={root}
      className="sticky top-0 z-50 border-b border-white/10 bg-navy text-white"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(null);
      }}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-5 md:px-10">
        <Link
          href={BUSINESSES[active].basePath}
          aria-label={`${BUSINESSES[active].name} home`}
          className="flex shrink-0 items-center gap-3"
        >
          <Image
            src={logo.src}
            alt=""
            width={logo.width}
            height={logo.height}
            priority
            sizes="180px"
            className={`h-9 w-auto max-w-[170px] object-contain ${logo.onDark === "invert" ? "brightness-0 invert" : ""} ${active === "e3" ? "h-7" : ""}`}
          />
          {active === "e3" && (
            <span className="border-l border-white/30 pl-3 text-[0.95rem] font-medium tracking-wide">Scale Network</span>
          )}
        </Link>

        <nav aria-label="Primary" className="hidden h-full items-stretch xl:flex">
          <ul className="flex items-stretch gap-1">
            {businessList.map((b) => {
              const isActive = b.id === active;
              const isOpen = open === b.id;
              return (
                <li
                  key={b.id}
                  className="flex items-stretch"
                  onMouseEnter={() => hoverOpen(b.id)}
                  onMouseLeave={hoverClose}
                >
                  <div className="relative flex items-center">
                    <Link
                      href={b.basePath}
                      aria-current={isActive ? "true" : undefined}
                      className={`flex h-full items-center whitespace-nowrap pl-3 text-[0.9rem] font-medium transition-colors hover:text-white ${isActive ? "text-white" : "text-on-navy"}`}
                    >
                      {b.name}
                    </Link>
                    <button
                      ref={(el) => {
                        triggers.current[b.id] = el;
                      }}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`nav-panel-${b.id}`}
                      aria-label={`${b.name} menu`}
                      onClick={() => setOpen(isOpen ? null : b.id)}
                      className="flex h-11 w-8 items-center justify-center text-on-navy hover:text-white"
                    >
                      <Icon name="chevron-down" size={15} className={`transition-transform ${isOpen ? "rotate-180" : ""}`} />
                    </button>
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-3 bottom-0 h-[2px] transition-opacity"
                      style={{ background: b.accentSoft, opacity: isActive ? 1 : 0 }}
                    />
                  </div>
                  <MegaPanel id={b.id} open={isOpen} onNavigate={closeAll} />
                </li>
              );
            })}
            <li className="flex items-center">
              <Link
                href="/contact"
                aria-current={pathname === "/contact" ? "page" : undefined}
                className="ml-3 inline-flex min-h-10 items-center border border-white/40 px-4 text-[0.9rem] font-medium hover:bg-white hover:text-ink"
              >
                Contact
              </Link>
            </li>
          </ul>
        </nav>

        <div className="flex items-center gap-2 xl:hidden">
          <ReportCartTrigger />
          <button
            type="button"
            aria-expanded={mobile}
            aria-controls="mobile-nav"
            onClick={() => {
              setMobile(!mobile);
              setOpen(null);
            }}
            className="flex min-h-11 items-center gap-2 px-2 text-sm font-medium"
          >
            {mobile ? "Close" : "Menu"}
            <Icon name={mobile ? "close" : "menu"} size={20} />
          </button>
        </div>
        <div className="hidden xl:block">
          <ReportCartTrigger />
        </div>
      </div>

      {mobile && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="fixed inset-x-0 bottom-0 top-16 overflow-y-auto bg-white text-ink xl:hidden"
        >
          <ul className="px-5 pb-10 pt-2">
            {businessList.map((b) => {
              const expanded = mobileGroup === b.id;
              return (
                <li key={b.id} className="border-b border-line">
                  <div className="flex items-center">
                    <span aria-hidden="true" className="mr-3 h-6 w-[3px]" style={{ background: b.accent }} />
                    <Link
                      href={b.basePath}
                      onClick={closeAll}
                      className="flex min-h-14 flex-1 items-center font-serif text-xl"
                    >
                      {b.name}
                    </Link>
                    <button
                      type="button"
                      aria-expanded={expanded}
                      aria-controls={`mobile-group-${b.id}`}
                      aria-label={`${expanded ? "Hide" : "Show"} ${b.name} pages`}
                      onClick={() => setMobileGroup(expanded ? null : b.id)}
                      className="flex h-14 w-12 items-center justify-center"
                    >
                      <Icon name={expanded ? "minus" : "plus"} size={20} />
                    </button>
                  </div>
                  {expanded && (
                    <div id={`mobile-group-${b.id}`} className="grid gap-5 pb-6 pl-[15px]">
                      {b.nav.map((g) => (
                        <div key={g.title}>
                          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate">{g.title}</p>
                          <ul className="mt-2">
                            {g.links.map((l) => (
                              <li key={l.href}>
                                <Link href={l.href} onClick={closeAll} className="flex min-h-11 items-center text-base">
                                  {l.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                      <Link
                        href={b.cta.href}
                        onClick={closeAll}
                        className="inline-flex min-h-12 w-fit items-center gap-3 bg-ink px-5 font-medium text-white"
                      >
                        {b.cta.label} <Icon name="arrow-right" />
                      </Link>
                    </div>
                  )}
                </li>
              );
            })}
            <li>
              <Link href="/contact" onClick={closeAll} className="flex min-h-14 items-center font-serif text-xl">
                Contact
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}

function MegaPanel({ id, open, onNavigate }: { id: BusinessId; open: boolean; onNavigate: () => void }) {
  const b = BUSINESSES[id];
  return (
    <div
      id={`nav-panel-${id}`}
      hidden={!open}
      className="absolute inset-x-0 top-full border-b border-line bg-white text-ink shadow-[0_24px_40px_-24px_rgba(7,25,43,0.35)]"
    >
      <div className="mx-auto grid max-w-[1440px] gap-10 px-10 py-9 lg:grid-cols-[minmax(260px,0.8fr)_2fr]">
        <div className="border-l-[3px] pl-5" style={{ borderColor: b.accent }}>
          <p className="text-xs font-semibold uppercase tracking-[0.12em]" style={{ color: b.accent }}>
            {b.stage}
          </p>
          <p className="mt-2 font-serif text-2xl">{b.name}</p>
          <p className="mt-3 max-w-xs text-[0.95rem] leading-relaxed text-slate">{b.role}</p>
          <Link
            href={b.cta.href}
            onClick={onNavigate}
            className="group mt-5 inline-flex min-h-11 items-center gap-2 border-b border-ink/40 pb-1 text-[0.95rem] font-medium hover:border-ink"
          >
            {b.cta.label} <Icon name="arrow-right" size={16} />
          </Link>
        </div>
        <div className="grid gap-8 sm:grid-cols-3">
          {b.nav.map((g) => (
            <div key={g.title}>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate">{g.title}</p>
              <ul className="mt-3 grid gap-1">
                {g.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} onClick={onNavigate} className="block py-1.5 hover:underline hover:underline-offset-4">
                      <span className="block text-[0.98rem] font-medium">{l.label}</span>
                      {l.note && <span className="block text-sm text-slate">{l.note}</span>}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
