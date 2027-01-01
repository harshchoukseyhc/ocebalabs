"use client";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MotionReveal } from "@/components/motion/MotionReveal";
import { ABOUT_CHARACTERISTICS, ABOUT_WHO_PARAGRAPHS } from "@/data/about";

export function AboutWhoWeAreSection() {
  return (
    <section
      id="who-we-are"
      aria-labelledby="about-who-heading"
      className="border-b border-[#30332B] bg-[#10110F] py-20 sm:py-28"
    >
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Identity Narrative */}
          <div className="lg:col-span-6">
            <MotionReveal>
              <SectionHeading
                titleId="about-who-heading"
                eyebrow="WHO WE ARE"
                title="We are builders of what's next."
              />
            </MotionReveal>

            <div className="mt-8 space-y-5">
              {ABOUT_WHO_PARAGRAPHS.map((paragraph, index) => (
                <MotionReveal key={paragraph} delay={index * 0.05}>
                  <p className="text-base leading-[1.75] text-[#A4A99B] sm:text-[1.0625rem]">
                    {paragraph}
                  </p>
                </MotionReveal>
              ))}
            </div>
          </div>

          {/* Right Refined Architectural Characteristics (Editorial List, Not Dashboard Cards) */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="rounded-2xl border border-[#30332B] bg-[#20221E]/65 p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-[#30332B] pb-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#C4F55C]">
                  CORE ORIENTATION
                </span>
                <span className="font-mono text-[11px] text-[#7E8375]">
                  01 — 03
                </span>
              </div>

              <ol className="divide-y divide-[#30332B]">
                {ABOUT_CHARACTERISTICS.map((item, index) => (
                  <li key={item.number}>
                    <MotionReveal delay={index * 0.06}>
                      <div className="group flex items-start gap-5 py-6 first:pt-6 last:pb-1">
                        <span className="font-mono text-sm font-medium text-[#7E8375] transition-colors group-hover:text-[#C4F55C] pt-1">
                          {item.number}.
                        </span>
                        <div className="flex-1">
                          <h3 className="text-xl font-medium tracking-tight text-[#F5F5F0] transition-colors group-hover:text-white">
                            {item.title}
                          </h3>
                          <p className="mt-2 text-sm leading-[1.7] text-[#A4A99B] sm:text-[0.9375rem]">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </MotionReveal>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
