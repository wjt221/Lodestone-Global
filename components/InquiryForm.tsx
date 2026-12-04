"use client";

import { useEffect, useId, useRef, useState } from "react";
import {
  INQUIRY_BUSINESSES,
  AUDIENCES,
  REVENUE_BANDS,
  REVENUE_AUDIENCES,
  LIMITS,
  validateInquiry,
  isInquiryBusiness,
  businessName,
  type FieldErrors,
  type InquiryBusiness,
} from "@/lib/inquiry";
import { CONTACT } from "@/lib/content";
import { Icon } from "@/components/ui/Icon";

type Status = "idle" | "sending" | "sent" | "error";

const field =
  "block w-full border border-[#9fb1c1] bg-white px-3 py-3 text-base text-ink placeholder:text-slate/70 focus:border-ink focus:outline-none focus-visible:shadow-[0_0_0_2px_rgba(16,36,58,0.35)] aria-[invalid=true]:border-[#a1352b]";
const labelCls = "text-sm font-medium text-ink";

/**
 * Inquiry form posting to /api/inquiry.
 *
 * `business` preselects the destination (from the page the visitor came from);
 * `lockBusiness` hides the business choice entirely, e.g. on the E3
 * membership page. Validation runs client-side with the same rules as the
 * server, errors are announced and linked to their fields, and focus moves to
 * the first problem or to the confirmation.
 */
export function InquiryForm({
  business: initialBusiness,
  audience: initialAudience,
  lockBusiness = false,
  heading,
  submitLabel = "Send inquiry",
}: {
  business?: string;
  audience?: string;
  lockBusiness?: boolean;
  heading?: string;
  submitLabel?: string;
}) {
  const id = useId();
  const startBusiness: InquiryBusiness | "" = isInquiryBusiness(initialBusiness) ? initialBusiness : "";
  const [business, setBusiness] = useState<InquiryBusiness | "">(startBusiness);
  const [audience, setAudience] = useState<string>(
    startBusiness && AUDIENCES[startBusiness].some((a) => a.id === initialAudience) ? initialAudience! : "",
  );
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState("");
  const [reference, setReference] = useState("");
  const startedAt = useRef(0);
  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);
  const errorRef = useRef<HTMLDivElement>(null);
  const [sourcePath, setSourcePath] = useState("");

  useEffect(() => {
    startedAt.current = Date.now();
    setSourcePath(window.location.pathname + window.location.search);
  }, []);

  const audiences = business ? AUDIENCES[business] : [];
  const showRevenue = !!business && !!audience && (REVENUE_AUDIENCES[business] || []).includes(audience);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    const payload = { ...data, business, audience: audiences.length === 1 ? audiences[0].id : audience, sourcePath, startedAt: startedAt.current };
    const check = validateInquiry(payload);
    if (!check.ok) {
      setErrors(check.errors);
      setServerError("");
      requestAnimationFrame(() => {
        const first = formRef.current?.querySelector<HTMLElement>("[aria-invalid=true]");
        first?.focus();
      });
      return;
    }
    setErrors({});
    setServerError("");
    setStatus("sending");
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const body = (await res.json().catch(() => ({}))) as { ok?: boolean; reference?: string; error?: string; fields?: FieldErrors };
      if (!res.ok || !body.ok) {
        if (body.fields) setErrors(body.fields);
        setServerError(body.error || "Something went wrong. Please try again.");
        setStatus("error");
        requestAnimationFrame(() => errorRef.current?.focus());
        return;
      }
      setReference(body.reference || "");
      setStatus("sent");
      requestAnimationFrame(() => doneRef.current?.focus());
    } catch {
      setServerError(`We could not reach our server. Check your connection and try again, or email ${CONTACT.email}.`);
      setStatus("error");
      requestAnimationFrame(() => errorRef.current?.focus());
    }
  }

  if (status === "sent") {
    return (
      <div ref={doneRef} tabIndex={-1} role="status" className="border-t-[3px] border-ink bg-mist p-7 outline-none md:p-9">
        <Icon name="check" size={28} className="text-ink" />
        <h2 className="mt-4 font-serif text-3xl">Thank you. Your inquiry has been sent.</h2>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-slate">
          It has been delivered to the {business ? businessName(business) : "Lodestone"} team, who will reply to the email
          address you provided, normally within two business days.
        </p>
        {reference && (
          <p className="mt-5 text-sm text-slate">
            Reference <span className="font-mono font-medium text-ink">{reference}</span>
          </p>
        )}
      </div>
    );
  }

  const err = (k: keyof FieldErrors) =>
    errors[k] ? (
      <p id={`${id}-${k}-error`} className="mt-1.5 flex items-start gap-1.5 text-sm text-[#a1352b]">
        {errors[k]}
      </p>
    ) : null;
  const aria = (k: keyof FieldErrors) => ({
    "aria-invalid": errors[k] ? (true as const) : undefined,
    "aria-describedby": errors[k] ? `${id}-${k}-error` : undefined,
  });

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="grid gap-7" aria-busy={status === "sending"}>
      {heading && <h2 className="font-serif text-3xl">{heading}</h2>}

      {!lockBusiness && (
        <fieldset>
          <legend className="text-lg font-medium">Who would you like to speak with?</legend>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {INQUIRY_BUSINESSES.map((b) => (
              <label
                key={b.id}
                className={`flex cursor-pointer items-start gap-3 border px-4 py-3.5 transition-colors ${
                  business === b.id ? "border-ink bg-mist" : "border-line bg-white hover:border-[#9fb1c1]"
                }`}
              >
                <input
                  type="radio"
                  name="business-choice"
                  value={b.id}
                  checked={business === b.id}
                  onChange={() => {
                    setBusiness(b.id);
                    setAudience("");
                  }}
                  className="mt-1 h-4 w-4 shrink-0 accent-[#10243a]"
                  {...(errors.business ? { "aria-invalid": true } : {})}
                />
                <span>
                  <span className="block font-medium">{b.name}</span>
                  <span className="mt-0.5 block text-sm text-slate">{b.prompt}</span>
                </span>
              </label>
            ))}
          </div>
          {err("business")}
        </fieldset>
      )}

      {audiences.length > 1 && (
        <fieldset>
          <legend className="text-lg font-medium">Which best describes you?</legend>
          <div className="mt-3 grid gap-2">
            {audiences.map((a) => (
              <label key={a.id} className="flex cursor-pointer items-center gap-3 py-1.5">
                <input
                  type="radio"
                  name="audience-choice"
                  value={a.id}
                  checked={audience === a.id}
                  onChange={() => setAudience(a.id)}
                  className="h-4 w-4 shrink-0 accent-[#10243a]"
                  {...(errors.audience ? { "aria-invalid": true } : {})}
                />
                <span>{a.label}</span>
              </label>
            ))}
          </div>
          {err("audience")}
        </fieldset>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-first`} className={labelCls}>First name</label>
          <input id={`${id}-first`} name="firstName" autoComplete="given-name" maxLength={LIMITS.name} required className={`${field} mt-1.5`} {...aria("firstName")} />
          {err("firstName")}
        </div>
        <div>
          <label htmlFor={`${id}-last`} className={labelCls}>Last name</label>
          <input id={`${id}-last`} name="lastName" autoComplete="family-name" maxLength={LIMITS.name} required className={`${field} mt-1.5`} {...aria("lastName")} />
          {err("lastName")}
        </div>
        <div>
          <label htmlFor={`${id}-email`} className={labelCls}>Email</label>
          <input id={`${id}-email`} name="email" type="email" autoComplete="email" maxLength={LIMITS.email} required className={`${field} mt-1.5`} {...aria("email")} />
          {err("email")}
        </div>
        <div>
          <label htmlFor={`${id}-phone`} className={labelCls}>
            Phone <span className="font-normal text-slate">(optional)</span>
          </label>
          <input id={`${id}-phone`} name="phone" type="tel" autoComplete="tel" maxLength={LIMITS.phone} className={`${field} mt-1.5`} {...aria("phone")} />
          {err("phone")}
        </div>
        <div>
          <label htmlFor={`${id}-org`} className={labelCls}>
            {business === "lfa" ? "Family office or firm" : "Company"} <span className="font-normal text-slate">(optional)</span>
          </label>
          <input id={`${id}-org`} name="organization" autoComplete="organization" maxLength={LIMITS.organization} className={`${field} mt-1.5`} {...aria("organization")} />
          {err("organization")}
        </div>
        <div>
          <label htmlFor={`${id}-role`} className={labelCls}>
            Title <span className="font-normal text-slate">(optional)</span>
          </label>
          <input id={`${id}-role`} name="role" autoComplete="organization-title" maxLength={LIMITS.role} className={`${field} mt-1.5`} {...aria("role")} />
          {err("role")}
        </div>
        {showRevenue && (
          <div className="sm:col-span-2">
            <label htmlFor={`${id}-revenue`} className={labelCls}>
              Approximate annual revenue <span className="font-normal text-slate">(optional)</span>
            </label>
            <select id={`${id}-revenue`} name="revenue" defaultValue="" className={`${field} mt-1.5`}>
              <option value="">Select a range</option>
              {REVENUE_BANDS.map((r) => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
          </div>
        )}
      </div>

      <div>
        <label htmlFor={`${id}-message`} className={labelCls}>
          What would you like to discuss? <span className="font-normal text-slate">(optional)</span>
        </label>
        <textarea id={`${id}-message`} name="message" rows={4} maxLength={LIMITS.message} className={`${field} mt-1.5`} {...aria("message")} />
        {err("message")}
        <p className="mt-2 text-sm leading-relaxed text-slate">
          Please do not include account numbers, financial statements, tax records or other confidential documents. We
          exchange sensitive information only after an introduction and, where appropriate, a confidentiality agreement.
        </p>
      </div>

      <div className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor={`${id}-trap`}>Leave this field empty</label>
        <input id={`${id}-trap`} name="company_website" tabIndex={-1} autoComplete="off" />
      </div>

      {serverError && (
        <div ref={errorRef} tabIndex={-1} role="alert" className="border-l-[3px] border-[#a1352b] bg-[#fbf1ef] px-4 py-3 text-[0.95rem] text-[#7c2620] outline-none">
          {serverError}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-5">
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex min-h-12 items-center gap-3 bg-ink px-7 font-medium text-white hover:bg-[#1d3f59] disabled:opacity-60"
        >
          {status === "sending" ? "Sending…" : submitLabel}
          <Icon name="arrow-right" />
        </button>
        <p className="text-sm text-slate">
          Your details are used only to respond to this inquiry. See our{" "}
          <a href="/privacy" className="underline underline-offset-2">privacy policy</a>.
        </p>
      </div>
    </form>
  );
}
