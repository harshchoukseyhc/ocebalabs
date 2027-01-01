"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Cpu, Code2, TrendingUp, Palette } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

const HERO_PILLARS = [
  {
    code: "01",
    label: "AI & Business Automation",
    href: "/web2/ai-business-automation",
    Icon: Cpu,
  },
  {
    code: "02",
    label: "Web & Software Development",
    href: "/web2/web-software-development",
    Icon: Code2,
  },
  {
    code: "03",
    label: "Digital Marketing & Growth",
    href: "/web2/digital-marketing-growth",
    Icon: TrendingUp,
  },
  {
    code: "04",
    label: "Branding & Creative Solutions",
    href: "/web2/branding-creative-solutions",
    Icon: Palette,
  },
];

export function Web2OverviewHero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="web2-hero-heading"
      className="relative overflow-hidden border-b border-[#30332B] bg-[#10110F] py-20 sm:py-28 lg:py-32"
    >
      {/* Subtle architectural grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#30332B_1px,transparent_1px),linear-gradient(to_bottom,#30332B_1px,transparent_1px)] bg-[size:64px_64px] opacity-[0.18] [mask-image:radial-gradient(ellipse_70%_75%_at_60%_35%,#000_25%,transparent_100%)]"
      />

      {/* Ambient atmospheric lime glow */}
      <motion.div
        aria-hidden="true"
        animate={
          shouldReduceMotion
            ? undefined
            : { opacity: [0.35, 0.6, 0.35], scale: [1, 1.06, 1] }
        }
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-36 right-[-8%] h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(196,245,92,0.14)_0%,transparent_68%)] blur-2xl"
      />

      {/* Secondary muted surface depth glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-[-6%] h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(164,169,155,0.06)_0%,transparent_70%)] blur-2xl"
      />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Narrative & CTAs */}
          <div className="lg:col-span-7">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-[#30332B] bg-[#20221E] px-3.5 py-1.5">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[#C4F55C] motion-safe:animate-pulse"
                />
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#C4F55C]">
                  WEB2 SOLUTIONS
                </span>
              </div>

              <h1
                id="web2-hero-heading"
                className="mt-6 text-3xl font-medium tracking-[-0.03em] leading-[1.08] text-[#F5F5F0] sm:text-5xl lg:text-[3.5rem]"
              >
                Technology that moves your business{" "}
                <span className="text-accent-gradient">forward.</span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-[1.7] text-[#A4A99B] sm:text-lg">
                We help businesses simplify operations, build digital products and
                create smarter customer experiences through software, automation
                and digital solutions.
              </p>

              <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                <Button
                  href="/contact?division=web2"
                  variant="primary"
                  size="lg"
                  iconRight={<ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
                  className="w-full sm:w-auto"
                >
                  Discuss Your Project
                </Button>

                <Button
                  href="#services"
                  variant="outline"
                  size="lg"
                  iconRight={<ArrowDown className="h-4 w-4" aria-hidden="true" />}
                  className="w-full sm:w-auto"
                >
                  Explore Services
                </Button>
              </div>
            </motion.div>
          </div>

          {/* Right Architectural Visual Surface */}
          <div className="lg:col-span-5">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="relative overflow-hidden rounded-2xl border border-[#30332B] bg-[#20221E]/90 p-6 sm:p-7 shadow-2xl shadow-black/50"
            >
              {/* Top subtle gradient accent */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#C4F55C]/80 to-transparent"
              />

              <div className="flex items-center justify-between border-b border-[#30332B] pb-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A4A99B]">
                  PRACTICE ARCHITECTURE
                </span>
                <span className="font-mono text-[11px] text-[#C4F55C]">
                  Oceba Labs
                </span>
              </div>

              <div className="mt-5 space-y-2.5">
                {HERO_PILLARS.map((pillar) => {
                  const Icon = pillar.Icon;
                  return (
                    <Link
                      key={pillar.code}
                      href={pillar.href}
                      className="group flex items-center justify-between rounded-xl border border-[#30332B] bg-[#10110F]/80 px-4 py-3.5 transition-all duration-200 hover:border-[#C4F55C]/60 hover:bg-[#161814] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4F55C]"
                    >
                      <div className="flex items-center gap-3.5">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#30332B] bg-[#20221E] text-[#A4A99B] transition-colors group-hover:border-[#C4F55C]/50 group-hover:text-[#C4F55C]">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div>
                          <span className="block font-mono text-[10px] tracking-wider text-[#7E8375]">
                            {pillar.code}
                          </span>
                          <span className="text-sm font-medium text-[#F5F5F0] transition-colors group-hover:text-white">
                            {pillar.label}
                          </span>
                        </div>
                      </div>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-[#7E8375] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C4F55C]"
                        aria-hidden="true"
                      />
                    </Link>
                  );
                })}
              </div>

              <p className="mt-5 border-t border-[#30332B] pt-4 text-xs leading-relaxed text-[#A4A99B]">
                Intelligent business systems built for practical adoption, clean
                engineering, and cohesive brand execution.
              </p>
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
}
