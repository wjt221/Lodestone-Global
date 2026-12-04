import Link from "next/link";
import { ebitdaByEdition, medianCompensation } from "@/lib/research-findings";

/**
 * Small single-series bar charts of published survey results, one bar per
 * edition. Plain HTML: no charting library, zero baseline, values labelled on
 * every bar (five bars at most), each year linked to its published source,
 * and a table structure that screen readers read as data.
 */
type Datum = { year: string; value: number; label: string; href: string; sourceLabel: string };

function EditionBars({
  data,
  caption,
  footnote,
  max,
  tone = "light",
}: {
  data: Datum[];
  caption: string;
  footnote: string;
  max: number;
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  const PLOT = 150;
  return (
    <figure>
      <table className="w-full table-fixed border-collapse">
        <caption className={`mb-4 text-left text-sm font-medium ${dark ? "text-on-navy" : "text-slate"}`}>{caption}</caption>
        <thead className="sr-only">
          <tr>
            {data.map((d) => (
              <th key={d.year} scope="col">{d.year}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr className="align-bottom" style={{ height: PLOT + 28 }}>
            {data.map((d, i) => {
              const latest = i === data.length - 1;
              return (
                <td key={d.year} className="px-1.5 sm:px-2.5">
                  <span className={`block text-center text-sm font-semibold tabular-nums ${dark ? "text-white" : "text-ink"}`}>{d.label}</span>
                  <span
                    aria-hidden="true"
                    className="mt-1.5 block w-full rounded-t-[4px]"
                    style={{
                      height: `${Math.round((d.value / max) * PLOT)}px`,
                      background: latest ? (dark ? "#9DC0DD" : "#2F5F86") : dark ? "rgba(201,214,226,0.35)" : "#C5D3DF",
                    }}
                  />
                </td>
              );
            })}
          </tr>
          <tr>
            {data.map((d) => (
              <td key={d.year} className={`border-t pt-2 text-center text-sm tabular-nums ${dark ? "border-white/30 text-on-navy" : "border-line text-slate"}`}>
                <Link href={d.href} className="underline-offset-2 hover:underline" title={`Source: ${d.sourceLabel}`}>
                  {d.year}
                </Link>
              </td>
            ))}
          </tr>
        </tbody>
      </table>
      <figcaption className={`mt-3 text-xs leading-relaxed ${dark ? "text-on-navy" : "text-slate"}`}>{footnote}</figcaption>
    </figure>
  );
}

export function EbitdaChart({ tone = "light" }: { tone?: "light" | "dark" }) {
  return (
    <EditionBars
      tone={tone}
      max={100}
      caption="Respondents reporting higher EBITDA since implementing a board, by survey edition"
      footnote="Editions with published results. Select a year for its source."
      data={ebitdaByEdition.map((e) => ({ year: e.year, value: e.pct, label: `${e.pct}%`, href: e.source.href, sourceLabel: e.source.label }))}
    />
  );
}

export function MedianCompensationChart() {
  const max = Math.max(...medianCompensation.map((m) => m.usd));
  return (
    <EditionBars
      max={max}
      caption="Median total annual director compensation, by survey edition (USD)"
      footnote="Editions whose median was published in a survey announcement. The 2020 figure is as reported in the 2021 announcement. Select a year for its source."
      data={medianCompensation.map((m) => ({
        year: m.year,
        value: m.usd,
        label: `$${(m.usd / 1000).toFixed(1).replace(/\.0$/, "")}k`,
        href: m.source.href,
        sourceLabel: m.source.label,
      }))}
    />
  );
}
