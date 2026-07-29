"use client";

import { useCountUp } from "@/hooks/useCountUp";

export default function StatCounter({
  value,
  suffix,
  label,
}: {
  value: number;
  suffix?: string;
  label: string;
}) {
  const { ref, value: animated } = useCountUp(value);

  return (
    <div ref={ref} className="flex flex-col items-center text-center sm:items-start sm:text-left">
      <p className="font-display text-4xl font-extrabold text-white sm:text-5xl">
        {animated.toLocaleString("en-IN")}
        <span className="text-gradient">{suffix}</span>
      </p>
      <p className="mt-2 text-sm font-medium text-slate-400">{label}</p>
    </div>
  );
}
