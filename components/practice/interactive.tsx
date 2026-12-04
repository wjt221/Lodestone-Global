"use client";

import { useId, useState } from "react";

type Item = { title: string; body: string };

/**
 * E3 Compass: four inputs around a central, living value creation thesis.
 * Tabs pattern: arrow keys move between inputs; every panel is in the DOM.
 */
const COMPASS_POS = [
  { x: "50%", y: "7%" },
  { x: "91%", y: "50%" },
  { x: "50%", y: "93%" },
  { x: "9%", y: "50%" },
];

export function Compass({ items, thesis }: { items: Item[]; thesis: Item }) {
  const [active, setActive] = useState(0);
  const id = useId();
  const n = items.length;
  const onKey = (e: React.KeyboardEvent) => {
    let next = active;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (active + 1) % n;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (active - 1 + n) % n;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = n - 1;
    else return;
    e.preventDefault();
    setActive(next);
    document.getElementById(`${id}-tab-${next}`)?.focus();
  };
  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] lg:items-center">
      <div className="relative mx-auto aspect-square w-full max-w-[460px]">
        <svg viewBox="0 0 440 440" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <circle cx="220" cy="220" r="170" stroke="#3B6A86" strokeWidth="1" fill="none" strokeDasharray="3 6" />
          <circle cx="220" cy="220" r="108" stroke="#3B6A86" strokeWidth="1" fill="none" />
          <path d="M220 50V390M50 220H390" stroke="#3B6A86" strokeWidth="1" />
          <circle cx="220" cy="220" r="74" fill="#07192B" stroke="#8FCFC4" strokeWidth="1.5" />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center text-center">
          <p className="max-w-[9rem] font-serif text-lg leading-tight text-white">Value creation thesis</p>
        </div>
        <div role="tablist" aria-label="Compass inputs" onKeyDown={onKey}>
          {items.map((it, i) => (
            <button
              key={it.title}
              id={`${id}-tab-${i}`}
              role="tab"
              type="button"
              aria-selected={active === i}
              aria-controls={`${id}-panel-${i}`}
              tabIndex={active === i ? 0 : -1}
              onClick={() => setActive(i)}
              style={{ left: COMPASS_POS[i].x, top: COMPASS_POS[i].y }}
              className={`absolute z-10 max-w-[9.5rem] -translate-x-1/2 -translate-y-1/2 border px-3 py-2.5 text-center text-xs font-medium sm:text-sm ${
                active === i ? "border-white bg-white text-ink" : "border-[#3B6A86] bg-ink text-white hover:border-white"
              }`}
            >
              {it.title}
            </button>
          ))}
        </div>
      </div>
      <div>
        {items.map((it, i) => (
          <div key={it.title} id={`${id}-panel-${i}`} role="tabpanel" aria-labelledby={`${id}-tab-${i}`} hidden={active !== i}>
            <h3 className="font-serif text-2xl">{it.title}</h3>
            <p className="mt-4 text-lg leading-relaxed text-on-navy">{it.body}</p>
          </div>
        ))}
        <div className="mt-8 border-t border-white/25 pt-6">
          <p className="font-medium">{thesis.title}</p>
          <p className="mt-2 leading-relaxed text-on-navy">{thesis.body}</p>
        </div>
      </div>
    </div>
  );
}

/** The four stages of family wealth, as a cycle rather than a sequence. */
export function FamilyCycle({ items }: { items: Item[] }) {
  const [active, setActive] = useState(0);
  const id = useId();
  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center">
      <div role="tablist" aria-label="Stages of family wealth" className="grid grid-cols-2 gap-px border border-line bg-line">
        {items.map((it, i) => (
          <button
            key={it.title}
            id={`${id}-tab-${i}`}
            role="tab"
            type="button"
            aria-selected={active === i}
            aria-controls={`${id}-panel-${i}`}
            onClick={() => setActive(i)}
            className={`flex min-h-[7.5rem] flex-col justify-between p-5 text-left transition-colors ${
              active === i ? "bg-accent-lfa text-white" : "bg-white hover:bg-mist"
            }`}
          >
            <span className={`text-sm tabular-nums ${active === i ? "text-white" : "text-slate"}`}>0{i + 1}</span>
            <span className="font-serif text-xl leading-tight">{it.title}</span>
          </button>
        ))}
      </div>
      <div>
        {items.map((it, i) => (
          <div key={it.title} id={`${id}-panel-${i}`} role="tabpanel" aria-labelledby={`${id}-tab-${i}`} hidden={active !== i}>
            <h3 className="font-serif text-2xl">{it.title}</h3>
            <p className="mt-4 text-lg leading-relaxed text-slate">{it.body}</p>
          </div>
        ))}
        <p className="mt-6 text-sm text-slate">Families move between these stages, and often occupy more than one at once.</p>
      </div>
    </div>
  );
}
