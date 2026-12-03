import { getEditionBySlug, reportEditions, type ReportEdition } from "./reports";

export const REPORT_TAX_RATE = 8.875;
export const reportTax = (cents: number) => Math.round(cents * 8875 / 100000);

export function resolveReportSlugs(input: unknown): ReportEdition[] | null {
  if (!Array.isArray(input) || input.length < 1 || input.length > reportEditions.length ||
      input.some(value => typeof value !== "string") || new Set(input).size !== input.length) return null;
  const reports = input.map(slug => getEditionBySlug(slug));
  return reports.every((edition): edition is ReportEdition => !!edition) ? reports : null;
}

export function reportCartTotals(items: Pick<ReportEdition, "amountCents">[]) {
  const subtotal = items.reduce((sum, item) => sum + item.amountCents, 0);
  const tax = items.reduce((sum, item) => sum + reportTax(item.amountCents), 0);
  return { subtotal, tax, total: subtotal + tax };
}

export const formatReportMoney = (cents: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(cents / 100);

export type ReportOrderItem = { edition: ReportEdition; amountCents: number };
export type ReportOrder = { items: ReportOrderItem[]; amountCents: number; taxCents: number; legacy: boolean };

const integer = (value: string | undefined) => value && /^\d+$/.test(value) ? Number(value) : NaN;

export function reportOrderMetadata(metadata: Record<string, string> | null | undefined): ReportOrder | null {
  if (!metadata || metadata.store !== "lodestone-research") return null;
  const amountCents = integer(metadata.amountCents);
  const taxCents = integer(metadata.taxCents);
  const legacy = metadata.orderVersion !== "2";
  let items: ReportOrderItem[];
  if (legacy) {
    const edition = getEditionBySlug(metadata.slug || "");
    if (!edition) return null;
    items = [{ edition, amountCents }];
  } else {
    const years = (metadata.reportYears || "").split(",");
    const amounts = (metadata.reportAmounts || "").split(",").map(integer);
    if (!years.length || years.length > reportEditions.length || years.length !== amounts.length ||
        new Set(years).size !== years.length) return null;
    const resolved = years.map(year => reportEditions.find(e => e.year === year));
    if (!resolved.every((e): e is ReportEdition => !!e)) return null;
    items = resolved.map((edition, i) => ({ edition, amountCents: amounts[i] }));
  }
  if (!items.every(item => Number.isSafeInteger(item.amountCents) && item.amountCents > 0) ||
      !Number.isSafeInteger(amountCents) || !Number.isSafeInteger(taxCents) || taxCents < 0) return null;
  const totals = reportCartTotals(items);
  // Stripe may round by line or by total for a manual tax rate. Validate either
  // approved rounding convention, and the exact tax stored when checkout opened.
  if (amountCents !== totals.subtotal || (taxCents !== totals.tax && taxCents !== reportTax(amountCents))) return null;
  return { items, amountCents, taxCents, legacy };
}
