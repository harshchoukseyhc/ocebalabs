import { cn } from "@/lib/cn";

interface SkeletonProps {
  className?: string;
  variant?: "rounded" | "circle" | "pill" | "rectangular";
}

export function Skeleton({
  className,
  variant = "rounded",
}: SkeletonProps) {
  const variantClasses = {
    rounded: "rounded-lg",
    circle: "rounded-full",
    pill: "rounded-full",
    rectangular: "rounded-none",
  };

  return (
    <div
      aria-hidden="true"
      className={cn(
        "animate-shimmer bg-[#20221E] border border-[#30332B]/60",
        variantClasses[variant],
        className
      )}
    />
  );
}
