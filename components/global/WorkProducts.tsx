"use client";

import { useState } from "react";

/**
 * Anonymised, illustrative examples of the work products produced during board
 * formation. These show the format of Lodestone's frameworks; they are not
 * client documents, and the example company is hypothetical.
 */

const people = ["Owner & CEO", "Family director", "Candidate A", "Candidate B", "Candidate C"];
type Level = 0 | 1 | 2;
const matrix: { skill: string; levels: Level[]; priority?: boolean }[] = [
  { skill: "Industry operating experience", levels: [2, 1, 2, 0, 1] },
  { skill: "Scaling a company past $100M revenue", levels: [0, 0, 2, 1, 0], priority: true },
  { skill: "Acquisitions and integration", levels: [1, 0, 1, 2, 0], priority: true },
  { skill: "Finance, audit and risk", levels: [1, 1, 0, 2, 1] },
  { skill: "Sales and go-to-market", levels: [2, 0, 1, 0, 2] },
  { skill: "Family business governance", levels: [2, 2, 0, 0, 2] },
  { skill: "Technology and data", levels: [0, 1, 1, 0, 2] },
  { skill: "Prior CEO experience", levels: [2, 0, 2, 1, 1] },
];

const documents: { id: string; name: string; stage: string; summary: string; contents: string[] }[] = [
  {
    id: "matrix",
    name: "Director skills matrix",
    stage: "Board design",
    summary: "The Lodestone Global Matrix™ maps the experience the strategy requires against what the owner, family and management already bring, so the search targets the real gaps.",
    contents: [],
  },
  {
    id: "charter",
    name: "Board charter",
    stage: "Board design",
    summary: "Sets out what the board is for and how it works, including the decisions the owner reserves.",
    contents: [
      "Purpose and mandate: advisory or fiduciary",
      "Composition, term lengths and director independence",
      "Reserved matters and decision rights retained by the owner",
      "Meeting cadence, materials and confidentiality",
      "Committees, if any, and the role of the chair",
      "Director compensation and expenses",
      "Annual evaluation and renewal",
    ],
  },
  {
    id: "prospectus",
    name: "Company prospectus",
    stage: "Board development",
    summary: "A confidential document that gives strong candidates a reason to join, and an accurate picture of what they would be joining.",
    contents: [
      "The company, its history and its owners",
      "Strategy and the decisions ahead",
      "Why the owner is forming a board",
      "The profile being sought and why",
      "Time commitment, meeting schedule and compensation",
      "Confidentiality and next steps",
    ],
  },
  {
    id: "agenda",
    name: "Strategic board agenda",
    stage: "First meeting",
    summary: "Weighted toward decisions and discussion, not management presentations.",
    contents: [
      "Owner's objectives and the board's mandate (20 minutes)",
      "Performance against plan: exceptions only (30 minutes)",
      "Strategic issue for discussion, with a pre-read (75 minutes)",
      "Leadership and organization (30 minutes)",
      "Decisions, owners and commitments for next meeting (15 minutes)",
      "Executive session without management (20 minutes)",
    ],
  },
  {
    id: "evaluation",
    name: "Board effectiveness evaluation",
    stage: "Performance review",
    summary: "The Lodestone Global Feedback Loop™ asks the owner, management and each director structured questions, then turns the answers into specific changes.",
    contents: [
      "Is the board spending its time on the issues that matter most to enterprise value?",
      "Do directors receive the right information, early enough, to contribute?",
      "Is management held to its commitments, and supported when it needs help?",
      "Does each director contribute the expertise they were recruited for?",
      "Is there candour in the room, including on difficult family or leadership topics?",
      "What should the board start, stop and continue doing?",
    ],
  },
];

const dot = (l: Level) =>
  l === 2 ? (
    <span className="mx-auto block h-3.5 w-3.5 rounded-full bg-ink" aria-label="Strong" role="img" />
  ) : l === 1 ? (
    <span className="mx-auto block h-3.5 w-3.5 rounded-full border-2 border-ink [background:linear-gradient(90deg,#10243A_50%,transparent_50%)]" aria-label="Some" role="img" />
  ) : (
    <span className="mx-auto block h-3.5 w-3.5 rounded-full border border-[#9fb1c1]" aria-label="None" role="img" />
  );

export function WorkProducts() {
  const [active, setActive] = useState("matrix");
  const doc = documents.find((d) => d.id === active)!;
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(240px,0.55fr)_minmax(0,1.45fr)] lg:gap-12">
      <ul className="grid content-start gap-1" aria-label="Work products">
        {documents.map((d) => (
          <li key={d.id}>
            <button
              type="button"
              onClick={() => setActive(d.id)}
              aria-pressed={active === d.id}
              className={`flex w-full flex-col items-start border-l-[3px] px-4 py-3 text-left transition-colors ${
                active === d.id ? "border-accent-global bg-white" : "border-transparent hover:bg-white/60"
              }`}
            >
              <span className="font-medium">{d.name}</span>
              <span className="text-sm text-slate">{d.stage}</span>
            </button>
          </li>
        ))}
      </ul>
      <div className="border border-line bg-white p-6 md:p-9" aria-live="polite">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h3 className="font-serif text-2xl">{doc.name}</h3>
          <span className="text-xs font-semibold uppercase tracking-[0.12em] text-slate">Illustrative example</span>
        </div>
        <p className="mt-3 max-w-2xl leading-relaxed text-slate">{doc.summary}</p>
        {doc.id === "matrix" ? (
          <div className="relative mt-6 overflow-x-auto">
            <table className="w-full min-w-[620px] border-collapse text-sm">
              <caption className="sr-only">Illustrative director skills matrix for a hypothetical family-owned manufacturer</caption>
              <thead>
                <tr className="border-b border-ink">
                  <th scope="col" className="py-2 pr-3 text-left font-medium text-slate">Experience the strategy requires</th>
                  {people.map((p) => (
                    <th key={p} scope="col" className="px-2 py-2 text-center font-medium">{p}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {matrix.map((row) => (
                  <tr key={row.skill} className={`border-b border-line ${row.priority ? "bg-[#eaf1f7]" : ""}`}>
                    <th scope="row" className="py-2.5 pr-3 text-left font-normal">
                      {row.skill}
                      {row.priority && <span className="ml-2 text-xs font-semibold text-accent-global">Search priority</span>}
                    </th>
                    {row.levels.map((l, i) => (
                      <td key={i} className="px-2 py-2.5 text-center">{dot(l)}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-slate">
              <span className="inline-flex items-center gap-1.5">{dot(2)} Strong</span>
              <span className="inline-flex items-center gap-1.5">{dot(1)} Some</span>
              <span className="inline-flex items-center gap-1.5">{dot(0)} None</span>
              <span>Hypothetical company and candidates.</span>
            </p>
          </div>
        ) : (
          <ol className="mt-6 grid gap-0 border-t border-line">
            {doc.contents.map((c, i) => (
              <li key={c} className="grid grid-cols-[2rem_1fr] border-b border-line py-3">
                <span className="text-sm tabular-nums text-slate">{i + 1}</span>
                <span>{c}</span>
              </li>
            ))}
          </ol>
        )}
        <p className="mt-5 text-xs text-slate">
          Anonymised and simplified to show the format. Every engagement&rsquo;s documents are prepared for that company.
        </p>
      </div>
    </div>
  );
}
