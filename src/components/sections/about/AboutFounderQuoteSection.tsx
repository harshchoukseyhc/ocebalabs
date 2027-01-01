"use client";

import { Container } from "@/components/ui/Container";
import { MotionReveal } from "@/components/motion/MotionReveal";

export function AboutFounderQuoteSection() {
  return (
    <section
      id="perspective"
      aria-label="Founder perspective"
      className="relative overflow-hidden border-b border-[#30332B] bg-[#161814] py-24 sm:py-32 lg:py-36"
    >
      {/* Subtle radial atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(196,245,92,0.06)_0%,transparent_70%)] blur-2xl"
      />

      <Container className="relative z-10">
        <MotionReveal>
          <figure className="mx-auto max-w-4xl">
            {/* Subtle Oversized Quotation Mark */}
            <div
              aria-hidden="true"
              className="select-none font-serif text-7xl leading-none text-[#C4F55C]/65 sm:text-8xl"
            >
              &ldquo;
            </div>

            <blockquote className="-mt-4 sm:-mt-6">
              <p className="text-2xl font-medium tracking-[-0.025em] leading-[1.32] text-[#F5F5F0] sm:text-4xl lg:text-[2.65rem]">
                Technology should do more than solve today&apos;s problems. It
                should create possibilities that businesses couldn&apos;t imagine
                before.
              </p>
            </blockquote>

            <figcaption className="mt-10 flex items-center gap-4 border-t border-[#30332B] pt-6">
              <span
                aria-hidden="true"
                className="h-[2px] w-8 rounded-full bg-[#C4F55C]"
              />
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="text-base font-medium text-[#F5F5F0]">
                  Founder
                </span>
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#7E8375]">
                  Oceba Labs
                </span>
              </div>
            </figcaption>
          </figure>
        </MotionReveal>
      </Container>
    </section>
  );
}
