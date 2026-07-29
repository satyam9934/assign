import Hero from "@/components/sections/Hero";
import TrustedByStrip from "@/components/sections/TrustedByStrip";
import AboutTeaser from "@/components/sections/AboutTeaser";
import ServicesGrid from "@/components/sections/ServicesGrid";
import StatsBand from "@/components/sections/StatsBand";
import WhyChooseUsGrid from "@/components/sections/WhyChooseUsGrid";
import CTABanner from "@/components/sections/CTABanner";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { services, whyChooseUs } from "@/lib/data";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustedByStrip />
      <AboutTeaser />

      <section className="section-wrap py-24 sm:py-32">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="What we do"
            title="Ten services. One accountable team."
            description="Every line of service below is staffed, trained and audited in-house — no subcontractor hand-offs."
          />
          <Button href="/services" variant="ghost" className="shrink-0">
            View all services
          </Button>
        </div>
        <div className="mt-14">
          <ServicesGrid items={services.slice(0, 6)} />
        </div>
      </section>

      <StatsBand />

      <section className="section-wrap py-24 sm:py-32">
        <SectionHeading
          eyebrow="Why choose Amaze"
          title="The details that make facilities disappear into the background."
          align="center"
          className="mx-auto"
        />
        <div className="mt-14">
          <WhyChooseUsGrid items={whyChooseUs.slice(0, 6)} />
        </div>
        <div className="mt-10 flex justify-center">
          <Button href="/why-choose-us" variant="ghost">
            See everything we bring
          </Button>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
