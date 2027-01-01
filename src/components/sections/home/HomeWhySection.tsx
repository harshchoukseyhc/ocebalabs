"use client";

import { Target, Cpu, Layers, Compass } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MotionReveal } from "@/components/motion/MotionReveal";
import { HOME_WHY_PRINCIPLES } from "@/data/home";

const PRINCIPLE_ICONS = [Target, Cpu, Layers, Compass] as const;

export function HomeWhySection() {
  return (
    <section
      id="approach"
      aria-labelledby="home-why-heading"
      className="border-b border-[#30332B] bg-[#10110F] py-24 sm:py-32 lg:py-36"
    >
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Editorial Header */}
          <div className="lg:col-span-5">
            <MotionReveal>
              <div className="lg:sticky lg:top-24">
                <SectionHeading
                  titleId="home-why-heading"
                  eyebrow="THE OCEBA APPROACH"
                  title="Not just technology. Meaningful progress."
                  description="We focus on clear engineering judgment, practical systems, and technology decisions built to hold up beyond initial launch."
                />
              </div>
            </MotionReveal>
          </div>

          {/* Right Four Approach Principles */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-[#30332B] border-y border-[#30332B]">
              {HOME_WHY_PRINCIPLES.map((item, index) => {
                const Icon = PRINCIPLE_ICONS[index] ?? Target;
                return (
                  <MotionReveal key={item.number} delay={index * 0.06}>
                    <article className="group relative flex flex-col gap-5 py-8 sm:flex-row sm:items-start sm:gap-7 sm:py-9">
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-6 left-0 w-[2px] rounded-full bg-[#C4F55C] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                      />

                      <div className="flex items-center gap-3 sm:pl-3">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#30332B] bg-[#20221E] text-[#C4F55C] transition-colors group-hover:border-[#C4F55C]/50">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span className="font-mono text-xs text-[#7E8375] sm:hidden">
                          {item.number}
                        </span>
                      </div>

                      <div className="flex-1">
                        <div className="flex items-center justify-between gap-4">
                          <h3 className="text-xl font-medium tracking-[-0.02em] text-[#F5F5F0] sm:text-2xl">
                            {item.title}
                          </h3>
                          <span className="hidden font-mono text-xs text-[#7E8375] transition-colors group-hover:text-[#C4F55C] sm:inline">
                            {item.number}
                          </span>
                        </div>
                        <p className="mt-2.5 text-base font-normal leading-[1.7] text-[#A4A99B]">
                          {item.description}
                        </p>
                      </div>
                    </article>
                  </MotionReveal>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
