/**
 * Inquiry form definition, shared by the client form and /api/inquiry so the
 * two can never disagree about what is valid.
 *
 * Deliberately short. It never asks for account numbers, asset values,
 * statements or documents, and has no file upload: sensitive family financial
 * information is exchanged only after an introduction and an NDA.
 */
import type { BusinessId } from "./businesses";

export type InquiryBusiness = BusinessId | "ecosystem";

export const INQUIRY_BUSINESSES: { id: InquiryBusiness; name: string; prompt: string }[] = [
  { id: "global", name: "Lodestone Global", prompt: "Building or improving a board" },
  { id: "e3", name: "E3 Scale Network", prompt: "Growing enterprise value with operating partners" },
  { id: "capital", name: "Lodestone Capital", prompt: "An investment or capital opportunity" },
  { id: "lfa", name: "Lodestone Family Advisors", prompt: "A family investment office" },
  { id: "ecosystem", name: "Not sure yet", prompt: "We will route your note to the right team" },
];

export const AUDIENCES: Record<InquiryBusiness, { id: string; label: string }[]> = {
  global: [
    { id: "owner", label: "Business owner, CEO or family shareholder" },
    { id: "board", label: "Existing board chair or director" },
    { id: "research", label: "Compensation research or custom benchmarking" },
    { id: "advisor", label: "Advisor, investor or intermediary" },
  ],
  e3: [
    { id: "founder", label: "Founder-led or family-owned business" },
    { id: "portfolio", label: "Private equity-backed portfolio company" },
    { id: "institution", label: "Institutional investment partner (PE, independent sponsor, family office)" },
    { id: "operator", label: "Prospective operating partner" },
  ],
  capital: [
    { id: "owner", label: "Business owner seeking capital" },
    { id: "intermediary", label: "Intermediary presenting an opportunity" },
    { id: "investor", label: "Prospective investment partner" },
  ],
  lfa: [
    { id: "family", label: "Family member or principal" },
    { id: "family-office", label: "Family office executive or CFO" },
    { id: "professional", label: "Attorney, accountant or other professional advisor" },
  ],
  ecosystem: [{ id: "general", label: "General inquiry" }],
};

/** Optional, coarse revenue band: helps E3 and Capital assess fit without requesting documents. */
export const REVENUE_BANDS = ["Under $10M", "$10M–$25M", "$25M–$100M", "$100M–$250M", "Over $250M", "Prefer not to say"];
export const REVENUE_AUDIENCES: Partial<Record<InquiryBusiness, string[]>> = {
  e3: ["founder", "portfolio"],
  capital: ["owner"],
  global: ["owner"],
};

export const LIMITS = { name: 80, email: 254, organization: 160, role: 120, phone: 40, message: 2000 };
/** Submissions faster than this after the form renders are treated as automated. */
export const MIN_FILL_MS = 2500;

export type InquiryInput = {
  business: InquiryBusiness;
  audience: string;
  firstName: string;
  lastName: string;
  email: string;
  organization?: string;
  role?: string;
  phone?: string;
  revenue?: string;
  message?: string;
  sourcePath?: string;
};

export type FieldErrors = Partial<Record<keyof InquiryInput, string>>;

const EMAIL_RE = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/;

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max + 1) : "");

export function isInquiryBusiness(v: unknown): v is InquiryBusiness {
  return typeof v === "string" && INQUIRY_BUSINESSES.some((b) => b.id === v);
}

/** Normalise untrusted input and return either a clean inquiry or field errors. */
export function validateInquiry(raw: Record<string, unknown>): { ok: true; value: InquiryInput } | { ok: false; errors: FieldErrors } {
  const errors: FieldErrors = {};
  const business = isInquiryBusiness(raw.business) ? raw.business : undefined;
  if (!business) errors.business = "Choose the business you would like to speak with.";
  const audiences = business ? AUDIENCES[business] : [];
  const audienceRaw = str(raw.audience, 40);
  const audience = audiences.length === 1 ? audiences[0].id : audienceRaw;
  if (business && !audiences.some((a) => a.id === audience)) errors.audience = "Tell us which best describes you.";

  const firstName = str(raw.firstName, LIMITS.name);
  const lastName = str(raw.lastName, LIMITS.name);
  const email = str(raw.email, LIMITS.email);
  const organization = str(raw.organization, LIMITS.organization);
  const role = str(raw.role, LIMITS.role);
  const phone = str(raw.phone, LIMITS.phone);
  const message = str(raw.message, LIMITS.message);
  const revenueRaw = str(raw.revenue, 40);
  const revenue = REVENUE_BANDS.includes(revenueRaw) ? revenueRaw : "";
  const sourcePath = str(raw.sourcePath, 200).startsWith("/") ? str(raw.sourcePath, 200) : "";

  if (!firstName) errors.firstName = "Enter your first name.";
  else if (firstName.length > LIMITS.name) errors.firstName = "First name is too long.";
  if (!lastName) errors.lastName = "Enter your last name.";
  else if (lastName.length > LIMITS.name) errors.lastName = "Last name is too long.";
  if (!email) errors.email = "Enter your email address.";
  else if (email.length > LIMITS.email || !EMAIL_RE.test(email)) errors.email = "Enter a valid email address, like name@company.com.";
  if (organization.length > LIMITS.organization) errors.organization = "Organization name is too long.";
  if (role.length > LIMITS.role) errors.role = "Title is too long.";
  if (phone && !/^[+()\-.\s\d]{7,40}$/.test(phone)) errors.phone = "Enter a valid phone number or leave it blank.";
  if (message.length > LIMITS.message) errors.message = `Keep your note under ${LIMITS.message} characters.`;
  if ((message.match(/https?:\/\//gi) || []).length > 3) errors.message = "Please include no more than three links.";

  if (Object.keys(errors).length || !business) return { ok: false, errors };
  return {
    ok: true,
    value: { business, audience, firstName, lastName, email, organization, role, phone, revenue, message, sourcePath },
  };
}

export function audienceLabel(business: InquiryBusiness, audience: string) {
  return AUDIENCES[business].find((a) => a.id === audience)?.label ?? audience;
}
export function businessName(business: InquiryBusiness) {
  return INQUIRY_BUSINESSES.find((b) => b.id === business)?.name ?? business;
}
