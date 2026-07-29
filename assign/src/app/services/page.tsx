import type { Metadata } from "next";
import SectionHeading from "@/components/ui/SectionHeading";
import ServicesGrid from "@/components/sections/ServicesGrid";
import CTABanner from "@/components/sections/CTABanner";
import GradientBlob from "@/components/ui/GradientBlob";
import { services } from "@/lib/data";

export const metadata: Metadata = {
  title: "Services | Amaze PMS",
  description:
    "Ten integrated facility management services — housekeeping, MEP, security, pest control, gardening, STP & WTP, parking, pool maintenance, office support and deep cleaning.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="relative overflow-hidden pb-16 pt-40 sm:pt-48">
        <GradientBlob className="right-[-8%] top-16 h-72 w-72" variant="teal" />
        <div className="section-wrap relative">
          <SectionHeading
            eyebrow="Our services"
            title="Ten services, one in-house team, zero hand-offs."
            description="Every service below is staffed, supervised and audited by Amaze directly — never subcontracted."
          />
        </div>
      </section>

      <section className="section-wrap py-16">
        <ServicesGrid items={services} />
      </section>

      <CTABanner />
    </>
  );
}
