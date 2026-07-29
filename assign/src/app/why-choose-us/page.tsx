import type { Metadata } from "next";
import { HeartHandshake } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import WhyChooseUsGrid from "@/components/sections/WhyChooseUsGrid";
import CTABanner from "@/components/sections/CTABanner";
import GradientBlob from "@/components/ui/GradientBlob";
import { whyChooseUs, staffWelfare } from "@/lib/data";

export const metadata: Metadata = {
  title: "Why Choose Us | Amaze PMS",
  description:
    "Eleven reasons clients trust Amaze with 20M+ sq.ft of property, PAN India — from in-house teams to government liaison.",
};

export default function WhyChooseUsPage() {
  return (
    <>
      <section className="relative overflow-hidden pb-16 pt-40 sm:pt-48">
        <GradientBlob className="left-[-8%] top-16 h-72 w-72" variant="gold" />
        <div className="section-wrap relative">
          <SectionHeading
            eyebrow="Why choose Amaze"
            title="The operational details clients notice most."
            description="These are the systems running quietly behind every property we manage."
          />
        </div>
      </section>

      <section className="section-wrap py-16">
        <WhyChooseUsGrid items={whyChooseUs} />
      </section>

      <section className="section-wrap py-16">
        <div className="glass-panel grid gap-10 p-8 sm:p-12 lg:grid-cols-[1fr_1.3fr] lg:items-center">
          <SectionHeading
            eyebrow="Workforce welfare"
            title="Because the team behind your property matters too."
          />
          <ul className="grid gap-4 sm:grid-cols-2">
            {staffWelfare.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-2xl border border-white/5 bg-white/[0.02] p-4 text-sm text-slate-300"
              >
                <HeartHandshake
                  size={16}
                  className="mt-0.5 shrink-0 text-teal-400"
                />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
