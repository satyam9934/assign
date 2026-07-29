"use client";

import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";
import type { whyChooseUs as whyChooseUsData } from "@/lib/data";

type Item = (typeof whyChooseUsData)[number];

export default function WhyChooseUsGrid({ items }: { items: Item[] }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item, i) => {
        const Icon = Icons[item.icon as keyof typeof Icons] as LucideIcon;
        return (
          <GlassCard key={item.title} delay={(i % 3) * 0.08}>
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-500/10 text-teal-400">
              <Icon size={20} />
            </div>
            <h3 className="mt-4 font-display text-base font-bold text-white">
              {item.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              {item.description}
            </p>
          </GlassCard>
        );
      })}
    </div>
  );
}
