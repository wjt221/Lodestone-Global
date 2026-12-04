import Link from "next/link";
import { ebitdaByEdition } from "@/lib/research-findings";

/**
 * Share of survey respondents reporting higher EBITDA after implementing a
 * board, for each edition whose results are published. Plain HTML bars, so it
 * needs no charting library and reads correctly to screen readers as a table.
 */
export function EbitdaChart({ tone = "light" }: { tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  return (
    <figure>
      <table className="w-full table-fixed border-collapse">
        <caption className={`mb-4 text-left text-sm font-medium ${dark ? "text-on-navy" : "text-slate"}`}>
          Respondents reporting higher EBITDA since implementing a board, by survey edition
        </caption>
        <thead className="sr-only">
          <tr>
            {ebitdaByEdition.map((e) => (
              <th key={e.year} scope="col">{e.year}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr className="h-40 align-bottom">
            {ebitdaByEdition.map((e, i) => {
              const latest = i === ebitdaByEdition.length - 1;
              return (
                <td key={e.year} className="px-1.5 sm:px-2.5">
                  <span className={`block text-center text-sm font-semibold tabular-nums ${dark ? "text-white" : "text-ink"}`}>{e.pct}%</span>
                  <span
                    aria-hidden="true"
                    className="mt-1.5 block w-full"
                    style={{
                      height: `${(e.pct - 50) * 2.6}px`,
                      background: latest ? (dark ? "#9DC0DD" : "#2F5F86") : dark ? "rgba(201,214,226,0.35)" : "#C5D3DF",
                    }}
                  />
                </td>
              );
            })}
          </tr>
          <tr>
            {ebitdaByEdition.map((e) => (
              <td key={e.year} className={`border-t pt-2 text-center text-sm tabular-nums ${dark ? "border-white/30 text-on-navy" : "border-line text-slate"}`}>
                <Link href={e.source.href} className="underline-offset-2 hover:underline" title={`Source: ${e.source.label}`}>
                  {e.year}
                </Link>
              </td>
            ))}
          </tr>
        </tbody>
      </table>
      <figcaption className={`mt-3 text-xs leading-relaxed ${dark ? "text-on-navy" : "text-slate"}`}>
        Editions with published results. Bars start at 50% to show variation. Select a year for its source.
      </figcaption>
    </figure>
  );
}
