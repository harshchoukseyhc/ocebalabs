"use client";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MotionReveal } from "@/components/motion/MotionReveal";
import { ABOUT_PRINCIPLES } from "@/data/about";

export function AboutPrinciplesSection() {
  return (
    <section
      id="principles"
      aria-labelledby="about-principles-heading"
      className="border-b border-[#30332B] bg-[#161814] py-20 sm:py-28 lg:py-32"
    >
      <Container>
        <MotionReveal>
          <SectionHeading
            titleId="about-principles-heading"
            eyebrow="WHAT GUIDES US"
            title="Principles that shape everything we build."
          />
        </MotionReveal>

        <ol className="mt-14 divide-y divide-[#30332B] border-y border-[#30332B]">
          {ABOUT_PRINCIPLES.map((principle, index) => (
            <li key={principle.number}>
              <MotionReveal delay={index * 0.05}>
                <article className="group grid grid-cols-1 gap-4 py-8 sm:grid-cols-12 sm:items-baseline sm:gap-8 sm:py-10 transition-colors duration-200">
                  {/* Large Editorial Number */}
                  <div className="sm:col-span-2">
                    <span className="font-mono text-3xl font-medium tracking-tight text-[#30332B] transition-colors duration-200 group-hover:text-[#C4F55C] sm:text-4xl lg:text-[2.75rem]">
                      {principle.number}
                    </span>
                  </div>

                  {/* Principle Name + Tagline */}
                  <div className="sm:col-span-4">
                    <h3 className="text-xl font-medium tracking-tight text-[#F5F5F0] sm:text-2xl">
                      {principle.title}
                    </h3>
                    <p className="mt-1.5 font-mono text-xs uppercase tracking-[0.14em] text-[#C4F55C]">
                      {principle.tagline}
                    </p>
                  </div>

                  {/* Principle Explanation */}
                  <div className="sm:col-span-6">
                    <p className="text-base leading-[1.72] text-[#A4A99B]">
                      {principle.description}
                    </p>
                  </div>
                </article>
              </MotionReveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
