import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";

export type LogoVariant = "full" | "mark";
export type LogoTheme = "dark" | "light";
export type LogoSize = "sm" | "md" | "lg" | "xl";

export interface LogoProps {
  variant?: LogoVariant;
  theme?: LogoTheme;
  size?: LogoSize;
  href?: string | null;
  showMark?: boolean;
  subtitle?: string;
  priority?: boolean;
  className?: string;
}

const MARK_SIZE_PX: Record<LogoSize, number> = {
  sm: 30,
  md: 36,
  lg: 52,
  xl: 64,
};

const MARK_CLASS: Record<LogoSize, string> = {
  sm: "h-7 w-7 sm:h-[30px] sm:w-[30px]",
  md: "h-9 w-9",
  lg: "h-12 w-12 sm:h-[52px] sm:w-[52px]",
  xl: "h-14 w-14 sm:h-16 sm:w-16",
};

const TEXT_CLASS: Record<LogoSize, string> = {
  sm: "text-base sm:text-[1.0625rem]",
  md: "text-lg sm:text-xl",
  lg: "text-xl sm:text-2xl",
  xl: "text-2xl sm:text-3xl",
};

/**
 * Official Oceba Labs Logo component using the verified brand mark asset.
 * Supports standalone mark and full wordmark lockup across dark and light surfaces.
 */
export function Logo({
  variant = "full",
  theme = "dark",
  size = "sm",
  href,
  showMark = true,
  subtitle,
  priority = false,
  className,
}: LogoProps) {
  const px = MARK_SIZE_PX[size];
  const isLight = theme === "light";

  const markNode = showMark ? (
    <span
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-md aspect-square",
        isLight ? "bg-[#10110F] p-0.5" : "bg-transparent",
        MARK_CLASS[size]
      )}
    >
      <Image
        src="/images/oceba-logo.png"
        alt="Oceba Labs"
        width={px}
        height={px}
        quality={90}
        priority={priority}
        className="h-full w-full object-contain"
      />
    </span>
  ) : null;

  const content =
    variant === "mark" ? (
      <span className={cn("inline-flex items-center select-none", className)}>
        {markNode}
      </span>
    ) : (
      <span
        className={cn(
          "inline-flex items-center select-none",
          size === "lg" || size === "xl" ? "gap-3.5" : "gap-2.5",
          className
        )}
      >
        {markNode}
        <span className="flex flex-col leading-none">
          <span
            className={cn(
              "font-medium tracking-[-0.025em] whitespace-nowrap",
              TEXT_CLASS[size],
              isLight ? "text-[#10110F]" : "text-[#F5F5F0]"
            )}
          >
            Oceba Labs
          </span>
          {subtitle && (
            <span
              className={cn(
                "mt-1.5 font-mono text-[10px] uppercase tracking-[0.2em] whitespace-nowrap",
                isLight ? "text-[#575B51]" : "text-[#7E8375]"
              )}
            >
              {subtitle}
            </span>
          )}
        </span>
      </span>
    );

  if (!href) {
    return content;
  }

  return (
    <Link
      href={href}
      aria-label="Oceba Labs home"
      className="inline-flex items-center rounded-md py-1 transition-opacity hover:opacity-90"
    >
      {content}
    </Link>
  );
}
