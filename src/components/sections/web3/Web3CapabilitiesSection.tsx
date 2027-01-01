"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Blocks,
  Layers,
  Cpu,
  Compass,
  TrendingUp,
  Users,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MotionReveal } from "@/components/motion/MotionReveal";
import {
  WEB3_SERVICES,
  type Web3ServiceIcon,
} from "@/data/web3-services";

const ICON_MAP: Record<Web3ServiceIcon, typeof Blocks> = {
  blocks: Blocks,
  layers: Layers,
  cpu: Cpu,
  compass: Compass,
  trendingUp: TrendingUp,
  users: Users,
};

export function Web3CapabilitiesSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="capabilities"
      aria-labelledby="web3-capabilities-heading"
      className="border-b border-[#30332B] bg-[#10110F] py-20 sm:py-28"
    >
      <Container>
        <MotionReveal>
          <SectionHeading
            titleId="web3-capabilities-heading"
            eyebrow="WEB3 CAPABILITIES"
            title="Everything you need to build in Web3."
            description="End-to-end engineering, tokenization architecture, product development, and ecosystem growth designed for builders and organizations."
          />
        </MotionReveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {WEB3_SERVICES.map((service, index) => {
            const Icon = ICON_MAP[service.icon] || Blocks;

            return (
              <MotionReveal
                key={service.slug}
                delay={index * 0.05}
                className="h-full"
              >
                <motion.article
                  whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#30332B] bg-[#20221E] p-7 transition-colors duration-200 hover:border-[#C4F55C]/60 hover:bg-[#242722] hover:shadow-[0_20px_50px_-15px_rgba(0,0,0,0.8)]"
                >
                  {/* Top subtle lime accent bar on hover */}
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
                        {service.code}
                      </span>
                    </div>

                    <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.15em] text-[#7E8375]">
                      {service.eyebrow}
                    </p>

                    <h3 className="mt-2 text-xl font-medium tracking-tight text-[#F5F5F0] sm:text-2xl">
                      {service.title}
                    </h3>

                    <p className="mt-3 text-sm leading-[1.7] text-[#A4A99B]">
                      {service.shortDescription}
                    </p>

                    {/* Concise Scope Pillars */}
                    <ul
                      aria-label={`${service.title} scope`}
                      className="mt-6 grid grid-cols-2 gap-2 border-t border-[#30332B] pt-5"
                    >
                      {service.pillars.map((pillar) => (
                        <li
                          key={pillar}
                          className="flex items-center gap-2 text-xs text-[#A4A99B]"
                        >
                          <span
                            aria-hidden="true"
                            className="h-1 w-1 shrink-0 rounded-full bg-[#C4F55C]"
                          />
                          <span>{pillar}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 border-t border-[#30332B] pt-5">
                    <Link
                      href={`/web3/${service.slug}`}
                      className="inline-flex items-center gap-2 text-sm font-medium text-[#C4F55C] transition-colors hover:text-[#D4FF75] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4F55C] rounded"
                    >
                      <span>Explore Service</span>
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
