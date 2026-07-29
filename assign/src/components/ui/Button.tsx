import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
  className?: string;
  showIcon?: boolean;
};

export default function Button({
  href,
  children,
  variant = "primary",
  className,
  showIcon = true,
}: ButtonProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-all duration-300",
        variant === "primary" &&
          "bg-gradient-to-r from-gold-500 to-gold-400 text-ink-950 shadow-glow hover:scale-[1.03] hover:shadow-glow",
        variant === "ghost" &&
          "border border-white/15 bg-white/5 text-white backdrop-blur hover:border-white/30 hover:bg-white/10",
        className
      )}
    >
      {children}
      {showIcon && (
        <ArrowUpRight
          size={16}
          className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      )}
    </Link>
  );
}
