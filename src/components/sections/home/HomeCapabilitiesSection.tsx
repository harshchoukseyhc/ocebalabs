"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MotionReveal } from "@/components/motion/MotionReveal";
import { HOME_CAPABILITIES } from "@/data/home";

export function HomeCapabilitiesSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="capabilities"
      aria-labelledby="home-capabilities-heading"
      className="border-b border-[#30332B] bg-[#10110F] py-24 sm:py-32 lg:py-36"
    >
      <Container>
        <MotionReveal>
          <SectionHeading
            titleId="home-capabilities-heading"
            eyebrow="WHAT WE BUILD"
            title="From ideas to intelligent solutions."
            description="Focused capabilities spanning automation, software architecture, digital growth, and decentralized infrastructure."
          />
        </MotionReveal>

        <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-6 md:grid-cols-2 lg:grid-cols-4">
          {HOME_CAPABILITIES.map((item, index) => (
            <MotionReveal
              key={item.number}
              delay={index * 0.04}
              className="h-full"
            >
              <motion.div
                whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="h-full"
              >
                <Link
                  href={item.href}
                  className="group flex h-full flex-col justify-between rounded-2xl border border-[#30332B] bg-[#20221E]/75 p-6 transition-colors duration-200 hover:border-[#C4F55C]/60 hover:bg-[#20221E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4F55C]"
                >
                  <div>
                    <div className="flex items-center justify-between border-b border-[#30332B] pb-4">
                      <span className="font-mono text-xs text-[#7E8375] transition-colors group-hover:text-[#C4F55C]">
                        {item.number}
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 text-[#7E8375] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C4F55C]"
                        aria-hidden="true"
                      />
                    </div>

                    <p className="mt-5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#C4F55C]">
                      {item.category}
                    </p>

                    <h3 className="mt-2 text-lg font-medium tracking-[-0.015em] text-[#F5F5F0]">
                      {item.title}
                    </h3>

                    <p className="mt-2.5 text-sm font-normal leading-[1.68] text-[#A4A99B]">
                      {item.description}
                    </p>
                  </div>
                </Link>
              </motion.div>
            </MotionReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
