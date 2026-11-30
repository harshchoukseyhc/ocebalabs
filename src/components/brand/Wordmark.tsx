import Link from "next/link";
import { cn } from "@/lib/cn";

interface WordmarkProps {
  href?: string;
  className?: string;
  showMark?: boolean;
}

/**
 * Clean text-based Oceba Labs wordmark with a subtle architectural ocean horizon mark.
 */
export function Wordmark({
  href = "/",
  className,
  showMark = true,
}: WordmarkProps) {
  const content = (
    <span
      className={cn(
        "inline-flex items-center gap-2.5 text-[1.0625rem] font-medium tracking-[-0.02em] text-white select-none",
        className
      )}
    >
      {showMark && (
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          aria-hidden="true"
          className="shrink-0 text-[#C4F55C]"
        >
          <rect
            x="1"
            y="1"
            width="18"
            height="18"
            rx="4"
            stroke="#30332B"
            strokeWidth="1.25"
          />
          <path
            d="M4.2 11.2C6.1 9.6 8 9.6 10 11.2C12 12.8 13.9 12.8 15.8 11.2"
            stroke="#F5F5F0"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M4.2 7.8C6.1 6.4 8 6.4 10 7.8C12 9.2 13.9 9.2 15.8 7.8"
            stroke="currentColor"
            strokeOpacity="0.85"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
        </svg>
      )}
      <span>Oceba Labs</span>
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
