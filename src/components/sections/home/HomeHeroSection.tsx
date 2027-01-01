"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { HeroVideoBackground } from "@/components/ui/HeroVideoBackground";

export function HomeHeroSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="home-hero-heading"
      className="relative -mt-16 flex min-h-[100svh] w-full items-center overflow-hidden border-b border-[#30332B] bg-[#10110F] pt-16"
    >
      {/* Preserved Official Hero Video Background */}
      <HeroVideoBackground
        videoSrc="/videos/hero-background.mp4"
        posterSrc="/images/hero-poster.jpg"
      />

      {/* Cinematic Graphite Black Scrims for Contrast & Depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#10110F]/35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#10110F]/92 via-[#10110F]/55 to-[#10110F]/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#10110F] via-transparent to-[#10110F]/60"
      />

      {/* Subtle Animated Ambient Lime Atmospheric Highlight */}
      <motion.div
        aria-hidden="true"
        animate={
          shouldReduceMotion
            ? undefined
            : { opacity: [0.22, 0.4, 0.22], scale: [1, 1.06, 1] }
        }
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -bottom-32 right-[-6%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(196,245,92,0.16)_0%,transparent_70%)] blur-3xl"
      />

      <Container className="relative z-10 py-24 sm:py-32 lg:py-40">
        <div className="max-w-4xl">
          {/* Eyebrow */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-3"
          >
            <span
              aria-hidden="true"
              className="h-[2px] w-7 bg-[#C4F55C]"
            />
            <span className="text-xs font-medium uppercase tracking-[0.22em] text-[#C4F55C]">
              OCEBA LABS / INTELLIGENT TECHNOLOGY
            </span>
          </motion.div>

          {/* Dominant Hero Headline */}
          <motion.h1
            id="home-hero-heading"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            style={{
              textShadow: "0 4px 28px rgba(16, 17, 15, 0.92)",
            }}
            className="mt-6 text-4xl font-semibold tracking-[-0.035em] leading-[1.06] text-[#F5F5F0] sm:text-6xl lg:text-[4.5rem]"
          >
            Building what moves{" "}
            <span className="text-[#C4F55C]">business</span> forward.
          </motion.h1>

          {/* Supporting Description */}
          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            style={{
              textShadow: "0 2px 18px rgba(16, 17, 15, 0.9)",
            }}
            className="mt-6 max-w-2xl text-base font-normal leading-[1.7] text-[#F5F5F0]/85 sm:text-lg lg:text-xl"
          >
            We build intelligent business solutions and decentralized
            infrastructure through AI, software and emerging technologies.
          </motion.p>

          {/* Primary & Secondary CTAs */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-col gap-3.5 sm:flex-row sm:items-center sm:gap-4"
          >
            <Button
              href="/#pillars"
              variant="primary"
              size="lg"
              iconRight={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
              className="w-full sm:w-auto shadow-lg shadow-[#C4F55C]/15"
            >
              Explore What We Do
            </Button>

            <Button
              href="/contact"
              variant="outline"
              size="lg"
              iconRight={<ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
              className="w-full sm:w-auto bg-[#10110F]/65 backdrop-blur-md"
            >
              Start a Conversation
            </Button>
          </motion.div>
        </div>
      </Container>

      {/* Subtle Bottom Scroll Cue */}
      <Link
        href="/#positioning"
        aria-label="Scroll to introduction"
        className="hidden md:inline-flex absolute bottom-7 left-1/2 -translate-x-1/2 items-center gap-2 rounded-full border border-[#30332B]/90 bg-[#10110F]/75 backdrop-blur-md px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#A4A99B] transition-colors hover:border-[#C4F55C]/50 hover:text-[#C4F55C] z-20 group"
      >
        <span>Scroll</span>
        <ArrowDown className="h-3.5 w-3.5 text-[#C4F55C] transition-transform duration-200 group-hover:translate-y-0.5" aria-hidden="true" />
      </Link>
    </section>
  );
}
