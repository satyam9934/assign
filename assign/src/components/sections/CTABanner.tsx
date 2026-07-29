"use client";

import { motion } from "framer-motion";
import { Phone } from "lucide-react";
import Button from "@/components/ui/Button";
import GradientBlob from "@/components/ui/GradientBlob";
import { company } from "@/lib/data";

export default function CTABanner() {
  return (
    <section className="section-wrap py-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.7 }}
        className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-ink-800 to-ink-900 px-8 py-16 text-center sm:px-16"
      >
        <GradientBlob className="left-1/4 top-0 h-64 w-64" variant="gold" />
        <GradientBlob className="right-1/4 bottom-0 h-64 w-64" variant="teal" />

        <div className="relative">
          <h2 className="mx-auto max-w-2xl font-display text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            Ready for facility management that feels effortless?
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-slate-400">
            Talk to our team about your property — we&apos;ll map out an
            in-house service plan within days.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button href="/contact">Request a proposal</Button>
            <a
              href={`tel:${company.phone}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white/30"
            >
              <Phone size={16} className="text-gold-400" />
              +91 {company.phone}
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
