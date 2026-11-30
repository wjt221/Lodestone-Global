import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Section } from "@/components/Section";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { BackgroundPhoto } from "@/components/BackgroundPhoto";
import { EcosystemFlywheel } from "@/components/EcosystemFlywheel";
import { Leadership } from "@/components/Leadership";
import { photos } from "@/components/photos";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, personJsonLd } from "@/lib/seo";
import { CONTACT, leadership } from "@/lib/content";

export const metadata: Metadata = {
  title: { absolute: "About Us | Lodestone" },
  description:
    "Lodestone is an integrated practice serving entrepreneurial owners and families: governance advisory, an operating-partner network, an investment platform, and a multi-family office.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Lodestone",
    description:
      "An integrated practice for entrepreneurial owners and families, coordinating governance, operating support, capital, and family wealth.",
    url: "/about",
  },
};

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
          ]),
          ...leadership.map(personJsonLd),
        ]}
      />
      <Header />
      <main id="main">
        {/* MASTHEAD */}
        <section className="relative overflow-hidden pt-[4.25rem] text-ivory">
          <BackgroundPhoto src={photos.aboutMasthead.src} alt={photos.aboutMasthead.alt} priority overlayClassName="bg-navy/85" />
          <Container className="relative z-10 flex flex-col gap-6 py-24 md:py-28">
            
            <h1 className="max-w-3xl font-serif text-display-1 font-semibold text-ivory">
              About Lodestone
            </h1>
            <p className="max-w-2xl font-sans text-lg leading-relaxed text-ivory/80">
              A connected guide through some of the most important decisions in your business, your wealth and your family’s life.
            </p>
          </Container>
        </section>

        {/* POSITIONING */}
        <Section tone="light">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <SectionHeading title="Our story" />
            </div>
            <div className="flex flex-col gap-6 lg:col-span-8">
              <p className="max-w-2xl font-sans text-[1.05rem] leading-relaxed text-charcoal/75">
                Lodestone Global has worked in the private-company board market since {CONTACT.founded}.
                That specialization is the foundation of everything else. Owners came to us to build
                and strengthen boards, and those relationships surfaced the same questions again and
                again: how to scale the business, how to allocate the capital it produced, and how to
                steward the wealth that followed.
              </p>
              <p className="max-w-2xl font-sans text-[1.05rem] leading-relaxed text-charcoal/75">
                A strong board can identify what a business needs to do next, but it cannot supply every capability to execute it. Growth creates new demands for leadership and capital. Success then raises a different set of questions about investing, family and the life an owner wants to live. We built Lodestone around those connections, so the relationships and expertise developed at one stage can help you at the next.
              </p>
            </div>
          </div>
        </Section>

        <EcosystemFlywheel />

        {/* HOW WE WORK */}
        <Section tone="light">
          <div className="flex flex-col gap-12">
            <SectionHeading title="Our philosophy and values" />
            <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
              {[{step:"01",title:"Excellence without ego",body:"We seek exceptional expertise, intellectual honesty and humility. The quality of the outcome matters more than who gets credit."},{step:"02",title:"Enduring trust",body:"We build long-term relationships grounded in integrity, discretion and doing what we say we will do."},{step:"03",title:"Aligned interests",body:"We work alongside owners, investors and families with a clear understanding of what success means to them. We believe strong relationships require mutual contribution and accountability."}].map((s) => (
                <div key={s.step} className="flex flex-col gap-4 border-t border-charcoal/20 pt-6">
                  <span className="index-number">{s.step}</span>
                  <h3 className="font-serif text-xl font-normal text-navy">{s.title}</h3>
                  <p className="font-sans text-[0.92rem] leading-relaxed text-charcoal/80">{s.body}</p>
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* Single shared ecosystem team roster. */}
        <Section id="team" tone="parchment">
          <div className="flex flex-col gap-12">
            <SectionHeading
              title="Our people"
              description="Meet the people across the Lodestone ecosystem, bringing together governance, operating, investment and family office experience."
            />
            <Leadership />
          </div>
        </Section>
      </main>
      <Footer ecosystem />
    </>
  );
}
