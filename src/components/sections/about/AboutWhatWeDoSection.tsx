"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Cpu, Code2, TrendingUp, Palette } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MotionReveal } from "@/components/motion/MotionReveal";
import {
  ABOUT_CAPABILITIES,
  type AboutCapabilityIcon,
} from "@/data/about";

const ICON_MAP: Record<AboutCapabilityIcon, typeof Cpu> = {
  cpu: Cpu,
  code: Code2,
  trendingUp: TrendingUp,
  palette: Palette,
};

export function AboutWhatWeDoSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="what-we-do"
      aria-labelledby="about-what-we-do-heading"
      className="border-b border-[#30332B] bg-[#10110F] py-20 sm:py-28"
    >
      <Container>
        <MotionReveal>
          <SectionHeading
            titleId="about-what-we-do-heading"
            eyebrow="WHAT WE BUILD"
            title="Turning technology into meaningful solutions."
            description="We combine different areas of technology to help businesses build better systems, stronger digital experiences and smarter operations."
          />
        </MotionReveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {ABOUT_CAPABILITIES.map((service, index) => {
            const Icon = ICON_MAP[service.icon] || Cpu;

            return (
              <MotionReveal
                key={service.number}
                delay={index * 0.05}
                className="h-full"
              >
                <motion.article
                  whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#30332B] bg-[#20221E] p-7 sm:p-8 transition-colors duration-200 hover:border-[#C4F55C]/60 hover:bg-[#242722] hover:shadow-[0_20px_50px_-15px_rgba(0,0,0,0.8)]"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#C4F55C] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />

                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#30332B] bg-[#10110F] text-[#C4F55C] transition-colors group-hover:border-[#C4F55C]/50">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-xs text-[#7E8375] transition-colors group-hover:text-[#C4F55C]">
                        {service.number}
                      </span>
                    </div>

                    <h3 className="mt-6 text-xl font-medium tracking-tight text-[#F5F5F0] sm:text-2xl">
                      {service.title}
                    </h3>

                    <p className="mt-3 text-sm leading-[1.7] text-[#A4A99B] sm:text-[0.9375rem]">
                      {service.description}
                    </p>

                    <div className="mt-6 border-t border-[#30332B] pt-5">
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#7E8375]">
                        Capabilities
                      </p>
                      <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {service.capabilities.map((capability) => (
                          <li
                            key={capability}
                            className="flex items-center gap-2 text-xs sm:text-[0.8125rem] text-[#F5F5F0]/85"
                          >
                            <span
                              aria-hidden="true"
                              className="h-1 w-1 shrink-0 rounded-full bg-[#C4F55C]"
                            />
                            <span>{capability}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-7 border-t border-[#30332B] pt-5">
                    <Link
                      href={service.href}
                      className="inline-flex items-center gap-2 text-sm font-medium text-[#C4F55C] transition-colors hover:text-[#D4FF75] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4F55C] rounded"
                    >
                      <span>Explore {service.title}</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </motion.article>
              </MotionReveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
