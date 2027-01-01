"use client";

import { Compass, Target } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { MotionReveal } from "@/components/motion/MotionReveal";

export function AboutVisionMissionSection() {
  return (
    <section
      id="vision-mission"
      aria-label="Vision and Mission"
      className="border-b border-[#30332B] bg-[#10110F] py-20 sm:py-28"
    >
      <Container>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          {/* OUR VISION — Elevated Graphite Surface with Top Lime Horizon */}
          <MotionReveal delay={0.04} className="h-full">
            <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#30332B] bg-[#20221E] p-8 sm:p-11 transition-colors duration-200 hover:border-[#C4F55C]/60">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#C4F55C] via-[#C4F55C]/40 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#C4F55C]/8 blur-2xl"
              />

              <div className="relative z-10">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#C4F55C]">
                    WHERE WE ARE GOING
                  </span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#30332B] bg-[#10110F] text-[#C4F55C]">
                    <Compass className="h-5 w-5" aria-hidden="true" />
                  </span>
                </div>

                <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.16em] text-[#7E8375]">
                  OUR VISION
                </p>

                <h2 className="mt-2 text-2xl font-medium tracking-[-0.025em] leading-[1.15] text-[#F5F5F0] sm:text-3xl lg:text-[2.25rem]">
                  Build a more intelligent future.
                </h2>
              </div>

              <p className="relative z-10 mt-8 border-t border-[#30332B] pt-6 text-base leading-[1.7] text-[#A4A99B] sm:text-lg">
                Build intelligent technology that makes businesses more
                efficient and creates opportunities for the future.
              </p>
            </article>
          </MotionReveal>

          {/* OUR MISSION — Contrasting Deep Graphite Surface with Left Lime Accent */}
          <MotionReveal delay={0.1} className="h-full">
            <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#30332B] bg-[#161814] p-8 sm:p-11 transition-colors duration-200 hover:border-[#C4F55C]/60">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-8 left-0 w-[2px] rounded-full bg-[#C4F55C]"
              />

              <div className="relative z-10">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#C4F55C]">
                    WHAT DRIVES US
                  </span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#30332B] bg-[#20221E] text-[#C4F55C]">
                    <Target className="h-5 w-5" aria-hidden="true" />
                  </span>
                </div>

                <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.16em] text-[#7E8375]">
                  OUR MISSION
                </p>

                <h2 className="mt-2 text-2xl font-medium tracking-[-0.025em] leading-[1.15] text-[#F5F5F0] sm:text-3xl lg:text-[2.25rem]">
                  Technology that solves real problems.
                </h2>
              </div>

              <p className="relative z-10 mt-8 border-t border-[#30332B] pt-6 text-base leading-[1.7] text-[#A4A99B] sm:text-lg">
                Help businesses solve real problems through AI, software and
                decentralized technology.
              </p>
            </article>
          </MotionReveal>
        </div>
      </Container>
    </section>
  );
}
