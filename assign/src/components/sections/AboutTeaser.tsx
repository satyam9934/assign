"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Anchor, Award } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { company } from "@/lib/data";

export default function AboutTeaser() {
  return (
    <section className="section-wrap py-24 sm:py-32">
      <div className="grid items-center gap-16 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="glass-panel overflow-hidden p-3">
            <div className="relative aspect-[5/4] w-full overflow-hidden rounded-2xl">
              <Image
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80"
                alt="Amaze facility management team at work"
                fill
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="object-cover"
              />
            </div>
          </div>
          <div className="glass-panel absolute -right-6 -top-6 hidden w-44 p-4 sm:block">
            <Award size={20} className="text-gold-400" />
            <p className="mt-2 font-display text-xl font-bold text-white">
              {company.founded}
            </p>
            <p className="text-xs text-slate-400">Founded in</p>
          </div>
        </motion.div>

        <div>
          <SectionHeading
            eyebrow="About Amaze"
            title="Built by a security veteran. Run like a tight ship."
            description={`${company.fullName} is the property management arm of ${company.parentGroup}, founded in ${company.founded} by ${company.founder} — ${company.founderTitle.toLowerCase()}. Headquartered in ${company.hq}, we deliver every service in-house, PAN India.`}
          />
          <div className="mt-8 flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-4">
            <Anchor size={22} className="shrink-0 text-teal-400" />
            <p className="text-sm text-slate-400">
              A Navy veteran&apos;s discipline, applied to every checklist,
              audit and SOP across our portfolio.
            </p>
          </div>
          <Button href="/about" variant="ghost" className="mt-8">
            Our full story
          </Button>
        </div>
      </div>
    </section>
  );
}
