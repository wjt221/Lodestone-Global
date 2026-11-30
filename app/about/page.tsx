import type { Metadata } from "next";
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
    "Lodestone brings together governance, operating leadership, investment capital and family wealth advice for entrepreneurs and their families throughout their lives.",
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
              A relationship for the journey of ownership.
            </h1>
            <p className="max-w-2xl font-sans text-lg leading-relaxed text-ivory/80">
              We help entrepreneurs become better owners, investors and stewards. Wherever you are in that journey, Lodestone connects you with the people, expertise and capital to help you make the decisions that matter.
            </p>
          </Container>
        </section>

        {/* POSITIONING */}
        <Section tone="light">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <SectionHeading title="Built around the entrepreneur" />
            </div>
            <div className="flex flex-col gap-6 lg:col-span-8">
              <p className="max-w-2xl font-sans text-[1.05rem] leading-relaxed text-charcoal/75">
                When we founded Lodestone Global in {CONTACT.founded}, our focus was building high-performing boards for private companies. Working closely with owners taught us that many of their most consequential decisions extended well beyond the boardroom. They needed help executing strategy, finding exceptional people, allocating capital and preparing their families for the future.
              </p>
              <p className="max-w-2xl font-sans text-[1.05rem] leading-relaxed text-charcoal/75">
                We built the broader Lodestone ecosystem around those needs. Governance through Lodestone Global, operating leadership through E3 Scale Network, investments through Lodestone Capital and family wealth advice through Lodestone Family Advisors. Each has a distinct mandate, but they share a purpose: helping entrepreneurs realize the potential of what they have built and what they want to build next.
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
              description="One connected team, bringing together governance, operating, investment and family office experience. Select a person to explore their profile."
            />
            <Leadership />
          </div>
        </Section>
      </main>
      <Footer ecosystem />
    </>
  );
}
