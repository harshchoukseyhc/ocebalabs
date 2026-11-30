"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Layers,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Maximize2,
  Grid,
  Copy,
  Check,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { WEB3_SERVICES_SHELL } from "@/data/divisions";
import { SkeletonCard } from "@/components/ui/SkeletonCard";
import { Web3CryptoMatrixVisualizer } from "@/components/ui/Web3CryptoMatrixVisualizer";
import { cn } from "@/lib/cn";

// Rich metadata for high-end Web3 client onboarding
const WEB3_SERVICE_SPECS: Record<
  string,
  {
    protocolType: string;
    deliverables: string[];
    techStack: string[];
    timeline: string;
  }
> = {
  "blockchain-development": {
    protocolType: "Smart Contracts & Protocol Architecture",
    deliverables: [
      "Audited Smart Contracts (EVM, Solana, Move)",
      "Gas-Optimized State Execution",
      "Decentralized Indexing & Custom Subgraphs",
      "Formal Verification Test Suites",
    ],
    techStack: ["Solidity", "Rust", "Anchor", "Foundry", "The Graph"],
    timeline: "3 to 6 weeks",
  },
  tokenization: {
    protocolType: "RWA & Programmatic Token Models",
    deliverables: [
      "Tokenomics & Utility Mechanics Modeling",
      "Compliant Token Standards (ERC-20, ERC-3643)",
      "Vesting, Staking & Yield Distribution Contracts",
      "Proof of Reserve & Asset Custody Connectors",
    ],
    techStack: ["Token Engineering", "ERC-3643", "Chainlink CCIP"],
    timeline: "2 to 5 weeks",
  },
  "web3-product-development": {
    protocolType: "Full-Stack dApps & Institutional Interfaces",
    deliverables: [
      "Multi-Chain Wallet Connection (Web3Modal, Privy)",
      "Real-Time On-Chain Transaction Feedback",
      "Institutional Treasury & Admin Portals",
      "Zero-Knowledge Privacy Proof Pipelines",
    ],
    techStack: ["Next.js", "Wagmi", "Viem", "Tailwind CSS", "ZkSNARKs"],
    timeline: "4 to 8 weeks",
  },
  "token-launch-support": {
    protocolType: "TGE Operations & Liquidity Architecture",
    deliverables: [
      "Fair Launch & Presale Contract Infrastructure",
      "DEX Liquidity Pool Seeding & Lock Mechanics",
      "Automated Claims Portal with Bot Mitigation",
      "Multi-Sig Governance & Timelock Vaults",
    ],
    techStack: ["Uniswap V3/V4", "Raydium", "Gnosis Safe", "OpenZeppelin"],
    timeline: "2 to 4 weeks",
  },
  "x-growth-community": {
    protocolType: "Narrative Engineering & Organic Distribution",
    deliverables: [
      "Technical Thread Architecture & Protocol Deep Dives",
      "KOL & Founder Narrative Positioning",
      "Builder Ecosystem Hackathon Promotion",
      "Algorithmic X/Twitter Distribution Campaigns",
    ],
    techStack: ["Narrative Strategy", "Analytics", "Ecosystem Outreach"],
    timeline: "Retained / Monthly",
  },
  "community-building": {
    protocolType: "Governance & Contributor Ecosystem",
    deliverables: [
      "Gated Discord & Telegram Bot Architectures",
      "Contributor Reward & Quests Infrastructure",
      "Ambassador Program Playbooks",
      "DAO Governance Voting Frameworks",
    ],
    techStack: ["Guild.xyz", "Snapshot", "Discord API", "Collab.Land"],
    timeline: "Retained / Monthly",
  },
  "product-launch-marketing": {
    protocolType: "Go-to-Market Sequencing & Ecosystem Growth",
    deliverables: [
      "Tier-1 Press & Crypto Media Sequencing",
      "Exchange Listing Coordination Support",
      "Cross-Community AMAs & Builder Salons",
      "On-Chain Retention Analytics & Funnels",
    ],
    techStack: ["Dune Analytics", "Ecosystem PR", "Growth Loops"],
    timeline: "3 to 6 weeks",
  },
};

interface Web3StackDeckProps {
  className?: string;
  simulateLoading?: boolean;
}

export function Web3StackDeck({
  className,
  simulateLoading = true,
}: Web3StackDeckProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(simulateLoading);
  const [viewMode, setViewMode] = useState<"deck" | "grid">("deck");
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const items = WEB3_SERVICES_SHELL;
  const count = items.length;

  // Simulated progressive load (0.65s) to display skeleton skull structure
  useEffect(() => {
    if (!simulateLoading) return;
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 650);
    return () => clearTimeout(timer);
  }, [simulateLoading]);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev === 0 ? count - 1 : prev - 1));
  }, [count]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev === count - 1 ? 0 : prev + 1));
  }, [count]);

  // Touch Swipe for Mobile Responsiveness
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX - touchEndX;
    if (diff > 45) {
      handleNext();
    } else if (diff < -45) {
      handlePrev();
    }
    setTouchStartX(null);
  };

  const handleCopySpec = (title: string, deliverables: string[]) => {
    const text = `Oceba Labs Web3 — ${title}\nVerified Deliverables:\n- ${deliverables.join("\n- ")}`;
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopiedId(title);
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        handlePrev();
      } else if (e.key === "ArrowRight") {
        handleNext();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handlePrev, handleNext]);

  if (isLoading) {
    return (
      <div className={cn("space-y-8", className)}>
        {/* Controls skeleton */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-6 w-36 rounded-full bg-[#20221E] animate-shimmer" />
            <div className="h-4 w-16 rounded bg-[#20221E] animate-shimmer" />
          </div>
          <div className="flex items-center gap-2">
            <div className="h-10 w-10 rounded-full bg-[#20221E] animate-shimmer" />
            <div className="h-10 w-10 rounded-full bg-[#20221E] animate-shimmer" />
          </div>
        </div>

        {/* 3D Stack Skull Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <SkeletonCard variant="standard" className="hidden md:block opacity-40 scale-90" />
          <SkeletonCard variant="standard" className="scale-100 shadow-2xl border-[#C4F55C]/30" />
          <SkeletonCard variant="standard" className="hidden md:block opacity-40 scale-90" />
        </div>
      </div>
    );
  }

  const currentService = items[activeIndex];
  const currentSpec = WEB3_SERVICE_SPECS[currentService.id] || {
    protocolType: "Decentralized Service",
    deliverables: ["Custom Scope Specification", "Milestone Based Delivery"],
    techStack: ["Web3 Architecture", "TypeScript"],
    timeline: "2 to 4 weeks",
  };

  return (
    <div className={cn("relative space-y-8", className)}>
      {/* Deck Controls & View Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-2 border-b border-[#30332B]/60">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#30332B] bg-[#20221E] px-3.5 py-1 text-xs font-mono uppercase tracking-wider text-[#F5F5F0]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C4F55C] animate-pulse" />
            Interactive 3D Deck
          </span>
          <span className="font-mono text-xs text-[#A4A99B]">
            [{String(activeIndex + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}]
          </span>
        </div>

        <div className="flex items-center gap-3 self-end sm:self-auto">
          {/* View mode toggle */}
          <div className="flex items-center rounded-lg border border-[#30332B] bg-[#10110F] p-1">
            <button
              type="button"
              onClick={() => setViewMode("deck")}
              aria-label="3D Card Deck view"
              className={cn(
                "rounded px-2.5 py-1 text-xs font-medium transition-colors flex items-center gap-1.5",
                viewMode === "deck"
                  ? "bg-[#20221E] text-[#C4F55C] shadow-sm"
                  : "text-[#A4A99B] hover:text-[#F5F5F0]"
              )}
            >
              <Maximize2 className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">3D Deck</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              aria-label="Grid view"
              className={cn(
                "rounded px-2.5 py-1 text-xs font-medium transition-colors flex items-center gap-1.5",
                viewMode === "grid"
                  ? "bg-[#20221E] text-[#C4F55C] shadow-sm"
                  : "text-[#A4A99B] hover:text-[#F5F5F0]"
              )}
            >
              <Grid className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">All Grid</span>
            </button>
          </div>

          {/* Prev / Next Arrows */}
          {viewMode === "deck" && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Shift to previous card"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#30332B] bg-[#20221E] text-[#F5F5F0] transition-all hover:border-[#C4F55C] hover:bg-[#C4F55C] hover:text-[#10110F] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4F55C]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Shift to next card"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#30332B] bg-[#20221E] text-[#F5F5F0] transition-all hover:border-[#C4F55C] hover:bg-[#C4F55C] hover:text-[#10110F] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4F55C]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* 3D Stack Deck View */}
      {viewMode === "deck" ? (
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative min-h-[520px] sm:min-h-[540px] w-full perspective-1200 flex items-center justify-center overflow-visible py-6 select-none"
        >
          {items.map((service, index) => {
            let offset = index - activeIndex;

            // Bounded visual loop or wrap
            if (offset > count / 2) offset -= count;
            if (offset < -count / 2) offset += count;

            const isCenter = offset === 0;
            const isLeft = offset === -1;
            const isRight = offset === 1;
            const isFar = Math.abs(offset) >= 2;

            const spec = WEB3_SERVICE_SPECS[service.id] || currentSpec;

            // Compute dynamic 3D stack transforms
            let xOffset = "0%";
            let zIndex = 30;
            let scale = 1;
            let rotateY = 0;
            let blur = "blur(0px)";
            let opacity = 1;

            if (isLeft) {
              xOffset = "-52%";
              zIndex = 20;
              scale = 0.88;
              rotateY = 14;
              blur = "blur(2.5px)";
              opacity = 0.65;
            } else if (isRight) {
              xOffset = "52%";
              zIndex = 20;
              scale = 0.88;
              rotateY = -14;
              blur = "blur(2.5px)";
              opacity = 0.65;
            } else if (isFar) {
              xOffset = offset > 0 ? "90%" : "-90%";
              zIndex = 10;
              scale = 0.74;
              rotateY = offset > 0 ? -24 : 24;
              blur = "blur(6px)";
              opacity = 0.2;
            }

            return (
              <motion.div
                key={service.id}
                onClick={() => {
                  if (!isCenter) setActiveIndex(index);
                }}
                initial={false}
                animate={
                  shouldReduceMotion
                    ? { opacity: isCenter ? 1 : 0 }
                    : {
                        x: xOffset,
                        scale,
                        rotateY,
                        filter: blur,
                        opacity,
                        zIndex,
                      }
                }
                transition={{
                  duration: 0.45,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{
                  zIndex,
                  transformStyle: "preserve-3d",
                }}
                className={cn(
                  "absolute w-full max-w-xl cursor-pointer rounded-2xl border p-6 sm:p-8 transition-shadow duration-300",
                  isCenter
                    ? "border-[#C4F55C] bg-[#20221E] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8),0_0_35px_rgba(196,245,92,0.15)] cursor-default"
                    : "border-[#30332B] bg-[#20221E]/80 hover:border-[#C4F55C]/50 hover:bg-[#20221E]"
                )}
              >
                {/* Active Glowing Header Line */}
                {isCenter && (
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#C4F55C] to-transparent"
                  />
                )}

                {/* Card Top Meta */}
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#30332B] bg-[#10110F] text-[#C4F55C]">
                      <Layers className="h-4 w-4" />
                    </span>
                    <span className="font-mono text-xs uppercase tracking-wider text-[#A4A99B]">
                      {spec.protocolType}
                    </span>
                  </div>

                  <span
                    className={cn(
                      "font-mono text-xs font-semibold px-2 py-0.5 rounded",
                      isCenter
                        ? "bg-[#C4F55C]/10 text-[#C4F55C] border border-[#C4F55C]/30"
                        : "text-[#7E8375]"
                    )}
                  >
                    0{index + 1}
                  </span>
                </div>

                {/* Main Heading & Tagline */}
                <div className="mt-5">
                  <h3 className="text-2xl sm:text-3xl font-medium tracking-tight text-[#F5F5F0]">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#A4A99B]">
                    {service.description}
                  </p>
                </div>

                {/* Living Cryptographic Visualizer for Active Web3 Card */}
                {isCenter && (
                  <div className="mt-4">
                    <Web3CryptoMatrixVisualizer compact />
                  </div>
                )}

                {/* Scope & Deliverables Checklist */}
                <div className="mt-6 pt-5 border-t border-[#30332B]">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#C4F55C] mb-3 flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Verified Deliverables
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#F5F5F0]">
                    {spec.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#C4F55C] shrink-0 mt-0.5" />
                        <span className="text-[#A4A99B] leading-tight">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack Pills & CTA */}
                <div className="mt-6 pt-5 border-t border-[#30332B] flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {spec.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-[#30332B] bg-[#10110F] px-2 py-0.5 font-mono text-[11px] text-[#A4A99B]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    {isCenter && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCopySpec(service.title, spec.deliverables);
                        }}
                        aria-label="Copy deliverables checklist"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#30332B] bg-[#161814] px-3 py-2 text-xs font-mono text-[#A4A99B] transition-colors hover:border-[#C4F55C]/40 hover:text-[#F5F5F0]"
                      >
                        {copiedId === service.title ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#C4F55C]" />
                            <span className="text-[#C4F55C]">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span className="hidden sm:inline">Copy Spec</span>
                          </>
                        )}
                      </button>
                    )}

                    <Link
                      href={`/contact?service=${service.id}`}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#C4F55C] px-4 py-2 text-xs font-semibold text-[#10110F] transition-all hover:bg-[#D4FF75] active:scale-95 shadow-md shadow-[#C4F55C]/15"
                    >
                      <span>Onboard Scope</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      ) : (
        /* Alternative All Grid View */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((service, idx) => {
            const spec = WEB3_SERVICE_SPECS[service.id] || currentSpec;
            return (
              <div
                key={service.id}
                className="rounded-2xl border border-[#30332B] bg-[#20221E] p-7 transition-all duration-200 hover:border-[#C4F55C]/50 hover:bg-[#282B25] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs uppercase tracking-wider text-[#C4F55C]">
                      0{idx + 1} · {spec.protocolType}
                    </span>
                    <Sparkles className="h-4 w-4 text-[#C4F55C]" />
                  </div>
                  <h3 className="mt-4 text-xl font-medium text-[#F5F5F0]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A4A99B]">
                    {service.description}
                  </p>
                  <ul className="mt-5 space-y-1.5 text-xs text-[#A4A99B]">
                    {spec.deliverables.slice(0, 3).map((d) => (
                      <li key={d} className="flex items-center gap-1.5">
                        <span className="h-1 w-1 rounded-full bg-[#C4F55C]" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-[#30332B] flex items-center justify-between">
                  <span className="font-mono text-[11px] text-[#7E8375]">
                    Est: {spec.timeline}
                  </span>
                  <Link
                    href={`/contact?service=${service.id}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#C4F55C] hover:text-[#D4FF75]"
                  >
                    <span>Inquire</span>
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Bottom Pagination Dots & Mobile Swipe Cue */}
      {viewMode === "deck" && (
        <div className="space-y-3 pt-2">
          <p className="block sm:hidden text-center font-mono text-[11px] text-[#7E8375]">
            ← Swipe horizontally to shift protocols →
          </p>
          <div className="flex items-center justify-center gap-2">
          {items.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActiveIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={cn(
                "h-1.5 rounded-full transition-all duration-300",
                i === activeIndex
                  ? "w-8 bg-[#C4F55C]"
                  : "w-2 bg-[#30332B] hover:bg-[#A4A99B]"
              )}
            />
          ))}
          </div>
        </div>
      )}
    </div>
  );
}
