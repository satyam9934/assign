"use client";

import { motion } from "framer-motion";

const portfolioTypes = [
  "IT Campuses",
  "Corporate Parks",
  "Residential Towers",
  "Hospitals",
  "Malls & Retail",
  "Manufacturing Plants",
  "Hospitality",
  "Government Facilities",
];

const loop = [...portfolioTypes, ...portfolioTypes];

export default function TrustedByStrip() {
  return (
    <section className="relative border-y border-white/5 bg-ink-900/40 py-8">
      <div className="section-wrap mb-5 flex items-center justify-center">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-500">
          Trusted across 200+ properties, PAN India
        </p>
      </div>
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink-950 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink-950 to-transparent" />
        <motion.div
          className="flex w-max gap-12 whitespace-nowrap"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 28, ease: "linear", repeat: Infinity }}
        >
          {loop.map((item, i) => (
            <span
              key={`${item}-${i}`}
              className="font-display text-xl font-semibold text-slate-600"
            >
              {item}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
