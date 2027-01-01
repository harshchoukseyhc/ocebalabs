"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MotionReveal } from "@/components/motion/MotionReveal";
import { OcebaLogoMark } from "@/components/brand/Wordmark";
import { ABOUT_ECOSYSTEM_PILLARS } from "@/data/about";

export function AboutEcosystemSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="ecosystem"
      aria-labelledby="about-ecosystem-heading"
      className="border-b border-[#30332B] bg-[#10110F] py-20 sm:py-28 lg:py-32"
    >
      <Container>
        <MotionReveal>
          <SectionHeading
            titleId="about-ecosystem-heading"
            align="center"
            eyebrow="OUR ECOSYSTEM"
            title="Different technologies. One direction."
            description="Our ecosystem brings together complementary areas of technology to create intelligent business solutions and explore the next generation of digital infrastructure."
          />
        </MotionReveal>

        {/* Central Hub + Geometric Connections */}
        <div className="mt-14">
          <MotionReveal delay={0.08}>
            <div className="mx-auto flex max-w-xs flex-col items-center">
              <div className="relative flex items-center gap-3.5 rounded-2xl border border-[#C4F55C]/45 bg-[#20221E] px-6 py-4 shadow-[0_0_35px_rgba(196,245,92,0.1)]">
                <OcebaLogoMark size={30} />
                <div>
                  <p className="text-base font-medium tracking-[-0.02em] text-[#F5F5F0]">
                    Oceba Labs
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#C4F55C]">
                    Unified Core
                  </p>
                </div>
              </div>
            </div>
          </MotionReveal>

          {/* Desktop Fine Connecting Lines SVG (Central Hub -> 3 Pillars) */}
          <div
            aria-hidden="true"
            className="mx-auto hidden max-w-5xl px-12 lg:block"
          >
            <svg
              viewBox="0 0 900 92"
              fill="none"
              className="h-[92px] w-full"
              preserveAspectRatio="none"
            >
              {/* Static architectural branch paths */}
              <path
                d="M 450 0 L 450 42 L 150 42 L 150 92"
                stroke="#30332B"
                strokeWidth="1.25"
              />
              <path
                d="M 450 0 L 450 92"
                stroke="#30332B"
                strokeWidth="1.25"
              />
              <path
                d="M 450 0 L 450 42 L 750 42 L 750 92"
                stroke="#30332B"
                strokeWidth="1.25"
              />

              {/* Junction node dot */}
              <circle cx="450" cy="42" r="4" fill="#10110F" stroke="#C4F55C" strokeWidth="1.5" />

              {/* Subtle travelling lime pulse signals */}
              {!shouldReduceMotion && (
                <>
                  <motion.path
                    d="M 450 0 L 450 42 L 150 42 L 150 92"
                    stroke="#C4F55C"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    initial={{ pathLength: 0.16, pathOffset: 0, opacity: 0 }}
                    animate={{ pathOffset: [0, 0.86], opacity: [0, 0.9, 0] }}
                    transition={{
                      duration: 3.4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                  <motion.path
                    d="M 450 0 L 450 92"
                    stroke="#C4F55C"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    initial={{ pathLength: 0.25, pathOffset: 0, opacity: 0 }}
                    animate={{ pathOffset: [0, 0.78], opacity: [0, 0.9, 0] }}
                    transition={{
                      duration: 3.4,
                      delay: 1.1,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                  <motion.path
                    d="M 450 0 L 450 42 L 750 42 L 750 92"
                    stroke="#C4F55C"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    initial={{ pathLength: 0.16, pathOffset: 0, opacity: 0 }}
                    animate={{ pathOffset: [0, 0.86], opacity: [0, 0.9, 0] }}
                    transition={{
                      duration: 3.4,
                      delay: 2.2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                </>
              )}
            </svg>
          </div>

          {/* Mobile / Tablet Vertical Connector */}
          <div
            aria-hidden="true"
            className="mx-auto my-1 h-8 w-px bg-gradient-to-b from-[#C4F55C]/60 to-[#30332B] lg:hidden"
          />

          {/* Three Connected Pillars */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {ABOUT_ECOSYSTEM_PILLARS.map((pillar, index) => (
              <MotionReveal
                key={pillar.key}
                delay={0.1 + index * 0.06}
                className="h-full"
              >
                <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#30332B] bg-[#20221E] p-7 sm:p-8 transition-all duration-200 hover:border-[#C4F55C]/60 hover:bg-[#242722]">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#C4F55C]/80 to-transparent opacity-40 transition-opacity duration-300 group-hover:opacity-100"
                  />

                  <div>
                    <div className="flex items-center justify-between border-b border-[#30332B] pb-4">
                      <span className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#C4F55C]">
                        {pillar.key}
                      </span>
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 rounded-full border border-[#C4F55C]/70 bg-[#C4F55C]/20 transition-colors group-hover:bg-[#C4F55C]"
                      />
                    </div>

                    <h3 className="mt-6 text-xl font-medium tracking-tight text-[#F5F5F0] sm:text-2xl">
                      {pillar.title}
                    </h3>

                    <p className="mt-3 text-sm leading-[1.7] text-[#A4A99B] sm:text-[0.9375rem]">
                      {pillar.description}
                    </p>
                  </div>

                  <div className="mt-7 border-t border-[#30332B] pt-5">
                    <Link
                      href={pillar.href}
                      className="inline-flex items-center gap-2 text-sm font-medium text-[#C4F55C] transition-colors hover:text-[#D4FF75] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4F55C] rounded"
                    >
                      <span>{pillar.linkLabel}</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </article>
              </MotionReveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
