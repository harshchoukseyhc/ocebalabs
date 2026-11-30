"use client";

import { useState, useRef, type MouseEvent } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Lock,
  Cpu,
  Coins,
  ArrowUpRight,
} from "lucide-react";
import type { DivisionSummary } from "@/data/divisions";
import { Web2PipelineVisualizer } from "@/components/ui/Web2PipelineVisualizer";
import { Web3CryptoMatrixVisualizer } from "@/components/ui/Web3CryptoMatrixVisualizer";
import { cn } from "@/lib/cn";

interface DivisionCardProps {
  division: DivisionSummary;
  className?: string;
}

const TRUST_METRICS: Record<
  string,
  {
    highlightBadge: string;
    metrics: { label: string; value: string }[];
    guarantees: string[];
  }
> = {
  web2: {
    highlightBadge: "AUTONOMOUS SYSTEMS & AI",
    metrics: [
      { label: "Execution Velocity", value: "14x Faster" },
      { label: "System Reliability", value: "99.98% SLA" },
    ],
    guarantees: [
      "100% Client Source Code Ownership",
      "Zero Vendor Lock-in Architecture",
      "Agile 2-Week Sprints with Live Demos",
    ],
  },
  web3: {
    highlightBadge: "DECENTRALIZED PROTOCOLS",
    metrics: [
      { label: "Audit Standard", value: "Tier-1 Ready" },
      { label: "Multi-Chain Execution", value: "EVM · SOL · MOVE" },
    ],
    guarantees: [
      "Audited Smart Contract Suites",
      "Milestone Escrow-Protected Deliverables",
      "Deterministic State Execution",
    ],
  },
};

export function DivisionCard({ division, className }: DivisionCardProps) {
  const isWeb3 = division.id === "web3";
  const trustData = TRUST_METRICS[division.id] || TRUST_METRICS.web2;

  const cardRef = useRef<HTMLDivElement>(null);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [spotlight, setSpotlight] = useState({ x: 0, y: 0, opacity: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -5;
    const rotateY = ((x - centerX) / centerX) * 5;

    setRotate({ x: rotateX, y: rotateY });
    setSpotlight({ x, y, opacity: 1 });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
    setSpotlight((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`,
        transition: "transform 0.15s ease-out, box-shadow 0.25s ease-out",
      }}
      className={cn(
        "group relative flex flex-col justify-between overflow-hidden rounded-2xl border bg-[#20221E] p-6 sm:p-8 shadow-xl transition-all duration-300",
        isWeb3
          ? "border-[#30332B] hover:border-[#C4F55C] hover:shadow-[0_25px_60px_-15px_rgba(0,0,0,0.85),0_0_35px_rgba(196,245,92,0.18)]"
          : "border-[#30332B] hover:border-[#C4F55C] hover:shadow-[0_25px_60px_-15px_rgba(0,0,0,0.85),0_0_35px_rgba(196,245,92,0.18)]",
        className
      )}
    >
      {/* Dynamic Cursor Spotlight Follower */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity: spotlight.opacity,
          background: `radial-gradient(450px circle at ${spotlight.x}px ${spotlight.y}px, rgba(196, 245, 92, 0.08), transparent 80%)`,
        }}
      />

      {/* Top glowing ambient accent line */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-x-0 top-0 h-[2px]",
          isWeb3
            ? "bg-gradient-to-r from-transparent via-[#C4F55C] to-transparent opacity-90 animate-pulse"
            : "bg-gradient-to-r from-transparent via-[#C4F55C] to-transparent opacity-90"
        )}
      />

      <div>
        {/* Top Header Badge & Practice Number */}
        <div className="flex items-center justify-between gap-4">
          <span
            className={cn(
              "inline-flex items-center gap-2 rounded-md border px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em]",
              isWeb3
                ? "border-[#30332B] bg-[#10110F] text-[#C4F55C]"
                : "border-[#30332B] bg-[#10110F] text-[#F5F5F0]"
            )}
          >
            {isWeb3 ? (
              <ShieldCheck className="h-3.5 w-3.5 text-[#C4F55C] animate-pulse" />
            ) : (
              <Sparkles className="h-3.5 w-3.5 text-[#C4F55C]" />
            )}
            <span>{division.badge}</span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#C4F55C] animate-ping" />
          </span>

          <span
            aria-hidden="true"
            className="font-mono text-xs text-[#7E8375] group-hover:text-[#F5F5F0] transition-colors"
          >
            {isWeb3 ? "PRACTICE 02 · ON-CHAIN" : "PRACTICE 01 · CLOUD / AI"}
          </span>
        </div>

        {/* Title, Tagline & Description */}
        <div className="mt-6">
          <h3 className="text-2xl font-medium tracking-tight text-[#F5F5F0] sm:text-3xl group-hover:text-white transition-colors">
            {division.title}
          </h3>
          <p className="mt-2 text-sm font-medium text-[#C4F55C] sm:text-[0.9375rem]">
            {division.tagline}
          </p>
          <p className="mt-3 text-sm leading-[1.65] text-[#A4A99B]">
            {division.description}
          </p>
        </div>

        {/* 
          AUTONOMOUS LIVING VISUAL ENGINE (NO HOVER NEEDED!)
          Web2: High-Velocity Cloud Data Pipeline & Laser Scan
          Web3: 3D Rotating Cryptographic Cube & Orbital Consensus Halo
        */}
        <div className="mt-6">
          {isWeb3 ? (
            <Web3CryptoMatrixVisualizer />
          ) : (
            <Web2PipelineVisualizer />
          )}
        </div>

        {/* High-Trust Telemetry Numbers: Instant Proof for Prospective Clients */}
        <div className="mt-6 grid grid-cols-2 gap-3 rounded-xl border border-[#30332B] bg-[#10110F]/90 p-3.5">
          {trustData.metrics.map((m) => (
            <div key={m.label} className="space-y-0.5">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#7E8375]">
                {m.label}
              </span>
              <p className="font-mono text-sm font-semibold text-[#F5F5F0] flex items-center gap-1.5">
                {isWeb3 ? (
                  <Coins className="h-3.5 w-3.5 text-[#C4F55C]" />
                ) : (
                  <Cpu className="h-3.5 w-3.5 text-[#C4F55C]" />
                )}
                {m.value}
              </p>
            </div>
          ))}
        </div>

        {/* Capabilities Checklist */}
        <ul
          aria-label={`${division.badge} capabilities`}
          className="mt-6 grid grid-cols-1 gap-2.5 border-t border-[#30332B] pt-6 sm:grid-cols-2"
        >
          {division.capabilities.map((capability) => (
            <li
              key={capability}
              className="flex items-center gap-2 text-xs sm:text-sm text-[#A4A99B] group-hover:text-[#F5F5F0] transition-colors"
            >
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#C4F55C]" />
              <span>{capability}</span>
            </li>
          ))}
        </ul>

        {/* Deal-Closing Client Guarantees Box */}
        <div className="mt-6 pt-5 border-t border-[#30332B]/60 space-y-2">
          <p className="font-mono text-[11px] uppercase tracking-wider text-[#C4F55C] flex items-center gap-1.5">
            <Lock className="h-3 w-3 text-[#C4F55C]" />
            Enterprise Onboarding Guarantee:
          </p>
          <div className="space-y-1.5 text-xs text-[#A4A99B]">
            {trustData.guarantees.map((g) => (
              <p key={g} className="flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-[#C4F55C]" />
                <span>{g}</span>
              </p>
            ))}
          </div>
        </div>
      </div>

      {/* Card Action Footer */}
      <div className="mt-8 pt-5 border-t border-[#30332B] flex flex-wrap items-center justify-between gap-4">
        <Link
          href={division.href}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#F5F5F0] transition-all group-hover:text-[#C4F55C]"
        >
          <span>{division.ctaLabel}</span>
          <ArrowRight
            aria-hidden="true"
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
          />
        </Link>

        <Link
          href={`/contact?division=${division.id}`}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#30332B] bg-[#10110F] px-3.5 py-1.5 font-mono text-xs text-[#F5F5F0] transition-all hover:border-[#C4F55C] hover:text-[#C4F55C]"
        >
          <span>Initiate SOW</span>
          <ArrowUpRight className="h-3.5 w-3.5 text-[#C4F55C]" />
        </Link>
      </div>
    </div>
  );
}
