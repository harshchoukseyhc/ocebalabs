"use client";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MotionReveal } from "@/components/motion/MotionReveal";
import { ABOUT_STORY_PARAGRAPHS } from "@/data/about";

export function AboutStorySection() {
  return (
    <section
      id="our-story"
      aria-labelledby="about-story-heading"
      className="border-b border-[#30332B] bg-[#10110F] py-20 sm:py-28 lg:py-32"
    >
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Heading & Subtle Brand-Inspired Geometric Motif */}
          <div className="lg:col-span-5">
            <MotionReveal>
              <div className="lg:sticky lg:top-24">
                <SectionHeading
                  titleId="about-story-heading"
                  eyebrow="OUR STORY"
                  title="Built around the possibilities of technology."
                />

                {/* Minimal Architectural Composition */}
                <div
                  aria-hidden="true"
                  className="mt-10 overflow-hidden rounded-2xl border border-[#30332B] bg-[#20221E]/60 p-6"
                >
                  <div className="flex items-center gap-3 py-3">
                    <span className="h-2 w-2 rounded-full bg-[#C4F55C]" />
                    <div className="h-px flex-1 bg-gradient-to-r from-[#C4F55C]/60 via-[#30332B] to-[#30332B]" />
                    <span className="h-2 w-2 rounded-full border border-[#30332B] bg-[#10110F]" />
                    <div className="h-px w-12 bg-[#30332B]" />
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#7E8375]">
                      OCEBA LABS
                    </span>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-[#30332B] pt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#7E8375]">
                    <span>Intelligent Systems</span>
                    <span className="text-[#C4F55C]">Emerging Infrastructure</span>
                  </div>
                </div>
              </div>
            </MotionReveal>
          </div>

          {/* Right Editorial Narrative */}
          <div className="lg:col-span-7">
            <div className="space-y-7 border-l border-[#30332B] pl-6 sm:pl-9">
              {ABOUT_STORY_PARAGRAPHS.map((paragraph, index) => (
                <MotionReveal key={paragraph} delay={index * 0.06}>
                  <p
                    className={
                      index === 0
                        ? "text-xl font-medium leading-[1.55] tracking-[-0.015em] text-[#F5F5F0] sm:text-2xl"
                        : "text-base leading-[1.78] text-[#A4A99B] sm:text-lg"
                    }
                  >
                    {paragraph}
                  </p>
                </MotionReveal>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
