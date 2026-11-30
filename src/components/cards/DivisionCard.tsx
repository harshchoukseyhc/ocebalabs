import Link from "next/link";
import { ArrowRight, Sparkles, ShieldCheck } from "lucide-react";
import type { DivisionSummary } from "@/data/divisions";
import { cn } from "@/lib/cn";

interface DivisionCardProps {
  division: DivisionSummary;
  className?: string;
}

export function DivisionCard({ division, className }: DivisionCardProps) {
  const isWeb3 = division.id === "web3";

  return (
    <article
      className={cn(
        "group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#30332B] bg-[#20221E] p-7 sm:p-9 transition-all duration-300 hover:border-[#C4F55C]/60 hover:bg-[#282B25] hover:shadow-[0_20px_50px_rgba(0,0,0,0.6),0_0_25px_rgba(196,245,92,0.12)]",
        className
      )}
    >
      {/* Top ambient hover accent line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#C4F55C] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      <div>
        <div className="flex items-center justify-between gap-4">
          <span
            className={cn(
              "inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.14em]",
              isWeb3
                ? "border-[#30332B] bg-[#10110F] text-[#C4F55C]"
                : "border-[#30332B] bg-[#10110F] text-[#F5F5F0]"
            )}
          >
            {isWeb3 ? (
              <ShieldCheck className="h-3 w-3 text-[#C4F55C]" />
            ) : (
              <Sparkles className="h-3 w-3 text-[#C4F55C]" />
            )}
            {division.badge}
          </span>
          <span
            aria-hidden="true"
            className="font-mono text-xs text-[#7E8375] transition-colors group-hover:text-[#F5F5F0]"
          >
            {isWeb3 ? "02 / 02" : "01 / 02"}
          </span>
        </div>

        <h3 className="mt-6 text-2xl font-medium tracking-[-0.02em] text-[#F5F5F0] sm:text-3xl group-hover:text-white transition-colors">
          {division.title}
        </h3>
        <p className="mt-2 text-sm font-medium text-[#C4F55C] sm:text-[0.9375rem]">
          {division.tagline}
        </p>
        <p className="mt-3 text-sm leading-[1.65] text-[#A4A99B]">
          {division.description}
        </p>

        <ul
          aria-label={`${division.badge} capabilities`}
          className="mt-6 grid grid-cols-1 gap-2.5 border-t border-[#30332B] pt-6 sm:grid-cols-2"
        >
          {division.capabilities.map((capability) => (
            <li
              key={capability}
              className="flex items-center gap-2 text-xs sm:text-sm text-[#A4A99B] group-hover:text-[#F5F5F0] transition-colors"
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C4F55C]"
              />
              <span>{capability}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8 pt-4 border-t border-[#30332B]/60 flex items-center justify-between">
        <Link
          href={division.href}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#F5F5F0] transition-all group-hover:text-[#C4F55C]"
        >
          <span>{division.ctaLabel}</span>
          <ArrowRight
            aria-hidden="true"
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
          />
        </Link>

        <span className="font-mono text-[11px] text-[#7E8375]">
          {isWeb3 ? "Audited Systems" : "Zero Downtime"}
        </span>
      </div>
    </article>
  );
}
