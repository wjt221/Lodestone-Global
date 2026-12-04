"use client";

import { useId, useRef, useState } from "react";

type Status = "closed" | "open" | "submitting" | "success";

/**
 * Free executive summary request: name and email, no payment. Posts to
 * /api/free-report, which emails a signed, expiring download link.
 * `defaultOpen` renders the form directly (used in the research page's
 * #summary section); otherwise it starts as a quiet link.
 */
export function FreeSampleForm({ slug, year, defaultOpen = false }: { slug: string; year: string; defaultOpen?: boolean }) {
  const id = useId();
  const [status, setStatus] = useState<Status>(defaultOpen ? "open" : "closed");
  const [error, setError] = useState<string | undefined>();
  const emailRef = useRef<HTMLInputElement>(null);

  if (status === "closed") {
    return (
      <button
        type="button"
        onClick={() => setStatus("open")}
        className="inline-flex min-h-12 items-center text-base font-medium underline decoration-ink/40 underline-offset-4 hover:decoration-ink"
      >
        Get the free executive summary
      </button>
    );
  }

  if (status === "success") {
    return (
      <div role="status" className="border-l-2 border-accent-global bg-white p-5">
        <p className="font-medium">Check your email.</p>
        <p className="mt-1 text-sm text-slate">We have sent a link to the {year} executive summary. The link expires, so download it soon.</p>
      </div>
    );
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const trap = (form.elements.namedItem("company_website") as HTMLInputElement)?.value;
    const name = (form.elements.namedItem("name") as HTMLInputElement)?.value.trim() ?? "";
    const email = (form.elements.namedItem("email") as HTMLInputElement)?.value.trim() ?? "";

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Enter a valid email address.");
      emailRef.current?.focus();
      return;
    }
    setStatus("submitting");
    setError(undefined);
    try {
      const res = await fetch("/api/free-report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, name, email, company_website: trap }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setError(data.error || "Something went wrong. Please try again.");
        setStatus("open");
        return;
      }
      setStatus("success");
    } catch {
      setError("Something went wrong. Please try again.");
      setStatus("open");
    }
  }

  const field = "mt-1 block w-full border border-[#9FB1C1] bg-white px-3 py-2.5 text-base focus:border-ink focus:outline-none focus:ring-2 focus:ring-accent-global/30";

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-4 border border-line bg-white p-5 md:p-6" aria-labelledby={`${id}-title`}>
      <div className="absolute left-[-9999px]" aria-hidden="true">
        <label htmlFor={`${id}-trap`}>Company website</label>
        <input id={`${id}-trap`} name="company_website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <p id={`${id}-title`} className="font-medium">Free {year} executive summary</p>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-name`} className="text-sm font-medium">Name</label>
          <input id={`${id}-name`} name="name" type="text" autoComplete="name" maxLength={120} className={field} />
        </div>
        <div>
          <label htmlFor={`${id}-email`} className="text-sm font-medium">
            Work email <span aria-hidden="true">*</span>
          </label>
          <input
            ref={emailRef}
            id={`${id}-email`}
            name="email"
            type="email"
            required
            maxLength={254}
            autoComplete="email"
            aria-invalid={error ? "true" : undefined}
            aria-describedby={error ? `${id}-error` : undefined}
            className={field}
          />
        </div>
      </div>
      {error && (
        <p id={`${id}-error`} role="alert" className="text-sm text-[#9B2C2C]">
          {error}
        </p>
      )}
      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex min-h-12 items-center bg-ink px-6 py-3 font-medium text-white hover:bg-[#1d3f59] disabled:opacity-60"
        >
          {status === "submitting" ? "Sending…" : "Email me the summary"}
        </button>
        {!defaultOpen && (
          <button type="button" onClick={() => setStatus("closed")} className="inline-flex min-h-12 items-center text-slate hover:text-ink">
            Cancel
          </button>
        )}
      </div>
      <p className="text-xs leading-relaxed text-slate">
        We use your email to send the summary and may follow up about the survey. See our{" "}
        <a href="/privacy" className="underline underline-offset-2">privacy policy</a>.
      </p>
    </form>
  );
}
