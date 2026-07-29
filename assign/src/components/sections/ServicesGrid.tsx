"use client";

import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";
import type { Service } from "@/lib/data";

export default function ServicesGrid({ items }: { items: Service[] }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((service, i) => {
        const Icon = Icons[service.icon] as LucideIcon;
        return (
          <GlassCard key={service.slug} delay={(i % 3) * 0.08} className="group">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-gold-500/20 to-teal-500/20 text-gold-400 transition-colors group-hover:text-teal-400">
              <Icon size={22} />
            </div>
            <h3 className="mt-5 font-display text-lg font-bold text-white">
              {service.title}
            </h3>
            <p className="mt-1 text-sm font-medium text-teal-400/90">
              {service.short}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              {service.description}
            </p>
          </GlassCard>
        );
      })}
    </div>
  );
}
