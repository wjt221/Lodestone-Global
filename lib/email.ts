import { Resend } from "resend";
import { SITE_NAME } from "./site";

/**
 * Transactional email via Resend. Server-only. Each function throws if
 * RESEND_API_KEY is unset so callers can fail loudly rather than silently
 * dropping a delivery. The From address must be on a Resend-verified domain
 * (set REPORTS_FROM, defaults to reports@lodestoneglobal.com).
 */

function client(): Resend {
  const key = process.env.RESEND_API_KEY;
  if (!key) throw new Error("RESEND_API_KEY is not set");
  return new Resend(key);
}

/** Escape visitor-supplied text before it is placed in an HTML email. */
export function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

const FROM = () => process.env.REPORTS_FROM || `${SITE_NAME} <reports@lodestoneglobal.com>`;
const INBOX = () => process.env.REPORTS_INBOX || "info@lodestoneglobal.com";

export async function sendReportDownload(to: string, editionYear: string, url: string, idempotencyKey?: string) {
  const result = await client().emails.send({
    from: FROM(),
    to,
    subject: `Your ${editionYear} Private Company Board Compensation Survey`,
    html: `<p>Thank you for your purchase.</p>
<p>You can download the ${editionYear} Private Company Board Compensation Survey using the private link below. The link expires in seven days.</p>
<p><a href="${url}">Download the report</a></p>
<p>If you have any questions, reply to this email.</p>
<p>${SITE_NAME}</p>`,
  }, idempotencyKey ? { idempotencyKey } : undefined);
  if (result.error) throw new Error("Report email was not accepted.");
}

export async function sendReportDownloads(to: string, reports: {year:string;url:string}[], idempotencyKey: string) {
  if (reports.length === 1) return sendReportDownload(to,reports[0].year,reports[0].url,idempotencyKey);
  const result = await client().emails.send({
    from: FROM(),
    to,
    subject: "Your Private Company Board Compensation Survey reports",
    html: `<p>Thank you for your purchase.</p><p>Your purchased reports are ready to download. Each private link expires in seven days.</p><ul>${reports.map(report=>`<li><a href="${report.url}">${report.year} Private Company Board Compensation Survey</a></li>`).join("")}</ul><p>If you have any questions, reply to this email.</p><p>${SITE_NAME}</p>`,
  },{idempotencyKey});
  if (result.error) throw new Error("Report email was not accepted.");
}

export async function sendFreeReport(to: string, name: string, url: string) {
  const result = await client().emails.send({
    from: FROM(),
    to,
    subject: `Your complimentary Private Company Board Compensation summary`,
    html: `<p>Hello ${escapeHtml(name) || "there"},</p>
<p>Thank you for your interest. You can download the complimentary summary using the private link below.</p>
<p><a href="${url}">Download the summary</a></p>
<p>${SITE_NAME}</p>`,
  });
  if (result.error) throw new Error("Summary email was not accepted.");
}

export async function notifyInbox(subject: string, lines: string[]) {
  const result = await client().emails.send({
    from: FROM(),
    to: INBOX(),
    subject,
    html: lines.map((l) => `<p>${escapeHtml(l)}</p>`).join(""),
  });
  if (result.error) throw new Error("Notification email was not accepted.");
}

/**
 * Deliver a website inquiry to the inbox of the business it is addressed to.
 * Reply-To is the visitor, so the team can respond directly. The visitor's
 * input is escaped; nothing from the form is used in a header except the
 * validated email address.
 */
export async function sendInquiry(opts: {
  to: string;
  replyTo: string;
  subject: string;
  rows: [string, string][];
  message: string;
  reference: string;
}) {
  const table = opts.rows
    .filter(([, v]) => v)
    .map(([k, v]) => `<tr><td style="padding:4px 16px 4px 0;color:#526478;vertical-align:top">${escapeHtml(k)}</td><td style="padding:4px 0">${escapeHtml(v)}</td></tr>`)
    .join("");
  const message = opts.message
    ? `<p style="white-space:pre-wrap;border-left:3px solid #10243a;padding-left:12px">${escapeHtml(opts.message)}</p>`
    : "<p><em>No message was included.</em></p>";
  const result = await client().emails.send(
    {
      from: process.env.INQUIRY_FROM || FROM(),
      to: opts.to,
      replyTo: opts.replyTo,
      subject: opts.subject,
      html: `<table style="font-family:Arial,sans-serif;font-size:14px">${table}</table>${message}<p style="color:#526478;font-size:12px">Reference ${escapeHtml(opts.reference)}. Reply to this email to respond to the sender.</p>`,
    },
    { idempotencyKey: "inquiry-" + opts.reference },
  );
  if (result.error) throw new Error("Inquiry email was not accepted.");
}
