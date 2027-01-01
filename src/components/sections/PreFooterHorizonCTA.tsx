"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

interface PreFooterHorizonCTAProps {
  eyebrow?: string;
  leadLine?: string;
  headline?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function PreFooterHorizonCTA({
  eyebrow = "LET'S BUILD TOGETHER",
  leadLine = "Ideas deserve to become something real.",
  headline = "Let's build what's next.",
  description = "From intelligent business solutions to decentralized infrastructure, we're ready to turn ambitious ideas into meaningful technology.",
  primaryLabel = "Start a Project",
  primaryHref = "/contact",
  secondaryLabel = "View Our Work",
  secondaryHref = "/projects",
}: PreFooterHorizonCTAProps) {
  const trackRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  // Exact match to reference video:
  // As the sticky viewport scrolls down through the track, the bright bottom radial horizon
  // recedes downward and dims smoothly into deep Graphite Black (#10110F) while the centered text stays pinned.
  const domeOpacity = useTransform(scrollYProgress, [0, 0.25, 0.65, 0.85], [1, 0.92, 0.12, 0]);
  const domeY = useTransform(scrollYProgress, [0, 0.75], ["0%", "58%"]);
  const domeScale = useTransform(scrollYProgress, [0, 0.75], [1.02, 0.76]);
  const textScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.03, 1, 0.98]);

  return (
    <section
      ref={trackRef}
      aria-labelledby="pre-footer-cta-heading"
      className={cn(
        "relative w-full bg-[#10110F]",
        shouldReduceMotion ? "min-h-[72svh]" : "h-[185svh] sm:h-[200svh]"
      )}
    >
      {/* Top hairline separator */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px bg-gradient-to-r from-transparent via-[#30332B] to-transparent"
      />

      {/* Sticky Viewport Frame: Keeps centered statement pinned while horizon glow recedes on scroll */}
      <div
        className={cn(
          "flex w-full items-center justify-center overflow-hidden bg-[#10110F]",
          shouldReduceMotion ? "min-h-[72svh] py-24" : "sticky top-0 h-[100svh]"
        )}
      >
        {/* Rising Luminous Horizon Dome (Website Graphite + Lime Theme) */}
        <motion.div
          aria-hidden="true"
          style={
            shouldReduceMotion
              ? { opacity: 0.85 }
              : {
                  opacity: domeOpacity,
                  y: domeY,
                  scale: domeScale,
                }
          }
          className="pointer-events-none absolute inset-0"
        >
          {/* Wide primary planetary glow anchored at bottom edge */}
          <div
            className="absolute inset-x-0 bottom-0 h-[78vh] w-full"
            style={{
              background:
                "radial-gradient(ellipse 80% 72% at 50% 106%, rgba(196, 245, 92, 0.78) 0%, rgba(168, 217, 68, 0.52) 22%, rgba(127, 175, 50, 0.28) 44%, rgba(32, 34, 30, 0.18) 68%, rgba(16, 17, 15, 0) 92%)",
            }}
          />

          {/* Soft upper atmospheric diffusion */}
          <div
            className="absolute bottom-[-8%] left-1/2 h-[65vh] w-[125%] -translate-x-1/2 rounded-[100%]"
            style={{
              background:
                "radial-gradient(ellipse 55% 60% at 50% 72%, rgba(196, 245, 92, 0.34) 0%, rgba(168, 217, 68, 0.12) 45%, rgba(16, 17, 15, 0) 82%)",
              filter: "blur(48px)",
            }}
          />
        </motion.div>

        {/* Pinned Centered Editorial Statement */}
        <Container className="relative z-10 py-16">
          <motion.div
            style={shouldReduceMotion ? undefined : { scale: textScale }}
            className="mx-auto max-w-4xl text-center"
          >
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#C4F55C]">
              {eyebrow}
            </p>

            {leadLine && (
              <p
                className="mt-5 text-lg font-normal tracking-tight text-[#F5F5F0]/90 sm:text-2xl"
                style={{ textShadow: "0 2px 24px rgba(16, 17, 15, 0.75)" }}
              >
                {leadLine}
              </p>
            )}

            <h2
              id="pre-footer-cta-heading"
              className={cn(
                "text-4xl font-semibold tracking-[-0.035em] leading-[1.03] text-[#F5F5F0] sm:text-6xl lg:text-[5rem]",
                leadLine ? "mt-3" : "mt-5"
              )}
              style={{
                textShadow:
                  "0 6px 36px rgba(16, 17, 15, 0.78), 0 1px 10px rgba(16, 17, 15, 0.65)",
              }}
            >
              {headline}
            </h2>

            <p
              className="mx-auto mt-6 max-w-2xl text-base leading-[1.7] text-[#F5F5F0]/80 sm:text-lg"
              style={{ textShadow: "0 2px 18px rgba(16, 17, 15, 0.85)" }}
            >
              {description}
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
              <Button
                href={primaryHref}
                variant="primary"
                size="lg"
                iconRight={<ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
                className="w-full sm:w-auto shadow-xl shadow-black/40"
              >
                {primaryLabel}
              </Button>

              {secondaryLabel && secondaryHref && (
                <Button
                  href={secondaryHref}
                  variant="outline"
                  size="lg"
                  iconRight={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                  className="w-full sm:w-auto border-[#30332B] bg-[#10110F]/85 backdrop-blur-md hover:bg-[#20221E]"
                >
                  {secondaryLabel}
                </Button>
              )}
            </div>
          </motion.div>
        </Container>
      </div>
    </section>
  );
}
