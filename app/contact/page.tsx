import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { InquiryForm } from "@/components/InquiryForm";
import { CONTACT } from "@/lib/content";
import { BUSINESSES, type BusinessId } from "@/lib/businesses";
import { isInquiryBusiness } from "@/lib/inquiry";
import { canonicalUrl } from "@/lib/businesses";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Lodestone about board formation, E3 membership, an investment opportunity or a family investment office. Inquiries go directly to the relevant team.",
  alternates: { canonical: canonicalUrl("/contact") },
};

const intro: Record<BusinessId | "ecosystem", { title: string; body: string }> = {
  global: {
    title: "Discuss your board",
    body: "Tell us about your company and what you want a board to help you achieve. A Lodestone Global partner will reply, usually to arrange a confidential first conversation.",
  },
  e3: {
    title: "Explore E3 membership",
    body: "E3 selects members carefully. Tell us about your business and we will arrange an initial conversation to understand the opportunity and whether there is a fit.",
  },
  capital: {
    title: "Discuss an investment opportunity",
    body: "Owners seeking capital, intermediaries presenting a transaction and prospective investment partners can reach the Lodestone Capital team here. We do not solicit investments through this website.",
  },
  lfa: {
    title: "Arrange a private conversation",
    body: "Tell us how to reach you. A senior member of the Lodestone Family Advisors team will respond personally. Please do not send financial documents through this form.",
  },
  ecosystem: {
    title: "Contact Lodestone",
    body: "Tell us what you would like to discuss and we will route your note to the right team. Each Lodestone business can be engaged on its own.",
  },
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ business?: string; audience?: string }>;
}) {
  const params = await searchParams;
  const business = isInquiryBusiness(params.business) ? params.business : undefined;
  const brand: BusinessId | undefined = business && business !== "ecosystem" ? business : undefined;
  const copy = intro[business ?? "ecosystem"];
  const accent = brand ? BUSINESSES[brand].accent : "#10243A";

  return (
    <>
      <Header brand={brand} />
      <main id="main" className="bg-white text-ink">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-12 md:px-10 md:py-16 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.35fr)] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <span aria-hidden="true" className="block h-[3px] w-12" style={{ background: accent }} />
            <h1 className="mt-6 font-serif text-display-1">{copy.title}</h1>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-slate">{copy.body}</p>
            <dl className="mt-10 grid gap-5 border-t border-line pt-6 text-[0.98rem]">
              <div>
                <dt className="text-sm text-slate">Email</dt>
                <dd className="mt-1">
                  <a href={`mailto:${CONTACT.email}`} className="underline-offset-4 hover:underline">{CONTACT.email}</a>
                </dd>
              </div>
              <div>
                <dt className="text-sm text-slate">Telephone</dt>
                <dd className="mt-1">
                  <a href={CONTACT.phoneHref} className="underline-offset-4 hover:underline">{CONTACT.phone}</a>
                </dd>
              </div>
              <div>
                <dt className="text-sm text-slate">Office</dt>
                <dd className="mt-1">{CONTACT.location}</dd>
              </div>
            </dl>
          </div>
          <div className="border-t border-line pt-8 lg:border-t-0 lg:pt-0">
            <InquiryForm business={business} audience={params.audience} />
          </div>
        </div>
      </main>
      <Footer brand={brand} />
    </>
  );
}
