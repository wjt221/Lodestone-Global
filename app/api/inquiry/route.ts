import { randomBytes, createHmac } from "node:crypto";
import { NextResponse } from "next/server";
import { validateInquiry, audienceLabel, businessName, MIN_FILL_MS, type InquiryBusiness, type InquiryInput } from "@/lib/inquiry";
import { sendInquiry } from "@/lib/email";
import { CONTACT } from "@/lib/content";
import { businessForHost } from "@/lib/businesses";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Website inquiry submission.
 *
 * Routing: each business has its own inbox, configured by environment
 * variable (INQUIRY_TO_GLOBAL, INQUIRY_TO_E3, INQUIRY_TO_CAPITAL,
 * INQUIRY_TO_LFA, INQUIRY_TO_DEFAULT), falling back to the public firm address.
 * Delivery uses Resend, the provider already used for report fulfilment.
 *
 * Recording: if, and only if, an approved CRM or inquiry system endpoint is
 * configured for a business (INQUIRY_WEBHOOK_<BUSINESS> with
 * INQUIRY_WEBHOOK_SECRET), the inquiry is also POSTed there with an HMAC
 * signature. There is deliberately no shared default webhook, so Family
 * Advisors inquiries can only reach a system configured for Family Advisors.
 *
 * Abuse controls: same-origin check, honeypot, minimum fill time, link limit,
 * size limit and a best-effort per-IP rate limit.
 */

const json = (data: unknown, status = 200) =>
  NextResponse.json(data, { status, headers: { "Cache-Control": "no-store" } });

const ENV_KEY: Record<InquiryBusiness, string> = {
  global: "GLOBAL",
  e3: "E3",
  capital: "CAPITAL",
  lfa: "LFA",
  ecosystem: "DEFAULT",
};

function recipientFor(business: InquiryBusiness) {
  return process.env[`INQUIRY_TO_${ENV_KEY[business]}`] || process.env.INQUIRY_TO_DEFAULT || CONTACT.email;
}

// Best-effort rate limit. Serverless instances do not share memory, so this
// bounds bursts per instance rather than guaranteeing a global limit.
const hits = new Map<string, number[]>();
function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > 5;
}

function sameOrigin(req: Request) {
  const origin = req.headers.get("origin");
  if (!origin) return false;
  try {
    const host = (req.headers.get("x-forwarded-host") || req.headers.get("host") || "").split(",")[0].trim();
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

async function recordInCrm(business: InquiryBusiness, payload: Record<string, unknown>) {
  const url = process.env[`INQUIRY_WEBHOOK_${ENV_KEY[business]}`];
  const secret = process.env.INQUIRY_WEBHOOK_SECRET;
  if (!url || !secret || !url.startsWith("https://")) return "not-configured";
  const body = JSON.stringify(payload);
  const signature = createHmac("sha256", secret).update(body).digest("hex");
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Lodestone-Signature": signature },
    body,
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error("CRM rejected the inquiry");
  return "recorded";
}

export async function POST(req: Request) {
  if (!sameOrigin(req)) return json({ error: "This form must be submitted from the Lodestone website." }, 403);
  const length = Number(req.headers.get("content-length") || 0);
  if (length > 16_000) return json({ error: "This submission is too large." }, 413);

  let raw: Record<string, unknown>;
  try {
    raw = await req.json();
  } catch {
    return json({ error: "We could not read this submission. Please try again." }, 400);
  }

  // Honeypot and timing: answer as if accepted, so automated senders learn nothing.
  const startedAt = Number(raw.startedAt);
  if (raw.company_website || !Number.isFinite(startedAt) || Date.now() - startedAt < MIN_FILL_MS) {
    return json({ ok: true, reference: "LG-" + randomBytes(4).toString("hex").toUpperCase() });
  }

  const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "unknown";
  if (rateLimited(ip)) {
    return json({ error: "We have received several messages from you in a short time. Please wait a few minutes or email us directly." }, 429);
  }

  const result = validateInquiry(raw);
  if (!result.ok) return json({ error: "Please correct the highlighted fields.", fields: result.errors }, 422);
  const inquiry: InquiryInput = result.value;

  if (!process.env.RESEND_API_KEY) {
    return json(
      {
        error: `Our inquiry system is not available right now. Please email ${CONTACT.email} or call ${CONTACT.phone}.`,
        fallback: true,
      },
      503,
    );
  }

  const reference = "LG-" + randomBytes(4).toString("hex").toUpperCase();
  const host = (req.headers.get("x-forwarded-host") || req.headers.get("host") || "").split(",")[0].trim();
  const domainBusiness = businessForHost(host);
  const name = `${inquiry.firstName} ${inquiry.lastName}`;
  const submittedAt = new Date().toISOString();

  try {
    await sendInquiry({
      to: recipientFor(inquiry.business),
      replyTo: inquiry.email,
      subject: `Website inquiry — ${businessName(inquiry.business)} — ${name}`,
      reference,
      message: inquiry.message || "",
      rows: [
        ["Business", businessName(inquiry.business)],
        ["Inquiry type", audienceLabel(inquiry.business, inquiry.audience)],
        ["Name", name],
        ["Email", inquiry.email],
        ["Phone", inquiry.phone || ""],
        ["Organization", inquiry.organization || ""],
        ["Title", inquiry.role || ""],
        ["Approximate revenue", inquiry.revenue || ""],
        ["Submitted from", `${host}${inquiry.sourcePath || ""}`],
        ["Domain business", domainBusiness ? businessName(domainBusiness) : "Preview / other"],
        ["Received", submittedAt],
      ],
    });
  } catch {
    return json(
      { error: `Your message could not be delivered. Please try again, or email ${CONTACT.email}.`, fallback: true },
      502,
    );
  }

  // The inquiry has reached the team's inbox. CRM recording is additive; a
  // failure there must not tell the visitor their message was lost.
  let crm = "not-configured";
  try {
    crm = await recordInCrm(inquiry.business, { reference, submittedAt, host, ...inquiry });
  } catch {
    crm = "failed";
  }

  return json({ ok: true, reference, crm: crm === "recorded" });
}
