import { Skeleton } from "@/components/ui/Skeleton";
import { cn } from "@/lib/cn";

interface SkeletonCardProps {
  className?: string;
  variant?: "standard" | "compact" | "bento";
}

export function SkeletonCard({
  className,
  variant = "standard",
}: SkeletonCardProps) {
  if (variant === "compact") {
    return (
      <div
        className={cn(
          "rounded-xl border border-[#30332B] bg-[#20221E]/60 p-6 space-y-4",
          className
        )}
      >
        <div className="flex items-center justify-between">
          <Skeleton className="h-9 w-9 rounded-lg" />
          <Skeleton className="h-4 w-8 rounded" />
        </div>
        <Skeleton className="h-6 w-3/4" />
        <div className="space-y-2">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
        </div>
      </div>
    );
  }

  if (variant === "bento") {
    return (
      <div
        className={cn(
          "rounded-2xl border border-[#30332B] bg-[#20221E]/70 p-7 sm:p-8 space-y-6",
          className
        )}
      >
        <div className="flex items-center justify-between">
          <Skeleton className="h-6 w-32 rounded-full" />
          <Skeleton className="h-4 w-12 rounded" />
        </div>
        <div className="space-y-3">
          <Skeleton className="h-8 w-2/3" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-4/5" />
        </div>
        <div className="grid grid-cols-2 gap-3 pt-4 border-t border-[#30332B]/50">
          <Skeleton className="h-10 rounded-lg" />
          <Skeleton className="h-10 rounded-lg" />
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "rounded-2xl border border-[#30332B] bg-[#20221E]/70 p-7 sm:p-8 space-y-5",
        className
      )}
    >
      {/* Header bar */}
      <div className="flex items-center justify-between">
        <Skeleton className="h-6 w-28 rounded-md" />
        <Skeleton className="h-5 w-8 rounded" />
      </div>

      {/* Title & Tagline */}
      <div className="space-y-2.5">
        <Skeleton className="h-7 w-4/5" />
        <Skeleton className="h-4 w-2/3" />
      </div>

      {/* Description lines */}
      <div className="space-y-2 pt-2">
        <Skeleton className="h-3.5 w-full" />
        <Skeleton className="h-3.5 w-11/12" />
        <Skeleton className="h-3.5 w-4/5" />
      </div>

      {/* Feature pills */}
      <div className="pt-4 border-t border-[#30332B]/60 space-y-2.5">
        <div className="flex items-center gap-2">
          <Skeleton className="h-2 w-2 rounded-full" />
          <Skeleton className="h-3.5 w-1/2" />
        </div>
        <div className="flex items-center gap-2">
          <Skeleton className="h-2 w-2 rounded-full" />
          <Skeleton className="h-3.5 w-2/3" />
        </div>
      </div>

      {/* Action button */}
      <div className="pt-4">
        <Skeleton className="h-10 w-36 rounded-lg" />
      </div>
    </div>
  );
}
