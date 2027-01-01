"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { CurrentYear } from "@/components/layout/CurrentYear";
import { MotionReveal } from "@/components/motion/MotionReveal";

const COMPANY_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/#pillars" },
  { label: "Web2", href: "/web2" },
  { label: "Web3", href: "/web3" },
];

const EXPLORE_LINKS = [
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms & Conditions", href: "/terms" },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-[#30332B] bg-[#10110F]">
      <Container className="pt-16 pb-10 sm:pt-20 sm:pb-12 lg:pt-24">
        {/* A. Upper Footer — Three Main Areas */}
        <MotionReveal>
          <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-8">
            {/* Left Column: Positioning Headline + Direct Contact Action */}
            <div className="md:col-span-6 space-y-6">
              <h2 className="max-w-md text-2xl font-semibold tracking-[-0.025em] leading-[1.2] text-[#F5F5F0] sm:text-3xl">
                Building what moves business forward.
              </h2>

              <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
                <Button
                  href="/contact"
                  variant="primary"
                  size="md"
                  iconRight={<ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
                >
                  Let&apos;s Talk
                </Button>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-sm font-normal text-[#A4A99B] underline decoration-[#30332B] underline-offset-4 transition-colors duration-200 hover:text-[#C4F55C] hover:decoration-[#C4F55C]"
                >
                  <span>Start a project inquiry</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#C4F55C]" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Middle Column: Company */}
            <div className="md:col-span-3">
              <h3 className="text-xs font-medium uppercase tracking-[0.18em] text-[#7E8375]">
                Company
              </h3>
              <ul className="mt-5 space-y-3 text-sm">
                {COMPANY_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-block text-[#A4A99B] transition-all duration-200 hover:translate-x-0.5 hover:text-[#C4F55C]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Column: Explore */}
            <div className="md:col-span-3">
              <h3 className="text-xs font-medium uppercase tracking-[0.18em] text-[#7E8375]">
                Explore
              </h3>
              <ul className="mt-5 space-y-3 text-sm">
                {EXPLORE_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-block text-[#A4A99B] transition-all duration-200 hover:translate-x-0.5 hover:text-[#C4F55C]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </MotionReveal>

        {/* B. Oversized OCEBA LABS Signature Wordmark */}
        <MotionReveal delay={0.08} yOffset={10}>
          <div className="relative mt-16 pt-4 sm:mt-20 lg:mt-24">
            {/* Subtle ambient lime depth glow centered low behind the signature */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-[radial-gradient(ellipse_60%_80%_at_50%_100%,rgba(196,245,92,0.06)_0%,transparent_75%)]"
            />

            <div className="relative flex w-full items-center justify-center gap-[0.18em] select-none overflow-hidden text-[clamp(2.2rem,12.2vw,9.5rem)] leading-[0.88]">
              {/* Official Oceba Labs Logo Symbol */}
              <div className="relative h-[0.76em] w-[0.76em] shrink-0 overflow-hidden rounded-[0.14em]">
                <Image
                  src="/images/oceba-logo.png"
                  alt="Oceba Labs"
                  width={160}
                  height={160}
                  quality={90}
                  className="h-full w-full object-contain"
                />
              </div>

              {/* Monumental Uppercase Poppins Wordmark with Subtle Vertical Fade */}
              <span
                aria-label="Oceba Labs"
                className="font-semibold uppercase tracking-[-0.04em] whitespace-nowrap bg-gradient-to-b from-[#F5F5F0] via-[#A4A99B]/65 to-[#10110F]/15 bg-clip-text text-transparent"
              >
                OCEBA LABS
              </span>
            </div>
          </div>
        </MotionReveal>

        {/* C. Thin Horizontal Divider & Bottom Footer Bar */}
        <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-[#30332B] pt-7 text-xs text-[#7E8375] sm:flex-row sm:items-center">
          <p>
            {SITE_CONFIG.name}. All rights reserved. © <CurrentYear />
          </p>

          <div className="flex flex-wrap items-center gap-5">
            <Link
              href="/privacy"
              className="transition-colors duration-200 hover:text-[#C4F55C]"
            >
              Privacy
            </Link>
            <Link
              href="/terms"
              className="transition-colors duration-200 hover:text-[#C4F55C]"
            >
              Terms
            </Link>
            <a
              href={SITE_CONFIG.socialLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-colors duration-200 hover:text-[#C4F55C]"
            >
              <span>Instagram</span>
              <ArrowUpRight className="h-3 w-3 opacity-70" aria-hidden="true" />
            </a>
            <a
              href={SITE_CONFIG.socialLinks.x}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-colors duration-200 hover:text-[#C4F55C]"
            >
              <span>X</span>
              <ArrowUpRight className="h-3 w-3 opacity-70" aria-hidden="true" />
            </a>
            <a
              href={SITE_CONFIG.socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-colors duration-200 hover:text-[#C4F55C]"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3 w-3 opacity-70" aria-hidden="true" />
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
