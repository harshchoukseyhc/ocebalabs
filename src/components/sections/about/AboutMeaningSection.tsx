"use client";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MotionReveal } from "@/components/motion/MotionReveal";
import { OcebaLogoLockup } from "@/components/brand/Wordmark";
import { ABOUT_MEANING_BREAKDOWN } from "@/data/about";

export function AboutMeaningSection() {
  return (
    <section
      id="meaning"
      aria-labelledby="about-meaning-heading"
      className="border-b border-[#30332B] bg-[#161814] py-20 sm:py-28"
    >
      <Container>
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Heading + Prominent Official Logo Display */}
          <div className="lg:col-span-5 space-y-8">
            <MotionReveal>
              <SectionHeading
                titleId="about-meaning-heading"
                eyebrow="THE MEANING BEHIND OCEBA"
                title="More than a name. A vision."
              />
            </MotionReveal>

            <MotionReveal delay={0.08}>
              <div className="relative overflow-hidden rounded-2xl border border-[#30332B] bg-[#10110F] p-8 sm:p-10 shadow-xl">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#C4F55C]/8 blur-2xl"
                />

                <div className="relative z-10 flex flex-col gap-6">
                  <OcebaLogoLockup size="lg" />

                  <div className="border-t border-[#30332B] pt-5">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-sm sm:text-base tracking-[0.14em]">
                      <span className="rounded-md border border-[#C4F55C]/35 bg-[#C4F55C]/10 px-2.5 py-1 text-[#C4F55C]">
                        OCEAN
                      </span>
                      <span className="text-[#7E8375]">+</span>
                      <span className="rounded-md border border-[#30332B] bg-[#20221E] px-2.5 py-1 text-[#F5F5F0]">
                        E
                      </span>
                      <span className="text-[#7E8375]">+</span>
                      <span className="rounded-md border border-[#30332B] bg-[#20221E] px-2.5 py-1 text-[#F5F5F0]">
                        BA
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </MotionReveal>
          </div>

          {/* Right Column: Compact Editorial Etymology & Supporting Statement */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-[#30332B] border-y border-[#30332B]">
              {ABOUT_MEANING_BREAKDOWN.map((item, index) => (
                <MotionReveal key={item.segment} delay={index * 0.06}>
                  <div className="group grid grid-cols-1 gap-3 py-7 sm:grid-cols-12 sm:items-baseline sm:gap-6">
                    <div className="sm:col-span-4">
                      <span className="font-mono text-2xl font-medium tracking-[0.06em] text-[#C4F55C] sm:text-[1.75rem]">
                        {item.segment}
                      </span>
                    </div>
                    <div className="sm:col-span-8">
                      <h3 className="text-xl font-medium tracking-tight text-[#F5F5F0]">
                        {item.meaning}
                      </h3>
                      <p className="mt-2 text-sm leading-[1.68] text-[#A4A99B]">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                </MotionReveal>
              ))}
            </div>

            <MotionReveal delay={0.2}>
              <p className="mt-8 text-lg font-medium leading-[1.6] tracking-[-0.015em] text-[#F5F5F0] sm:text-xl">
                &ldquo;An idea rooted in possibilities, driven by intelligence
                and built to transform the way businesses operate.&rdquo;
              </p>
            </MotionReveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
