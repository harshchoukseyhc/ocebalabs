"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { OcebaLogoMark } from "@/components/brand/Wordmark";

export function AboutHeroSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="about-hero-heading"
      className="relative overflow-hidden border-b border-[#30332B] bg-[#10110F] py-20 sm:py-28 lg:py-36"
    >
      {/* Subtle architectural grid backdrop matching Web2/Web3 heroes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#30332B_1px,transparent_1px),linear-gradient(to_bottom,#30332B_1px,transparent_1px)] bg-[size:64px_64px] opacity-[0.16] [mask-image:radial-gradient(ellipse_75%_75%_at_65%_35%,#000_25%,transparent_100%)]"
      />

      {/* Ambient atmospheric lime glow */}
      <motion.div
        aria-hidden="true"
        animate={
          shouldReduceMotion
            ? undefined
            : { opacity: [0.3, 0.52, 0.3], scale: [1, 1.05, 1] }
        }
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-40 right-[-6%] h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(196,245,92,0.13)_0%,transparent_70%)] blur-2xl"
      />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Narrative */}
          <div className="lg:col-span-8">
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
                  ABOUT OCEBA LABS
                </span>
              </div>

              <h1
                id="about-hero-heading"
                className="mt-6 text-3xl font-medium tracking-[-0.03em] leading-[1.08] text-[#F5F5F0] sm:text-5xl lg:text-[3.75rem]"
              >
                Building intelligent technology for{" "}
                <span className="text-accent-gradient">what&apos;s next.</span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-[1.7] text-[#A4A99B] sm:text-lg lg:text-xl">
                We bring together AI, software and decentralized infrastructure to
                help businesses navigate complexity, unlock opportunities and
                build for the future.
              </p>

              <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                <Button
                  href="#what-we-do"
                  variant="primary"
                  size="lg"
                  iconRight={<ArrowDown className="h-4 w-4" aria-hidden="true" />}
                  className="w-full sm:w-auto"
                >
                  Explore What We Do
                </Button>

                <Button
                  href="/contact"
                  variant="outline"
                  size="lg"
                  iconRight={<ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
                  className="w-full sm:w-auto"
                >
                  Let&apos;s Talk
                </Button>
              </div>
            </motion.div>
          </div>

          {/* Right Subtle Official Emblem Framing */}
          <div className="lg:col-span-4">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex flex-col items-center justify-center overflow-hidden rounded-2xl border border-[#30332B] bg-gradient-to-br from-[#20221E] via-[#161814] to-[#10110F] p-10 sm:p-12 shadow-2xl shadow-black/50"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#C4F55C]/70 to-transparent"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-48 w-48 rounded-full border border-[#30332B]/70"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-64 w-64 rounded-full border border-dashed border-[#30332B]/45"
              />

              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="rounded-2xl border border-[#30332B] bg-[#10110F] p-5 shadow-xl shadow-black/60">
                  <OcebaLogoMark size={56} />
                </div>
                <p className="mt-6 text-lg font-medium tracking-[-0.02em] text-[#F5F5F0]">
                  Oceba Labs
                </p>
                <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#7E8375]">
                  Intelligence · Software · Web3
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
}
