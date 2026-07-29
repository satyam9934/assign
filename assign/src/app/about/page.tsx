import type { Metadata } from "next";
import Image from "next/image";
import { Anchor, ShieldCheck, ClipboardCheck, HeartHandshake } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import GradientBlob from "@/components/ui/GradientBlob";
import StatsBand from "@/components/sections/StatsBand";
import CTABanner from "@/components/sections/CTABanner";
import { company, staffWelfare } from "@/lib/data";

export const metadata: Metadata = {
  title: "About | Amaze PMS",
  description:
    "The story behind Amaze Property Management Solutions — founded in 2001, run with Navy-grade discipline, PAN India.",
};

const values = [
  {
    icon: Anchor,
    title: "Discipline first",
    description:
      "Founded by a Navy veteran, our operating culture is built on structure, not improvisation.",
  },
  {
    icon: ShieldCheck,
    title: "Everything in-house",
    description:
      "No subcontractor hand-offs. Every technician, guard and housekeeper is our own, trained to our SOPs.",
  },
  {
    icon: ClipboardCheck,
    title: "Audit-first culture",
    description:
      "Continuous EHS, security, technical and satisfaction audits keep every site accountable.",
  },
  {
    icon: HeartHandshake,
    title: "People, protected",
    description:
      "A workforce welfare program that treats our 15,000+ team members as the asset they are.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden pb-16 pt-40 sm:pt-48">
        <GradientBlob className="left-[-8%] top-16 h-72 w-72" variant="gold" />
        <div className="section-wrap relative">
          <SectionHeading
            eyebrow="Our story"
            title="Two decades of discipline, applied to property management."
            description={`${company.fullName} began in ${company.founded} as the property management arm of ${company.parentGroup}. Two decades later, we run one of the few fully in-house facility management operations PAN India.`}
          />
        </div>
      </section>

      <section className="section-wrap py-16">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div className="order-2 lg:order-1">
            <p className="eyebrow">The founder</p>
            <h2 className="mt-5 font-display text-2xl font-bold text-white sm:text-3xl">
              {company.founder}
            </h2>
            <p className="mt-2 text-sm font-medium text-teal-400">
              {company.founderTitle}
            </p>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-slate-400">
              A veteran of the Indian Navy and a Certified Security
              Practitioner, {company.founder} founded Amaze in{" "}
              {company.founded} to bring military-grade structure to an
              industry that badly needed it. That same discipline shows up
              today in our SOPs, our audit cadence and our refusal to
              subcontract a single service line.
            </p>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-slate-400">
              Headquartered in {company.hq}, Amaze now supports {" "}
              {company.parentGroup}&apos;s clientele with a workforce of
              15,000+ across more than 20 million sq.ft of managed property.
            </p>
          </div>
          <div className="order-1 lg:order-2">
            <div className="glass-panel overflow-hidden p-3">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80"
                  alt="Amaze leadership and operations team"
                  fill
                  sizes="(min-width: 1024px) 40vw, 90vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-wrap py-16">
        <SectionHeading
          eyebrow="What we stand for"
          title="Values that show up on every site, every day."
          align="center"
          className="mx-auto"
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value, i) => (
            <GlassCard key={value.title} delay={i * 0.08}>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold-500/10 text-gold-400">
                <value.icon size={20} />
              </div>
              <h3 className="mt-4 font-display text-base font-bold text-white">
                {value.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {value.description}
              </p>
            </GlassCard>
          ))}
        </div>
      </section>

      <StatsBand />

      <section className="section-wrap py-16">
        <div className="glass-panel grid gap-10 p-8 sm:p-12 lg:grid-cols-[1fr_1.3fr] lg:items-center">
          <SectionHeading
            eyebrow="Workforce welfare"
            title="We protect the people who protect your property."
            description="A structured welfare program for our 15,000+ strong workforce and their families."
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
