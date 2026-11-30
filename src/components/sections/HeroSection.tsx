import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { HeroVideoBackground } from "@/components/ui/HeroVideoBackground";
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
          </div>
        </Container>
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
