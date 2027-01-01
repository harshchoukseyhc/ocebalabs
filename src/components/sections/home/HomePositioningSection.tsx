"use client";

import { Container } from "@/components/ui/Container";
import { MotionReveal } from "@/components/motion/MotionReveal";
import { HOME_POSITIONING_IDEAS } from "@/data/home";

export function HomePositioningSection() {
  return (
    <section
      id="positioning"
      aria-labelledby="home-positioning-heading"
      className="border-b border-[#30332B] bg-[#10110F] py-24 sm:py-32 lg:py-36"
    >
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Lead */}
          <div className="lg:col-span-7">
            <MotionReveal>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#C4F55C]">
                BEYOND CONVENTIONAL TECHNOLOGY
              </p>

              <h2
                id="home-positioning-heading"
                className="mt-4 text-3xl font-semibold tracking-[-0.03em] leading-[1.1] text-[#F5F5F0] sm:text-4xl lg:text-[3rem]"
              >
                Technology is changing everything. We help businesses move with
                it.
              </h2>
            </MotionReveal>
          </div>

          <div className="lg:col-span-5 flex items-end">
            <MotionReveal delay={0.08}>
              <p className="text-base font-normal leading-[1.75] text-[#A4A99B] sm:text-lg">
                From intelligent automation to custom software and decentralized
                infrastructure, Oceba Labs brings together the technologies that
                help businesses operate smarter, build better and prepare for
                what&apos;s next.
              </p>
            </MotionReveal>
          </div>
        </div>

        {/* Three Highlighted Editorial Pillars */}
        <div className="mt-16 border-t border-[#30332B] pt-12 sm:mt-20 sm:pt-14">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-10">
            {HOME_POSITIONING_IDEAS.map((idea, index) => (
              <MotionReveal key={idea.number} delay={index * 0.07}>
                <div className="group relative border-l border-[#30332B] pl-6 transition-colors duration-200 hover:border-[#C4F55C]">
                  <span
                    aria-hidden="true"
                    className="block font-mono text-xs font-medium tracking-[0.14em] text-[#7E8375] transition-colors group-hover:text-[#C4F55C]"
                  >
                    {idea.number}
                  </span>
                  <h3 className="mt-3 text-xl font-medium tracking-[-0.02em] text-[#F5F5F0] sm:text-2xl">
                    {idea.title}
                  </h3>
                  <p className="mt-3 text-sm font-normal leading-[1.7] text-[#A4A99B] sm:text-[0.9375rem]">
                    {idea.description}
                  </p>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
