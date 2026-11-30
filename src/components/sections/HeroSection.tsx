import type { ReactNode } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { HeroVideoBackground } from "@/components/ui/HeroVideoBackground";
import { ChevronDown, ShieldCheck, Cpu, Zap } from "lucide-react";
import { cn } from "@/lib/cn";

interface HeroAction {
  label: string;
  href: string;
  iconRight?: ReactNode;
}

interface HeroSectionProps {
  variant?: "ocean" | "page";
  eyebrow?: string;
  title: string;
  description: string;
  primaryAction?: HeroAction;
  secondaryAction?: HeroAction;
  className?: string;
}

export function HeroSection({
  variant = "page",
  eyebrow,
  title,
  description,
  primaryAction,
  secondaryAction,
  className,
}: HeroSectionProps) {
  if (variant === "ocean") {
    return (
      <section
        aria-label="Hero"
        className={cn(
          "relative flex min-h-[92svh] sm:min-h-screen w-full items-center overflow-hidden border-b border-[#30332B] bg-[#10110F]",
          className
        )}
      >
        {/* Full-width Responsive Video Background anchored to bottom to display the glowing orb */}
        <HeroVideoBackground videoSrc="/videos/observe-hero.mp4" />

        {/* Subtle Graphite Black Overlays: Keeps glowing video subject clearly visible while ensuring text readability */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#10110F]/25 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#10110F] via-transparent to-transparent pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#10110F]/85 via-[#10110F]/40 to-transparent pointer-events-none"
        />

        <Container className="relative z-10 py-20 sm:py-28 lg:py-36">
          <div className="max-w-3xl">
            {/* Live Client Capacity Pill */}
            <div className="inline-flex items-center gap-2 rounded-full border border-[#30332B] bg-[#20221E]/85 backdrop-blur-md px-3.5 py-1 mb-5 text-[11px] font-mono uppercase tracking-widest text-[#A4A99B] shadow-lg shadow-black/40">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C4F55C] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#C4F55C]" />
              </span>
              <span>Sprint Capacity Available · Onboarding Q4/Q1</span>
            </div>

            {eyebrow && (
              <p
                style={{ textShadow: "0 1px 8px rgba(16, 17, 15, 0.9)" }}
                className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-[#C4F55C]"
              >
                {eyebrow}
              </p>
            )}

            <h1
              style={{ textShadow: "0 2px 24px rgba(16, 17, 15, 0.95), 0 1px 4px rgba(16, 17, 15, 0.98)" }}
              className="text-3xl sm:text-5xl lg:text-[3.75rem] font-medium tracking-[-0.03em] leading-[1.12] sm:leading-[1.08] text-[#F5F5F0]"
            >
              {title}
            </h1>

            <p
              style={{ textShadow: "0 1px 16px rgba(16, 17, 15, 0.9)" }}
              className="mt-5 sm:mt-6 max-w-2xl text-base sm:text-lg lg:text-xl leading-relaxed text-[#A4A99B]"
            >
              {description}
            </p>

            {(primaryAction || secondaryAction) && (
              <div className="mt-8 sm:mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                {primaryAction && (
                  <Button
                    href={primaryAction.href}
                    variant="primary"
                    size="lg"
                    iconRight={primaryAction.iconRight}
                    className="w-full sm:w-auto shadow-lg shadow-[#C4F55C]/15"
                  >
                    {primaryAction.label}
                  </Button>
                )}
                {secondaryAction && (
                  <Button
                    href={secondaryAction.href}
                    variant="outline"
                    size="lg"
                    iconRight={secondaryAction.iconRight}
                    className="w-full sm:w-auto shadow-lg shadow-[#10110F]/60"
                  >
                    {secondaryAction.label}
                  </Button>
                )}
              </div>
            )}

            {/* Micro Proof Strip: Institutional & Technical Reliability */}
            <div className="mt-12 pt-8 border-t border-[#30332B]/60 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="h-4 w-4 text-[#C4F55C] shrink-0" />
                <span className="font-mono text-xs text-[#A4A99B]">
                  99.98% Protocol Uptime
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Cpu className="h-4 w-4 text-[#C4F55C] shrink-0" />
                <span className="font-mono text-xs text-[#A4A99B]">
                  14x AI Workflow Acceleration
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Zap className="h-4 w-4 text-[#C4F55C] shrink-0" />
                <span className="font-mono text-xs text-[#A4A99B]">
                  Audited EVM &amp; Solana
                </span>
              </div>
            </div>
          </div>
        </Container>

        {/* Floating Scroll Cue to Divisions */}
        <Link
          href="/#divisions"
          aria-label="Scroll to divisions"
          className="hidden md:flex absolute bottom-6 left-1/2 -translate-x-1/2 items-center gap-2 rounded-full border border-[#30332B] bg-[#20221E]/60 backdrop-blur-md px-4 py-1.5 font-mono text-[11px] text-[#A4A99B] hover:text-[#C4F55C] hover:border-[#C4F55C]/40 transition-colors z-20 group"
        >
          <span>Explore Divisions</span>
          <ChevronDown className="h-3.5 w-3.5 text-[#C4F55C] transition-transform group-hover:translate-y-0.5" />
        </Link>
      </section>
    );
  }

  return (
    <section
      className={cn(
        "relative border-b border-[#30332B] bg-gradient-to-b from-[#20221E]/60 via-[#161814] to-[#10110F] py-16 sm:py-20 lg:py-24",
        className
      )}
    >
      <Container>
        <div className="max-w-3xl">
          {eyebrow && (
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.16em] text-[#C4F55C]">
              {eyebrow}
            </p>
          )}
          <h1 className="text-3xl font-medium tracking-[-0.03em] leading-[1.1] text-[#F5F5F0] sm:text-4xl lg:text-5xl">
            {title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-[1.65] text-[#A4A99B] sm:text-lg">
            {description}
          </p>

          {(primaryAction || secondaryAction) && (
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              {primaryAction && (
                <Button
                  href={primaryAction.href}
                  variant="primary"
                  size="md"
                  iconRight={primaryAction.iconRight}
                >
                  {primaryAction.label}
                </Button>
              )}
              {secondaryAction && (
                <Button
                  href={secondaryAction.href}
                  variant="outline"
                  size="md"
                  iconRight={secondaryAction.iconRight}
                >
                  {secondaryAction.label}
                </Button>
              )}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
