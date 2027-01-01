"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Compass, Layers, Code2, Rocket, TrendingUp } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MotionReveal } from "@/components/motion/MotionReveal";
import { WEB3_PROCESS_STEPS } from "@/data/web3-services";

const STEP_ICONS = [Compass, Layers, Code2, Rocket, TrendingUp] as const;

export function Web3ProcessSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="process"
      aria-labelledby="web3-process-heading"
      className="border-b border-[#30332B] bg-[#10110F] py-20 sm:py-28"
    >
      <Container>
        <MotionReveal>
          <SectionHeading
            titleId="web3-process-heading"
            eyebrow="OUR PROCESS"
            title="Discover → Architect → Build → Launch → Grow"
            description="A structured lifecycle connecting protocol architecture, product delivery, launch readiness, and sustained ecosystem growth."
          />
        </MotionReveal>

        <div className="relative mt-14">
          {/* Desktop horizontal connector track */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-0 right-0 top-[2.65rem] hidden h-[1px] bg-[#30332B] lg:block"
          >
            {!shouldReduceMotion && (
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: "left" }}
                className="h-full w-full bg-gradient-to-r from-[#C4F55C] via-[#C4F55C]/60 to-transparent"
              />
            )}
          </div>

          <ol className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {WEB3_PROCESS_STEPS.map((item, index) => {
              const Icon = STEP_ICONS[index] ?? Compass;
              return (
                <li key={item.step} className="h-full">
                  <MotionReveal delay={index * 0.06} className="h-full">
                    <div className="group relative flex h-full flex-col justify-between rounded-2xl border border-[#30332B] bg-[#20221E] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C4F55C]/60 hover:bg-[#242722]">
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-xl border border-[#30332B] bg-[#10110F] text-[#C4F55C] transition-colors group-hover:border-[#C4F55C]">
                            <Icon className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <span className="font-mono text-xs font-medium text-[#7E8375] transition-colors group-hover:text-[#C4F55C]">
                            STEP {item.step}
                          </span>
                        </div>

                        <h3 className="mt-6 text-lg font-medium tracking-tight text-[#F5F5F0]">
                          {item.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-[1.68] text-[#A4A99B]">
                          {item.description}
                        </p>
                      </div>

                      <div
                        aria-hidden="true"
                        className="mt-6 h-[1.5px] w-8 rounded-full bg-[#30332B] transition-all duration-300 group-hover:w-14 group-hover:bg-[#C4F55C]"
                      />
                    </div>
                  </MotionReveal>
                </li>
              );
            })}
          </ol>
        </div>
      </Container>
    </section>
  );
}
