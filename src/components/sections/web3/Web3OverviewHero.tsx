"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Web3NetworkVisual } from "@/components/sections/web3/Web3NetworkVisual";

export function Web3OverviewHero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="web3-hero-heading"
      className="relative overflow-hidden border-b border-[#30332B] bg-[#10110F] py-20 sm:py-28 lg:py-32"
    >
      {/* Subtle architectural mesh grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#30332B_1px,transparent_1px),linear-gradient(to_bottom,#30332B_1px,transparent_1px)] bg-[size:64px_64px] opacity-[0.16] [mask-image:radial-gradient(ellipse_75%_75%_at_65%_40%,#000_25%,transparent_100%)]"
      />

      {/* Restrained lime glow */}
      <motion.div
        aria-hidden="true"
        animate={
          shouldReduceMotion
            ? undefined
            : { opacity: [0.3, 0.55, 0.3], scale: [1, 1.05, 1] }
        }
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-40 right-[-6%] h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(196,245,92,0.13)_0%,transparent_70%)] blur-2xl"
      />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy & CTAs */}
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
                  WEB3 SOLUTIONS
                </span>
              </div>

              <h1
                id="web3-hero-heading"
                className="mt-6 text-3xl font-medium tracking-[-0.03em] leading-[1.08] text-[#F5F5F0] sm:text-5xl lg:text-[3.5rem]"
              >
                Building what&apos;s next in the{" "}
                <span className="text-accent-gradient">decentralized world.</span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-[1.7] text-[#A4A99B] sm:text-lg">
                From blockchain infrastructure and tokenization to Web3 product
                development and ecosystem growth, we help businesses and founders
                turn decentralized ideas into real-world solutions.
              </p>

              <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                <Button
                  href="/contact?division=web3"
                  variant="primary"
                  size="lg"
                  iconRight={<ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
                  className="w-full sm:w-auto"
                >
                  Build With Us
                </Button>

                <Button
                  href="#capabilities"
                  variant="outline"
                  size="lg"
                  iconRight={<ArrowDown className="h-4 w-4" aria-hidden="true" />}
                  className="w-full sm:w-auto"
                >
                  Explore Capabilities
                </Button>
              </div>
            </motion.div>
          </div>

          {/* Right Abstract 3D Blockchain Network Visual */}
          <div className="lg:col-span-5">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <Web3NetworkVisual />
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
}
