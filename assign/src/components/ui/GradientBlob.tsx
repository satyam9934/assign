import { cn } from "@/lib/utils";

export default function GradientBlob({
  className,
  variant = "gold",
}: {
  className?: string;
  variant?: "gold" | "teal";
}) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute rounded-full blur-3xl animate-float",
        variant === "gold"
          ? "bg-gradient-to-br from-gold-500/30 to-transparent"
          : "bg-gradient-to-br from-teal-500/25 to-transparent",
        className
      )}
    />
  );
}
