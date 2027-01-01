"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MotionReveal } from "@/components/motion/MotionReveal";
import { OcebaLogoMark } from "@/components/brand/Wordmark";
import { HOME_ECOSYSTEM_NODES, type HomeEcosystemNode } from "@/data/home";

function EcosystemCard({ node }: { node: HomeEcosystemNode }) {
  return (
    <Link
      href={node.href}
      className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#30332B] bg-[#20221E] p-6 sm:p-7 transition-all duration-200 hover:border-[#C4F55C]/60 hover:bg-[#242722] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4F55C]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#C4F55C]/80 to-transparent opacity-30 transition-opacity duration-300 group-hover:opacity-100"
      />
      <div>
        <div className="flex items-center justify-between border-b border-[#30332B] pb-3.5">
          <span className="text-xs font-medium uppercase tracking-[0.18em] text-[#C4F55C]">
            {node.key}
          </span>
          <ArrowRight
            className="h-4 w-4 text-[#7E8375] transition-all duration-200 group-hover:translate-x-1 group-hover:text-[#C4F55C]"
            aria-hidden="true"
          />
        </div>
        <h3 className="mt-5 text-xl font-medium tracking-[-0.02em] text-[#F5F5F0]">
          {node.title}: {node.subtitle}
        </h3>
        <p className="mt-2.5 text-sm font-normal leading-[1.7] text-[#A4A99B]">
          {node.description}
        </p>
      </div>
    </Link>
  );
}

export function HomeEcosystemSection() {
  const shouldReduceMotion = useReducedMotion();

  const web2 = HOME_ECOSYSTEM_NODES[0];
  const ai = HOME_ECOSYSTEM_NODES[1];
  const web3 = HOME_ECOSYSTEM_NODES[2];

  return (
    <section
      id="ecosystem"
      aria-labelledby="home-ecosystem-heading"
      className="relative overflow-hidden border-b border-[#30332B] bg-[#161814] py-24 sm:py-32 lg:py-36"
    >
      <Container>
        <MotionReveal>
          <SectionHeading
            titleId="home-ecosystem-heading"
            align="center"
            eyebrow="OUR ECOSYSTEM"
            title="Different technologies. One direction."
            description="Web2 digital foundations, AI intelligence, and Web3 decentralized infrastructure unified under Oceba Labs."
          />
        </MotionReveal>

        {/* Connected Center-Hub Constellation */}
        <div className="relative mx-auto mt-16 max-w-5xl">
          {/* Desktop Radial Layout: AI Top, Logo Hub Exact Center, Web2 & Web3 Anchoring Base */}
          <div className="hidden lg:block">
            {/* Top Node: AI */}
            <div className="mx-auto max-w-sm">
              <MotionReveal delay={0.04}>
                <EcosystemCard node={ai} />
              </MotionReveal>
            </div>

            {/* SVG Upper Connector + Center Logo Hub + Lower Branch Connectors */}
            <div className="relative flex flex-col items-center">
              <svg
                aria-hidden="true"
                viewBox="0 0 800 220"
                fill="none"
                className="h-[220px] w-full"
              >
                {/* Vertical line from AI down to Center Hub */}
                <line x1="400" y1="0" x2="400" y2="110" stroke="#30332B" strokeWidth="1.25" />

                {/* Diagonal / stepped lines from Center Hub to Web2 (left) and Web3 (right) */}
                <path
                  d="M 400 110 L 400 154 L 185 154 L 185 220"
                  stroke="#30332B"
                  strokeWidth="1.25"
                />
                <path
                  d="M 400 110 L 400 154 L 615 154 L 615 220"
                  stroke="#30332B"
                  strokeWidth="1.25"
                />

                {/* Subtle Concentric Orbital Rings around Center Hub */}
                <circle cx="400" cy="110" r="68" stroke="#30332B" strokeWidth="1" strokeDasharray="4 4" />
                <circle cx="400" cy="110" r="92" stroke="#30332B" strokeOpacity="0.45" strokeWidth="1" />

                {/* Animated Lime Signals Radiating Through Center Hub */}
                {!shouldReduceMotion && (
                  <>
                    <motion.path
                      d="M 400 110 L 400 0"
                      stroke="#C4F55C"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      initial={{ pathLength: 0.25, pathOffset: 0, opacity: 0 }}
                      animate={{ pathOffset: [0, 0.78], opacity: [0, 0.95, 0] }}
                      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    />
                    <motion.path
                      d="M 400 110 L 400 154 L 185 154 L 185 220"
                      stroke="#C4F55C"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      initial={{ pathLength: 0.16, pathOffset: 0, opacity: 0 }}
                      animate={{ pathOffset: [0, 0.85], opacity: [0, 0.95, 0] }}
                      transition={{
                        duration: 3,
                        delay: 1,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />
                    <motion.path
                      d="M 400 110 L 400 154 L 615 154 L 615 220"
                      stroke="#C4F55C"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      initial={{ pathLength: 0.16, pathOffset: 0, opacity: 0 }}
                      animate={{ pathOffset: [0, 0.85], opacity: [0, 0.95, 0] }}
                      transition={{
                        duration: 3,
                        delay: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />
                  </>
                )}
              </svg>

              {/* Center Official Oceba Labs Logo Hub */}
              <div className="pointer-events-auto absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <div className="flex flex-col items-center rounded-2xl border border-[#C4F55C]/50 bg-[#10110F] px-6 py-4 shadow-[0_0_45px_rgba(196,245,92,0.12)]">
                  <OcebaLogoMark size={48} />
                  <span className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#F5F5F0]">
                    Oceba Labs
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom Two Nodes: Web2 & Web3 */}
            <div className="grid grid-cols-2 gap-8">
              <MotionReveal delay={0.1}>
                <EcosystemCard node={web2} />
              </MotionReveal>
              <MotionReveal delay={0.14}>
                <EcosystemCard node={web3} />
              </MotionReveal>
            </div>
          </div>

          {/* Mobile & Tablet Clean Vertical Hub Flow */}
          <div className="space-y-6 lg:hidden">
            <div className="mx-auto flex max-w-xs flex-col items-center rounded-2xl border border-[#C4F55C]/45 bg-[#10110F] px-6 py-5">
              <OcebaLogoMark size={48} />
              <p className="mt-2.5 text-sm font-medium text-[#F5F5F0]">
                Oceba Labs
              </p>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#C4F55C]">
                Central Vision
              </p>
            </div>

            <div
              aria-hidden="true"
              className="mx-auto h-6 w-px bg-gradient-to-b from-[#C4F55C]/60 to-[#30332B]"
            />

            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {HOME_ECOSYSTEM_NODES.map((node) => (
                <EcosystemCard key={node.key} node={node} />
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
