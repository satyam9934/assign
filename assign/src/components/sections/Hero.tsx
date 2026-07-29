"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ShieldCheck, Sparkles } from "lucide-react";
import Button from "@/components/ui/Button";
import GradientBlob from "@/components/ui/GradientBlob";
import { company } from "@/lib/data";

export default function Hero() {
  const scope = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from(".hero-eyebrow", { opacity: 0, y: 16, duration: 0.6 })
        .from(
          ".hero-line",
          { opacity: 0, y: 40, stagger: 0.12, duration: 0.8 },
          "-=0.3"
        )
        .from(
          ".hero-sub",
          { opacity: 0, y: 20, duration: 0.6 },
          "-=0.4"
        )
        .from(
          ".hero-cta > *",
          { opacity: 0, y: 16, stagger: 0.1, duration: 0.5 },
          "-=0.3"
        )
        .from(
          ".hero-visual",
          { opacity: 0, scale: 0.92, duration: 0.9 },
          "-=0.9"
        );
    }, scope);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={scope}
      className="relative overflow-hidden pb-24 pt-40 sm:pt-48"
    >
      <GradientBlob className="left-[-10%] top-10 h-72 w-72" variant="gold" />
      <GradientBlob
        className="right-[-5%] top-64 h-96 w-96"
        variant="teal"
      />

      <div className="section-wrap relative grid items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <span className="hero-eyebrow eyebrow">
            <Sparkles size={14} /> PAN India · Est. {company.founded}
          </span>

          <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
            <span className="hero-line block">Property management,</span>
            <span className="hero-line block">
              engineered like a{" "}
              <span className="text-gradient">premium service.</span>
            </span>
          </h1>

          <p className="hero-sub mt-6 max-w-lg text-base leading-relaxed text-slate-400 sm:text-lg">
            Housekeeping, MEP, security and nine more services — delivered by
            a single in-house workforce of 15,000+ across 20 million sq.ft,
            so your facility runs quietly in the background.
          </p>

          <div className="hero-cta mt-10 flex flex-wrap items-center gap-4">
            <Button href="/contact">Get started with us</Button>
            <Button href="/services" variant="ghost">
              Explore services
            </Button>
          </div>

          <div className="hero-cta mt-12 flex flex-wrap items-center gap-8">
            <div className="flex items-center gap-2 text-sm text-slate-400">
              <ShieldCheck size={18} className="text-teal-400" />
              100% in-house teams
            </div>
            <div className="h-8 w-px bg-white/10" />
            <div className="text-sm text-slate-400">
              <span className="font-display text-lg font-bold text-white">
                200+
              </span>{" "}
              trusted clients
            </div>
          </div>
        </div>

        <motion.div
          className="hero-visual relative"
          style={{ perspective: 1000 }}
        >
          <div className="glass-panel relative overflow-hidden p-3">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl">
              <Image
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80"
                alt="Modern managed commercial property"
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-transparent to-transparent" />
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: -20, y: 20 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ delay: 1, duration: 0.6 }}
            className="glass-panel absolute -left-6 bottom-8 hidden w-52 p-4 sm:block"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-teal-400">
              Live coverage
            </p>
            <p className="mt-1 font-display text-2xl font-bold text-white">
              20M+ sq.ft
            </p>
            <p className="text-xs text-slate-400">managed PAN India</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
