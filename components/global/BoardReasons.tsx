"use client";

import { useRef, useState } from "react";

export type Reason = { title: string; body: string; inPractice: string };

/**
 * The five reasons to establish a board, drawn as five seats around a
 * boardroom table with the owner at its head. Each seat is a tab; every panel
 * is rendered in the HTML (hidden when inactive) so the content is indexable
 * and readable without JavaScript. Arrow keys move between seats.
 */
const SEATS = [
  { x: 37, y: 14 },
  { x: 63, y: 14 },
  { x: 88, y: 50 },
  { x: 63, y: 86 },
  { x: 37, y: 86 },
];

export function BoardReasons({ reasons }: { reasons: Reason[] }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKey(e: React.KeyboardEvent, i: number) {
    const keys: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    let next = i;
    if (e.key in keys) next = (i + keys[e.key] + reasons.length) % reasons.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = reasons.length - 1;
    else return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }

  const tab = (i: number, compact = false) => (
    <button
      key={i}
      ref={compact ? undefined : (el) => { tabs.current[i] = el; }}
      type="button"
      role="tab"
      id={compact ? undefined : `reason-tab-${i}`}
      aria-selected={active === i}
      aria-controls={`reason-panel-${i}`}
      tabIndex={active === i ? 0 : -1}
      onClick={() => setActive(i)}
      onKeyDown={(e) => onKey(e, i)}
      aria-label={`${i + 1}. ${reasons[i].title}`}
      className={
        compact
          ? `flex min-h-11 flex-1 items-center justify-center border-b-2 text-sm font-semibold ${active === i ? "border-accent-global-soft text-white" : "border-white/15 text-on-navy"}`
          : `absolute flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border font-serif text-xl transition-colors ${
              active === i ? "border-accent-global-soft bg-accent-global-soft text-navy" : "border-white/40 bg-navy text-white hover:border-white"
            }`
      }
      style={compact ? undefined : { left: `${SEATS[i].x}%`, top: `${SEATS[i].y}%` }}
    >
      {i + 1}
    </button>
  );

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-center lg:gap-16">
      {/* Table diagram: desktop and tablet */}
      <div className="relative mx-auto hidden aspect-[10/7] w-full max-w-[560px] sm:block" role="tablist" aria-label="Five reasons to establish a board">
        <svg viewBox="0 0 100 70" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <rect x="22" y="22" width="56" height="26" rx="13" fill="#10243A" stroke="#526478" strokeWidth="0.4" />
          <text x="50" y="36.5" textAnchor="middle" fill="#C9D6E2" fontSize="3.2" fontFamily="var(--font-body)">
            The board
          </text>
        </svg>
        <div
          className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center"
          style={{ left: "10%", top: "50%" }}
          aria-hidden="true"
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white bg-white text-[0.7rem] font-semibold uppercase tracking-wide text-navy">
            Owner
          </span>
        </div>
        {reasons.map((_, i) => tab(i))}
      </div>
      {/* Compact tabs: phones */}
      <div className="flex sm:hidden" role="tablist" aria-label="Five reasons to establish a board">
        {reasons.map((_, i) => tab(i, true))}
      </div>

      <div className="min-h-[300px]">
        {reasons.map((r, i) => (
          <div
            key={r.title}
            id={`reason-panel-${i}`}
            role="tabpanel"
            aria-labelledby={`reason-tab-${i}`}
            hidden={active !== i}
          >
            <p className="font-serif text-[4.5rem] leading-none text-accent-global-soft">{String(i + 1).padStart(2, "0")}</p>
            <h3 className="mt-4 font-serif text-display-2">{r.title}</h3>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-on-navy">{r.body}</p>
            <div className="mt-7 max-w-xl border-l-2 border-accent-global-soft pl-5">
              <p className="text-sm font-semibold text-white">In the boardroom</p>
              <p className="mt-1.5 leading-relaxed text-on-navy">{r.inPractice}</p>
            </div>
          </div>
        ))}
        <ol className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm text-on-navy" aria-label="All five reasons">
          {reasons.map((r, i) => (
            <li key={r.title}>
              <button type="button" onClick={() => setActive(i)} className={`min-h-11 underline-offset-4 hover:underline ${active === i ? "text-white underline" : ""}`}>
                {i + 1}. {r.title}
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
