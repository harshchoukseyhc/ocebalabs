"use client";

import { useEffect, useState } from "react";
import { ShieldCheck, Layers, Hash } from "lucide-react";
import { cn } from "@/lib/cn";

interface Web3CryptoMatrixVisualizerProps {
  className?: string;
  compact?: boolean;
}

export function Web3CryptoMatrixVisualizer({
  className,
  compact = false,
}: Web3CryptoMatrixVisualizerProps) {
  // Live mutating cryptographic block hash ticker
  const [blockHeight, setBlockHeight] = useState(8491204);
  const [currentHash, setCurrentHash] = useState("0x7f4a...e12c");
  const [gasGwei, setGasGwei] = useState(18);

  useEffect(() => {
    const hexChars = "0123456789abcdef";
    const interval = setInterval(() => {
      setBlockHeight((prev) => prev + 1);

      // Generate realistic hex hash snippet
      let start = "";
      let end = "";
      for (let i = 0; i < 4; i++) {
        start += hexChars[Math.floor(Math.random() * hexChars.length)];
        end += hexChars[Math.floor(Math.random() * hexChars.length)];
      }
      setCurrentHash(`0x${start}...${end}`);

      // Randomize subtle gas fluctuations
      setGasGwei(Math.floor(Math.random() * 8) + 15);
    }, 2200);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl border border-[#30332B] bg-gradient-to-b from-[#141612] via-[#10110F] to-[#141612] select-none",
        compact ? "p-3.5" : "p-4 sm:p-5",
        className
      )}
    >
      {/* Background Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(196,245,92,0.12)_0%,transparent_70%)] animate-pulse"
        style={{ animationDuration: "3.5s" }}
      />

      {/* Top Header Telemetry */}
      <div className="flex items-center justify-between text-[11px] font-mono border-b border-[#30332B]/70 pb-2.5 mb-3">
        <div className="flex items-center gap-2">
          <span className="flex h-2 w-2 rounded-full bg-[#C4F55C] animate-ping" />
          <span className="text-[#C4F55C] font-semibold tracking-wider uppercase">
            CONSENSUS MATRIX · VALIDATING
          </span>
        </div>
        <div className="flex items-center gap-2 text-[#A4A99B]">
          <span className="flex items-center gap-1">
            <span className="text-[#F5F5F0] font-semibold">{gasGwei}</span> Gwei
          </span>
          <span className="text-[#30332B]">|</span>
          <span className="text-[#C4F55C] font-semibold">100% Finalized</span>
        </div>
      </div>

      {/* 3D Rotating Isometric Cryptographic Cube & Orbital Rings */}
      <div className="relative flex items-center justify-center py-5 min-h-[95px] overflow-hidden">
        {/* Concentric Zero-Knowledge Proof Expanding Wave */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute h-24 w-24 rounded-full border border-[#C4F55C]/20 animate-ping"
          style={{ animationDuration: "3s" }}
        />

        {/* Outer Orbital Consensus Ring with Satellite Validator */}
        <div
          aria-hidden="true"
          className="absolute h-24 w-24 rounded-full border border-dashed border-[#C4F55C]/40 animate-spin"
          style={{ animationDuration: "12s" }}
        >
          {/* Satellite Validator Beacon */}
          <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 h-3 w-3 rounded-full bg-[#C4F55C] shadow-[0_0_10px_#C4F55C]" />
        </div>

        {/* Counter-rotating Inner Orbital Halo */}
        <div
          aria-hidden="true"
          className="absolute h-16 w-16 rounded-full border border-[#30332B] animate-spin"
          style={{ animationDuration: "8s", animationDirection: "reverse" }}
        >
          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 h-2 w-2 rounded-full bg-[#F5F5F0] shadow-[0_0_8px_#F5F5F0]" />
        </div>

        {/* 3D Isometric Cryptographic Center Block */}
        <div
          className="relative z-10 flex h-14 w-14 items-center justify-center rounded-xl border border-[#C4F55C] bg-[#161814] shadow-[0_0_25px_rgba(196,245,92,0.35)] transition-transform animate-float"
        >
          <div className="flex flex-col items-center justify-center text-center">
            <Layers className="h-5 w-5 text-[#C4F55C]" />
            <span className="font-mono text-[8px] font-bold text-[#F5F5F0] mt-0.5">
              EVM·SOL
            </span>
          </div>

          {/* 4 Corner Nodes */}
          <span className="absolute -top-1 -left-1 h-2 w-2 rounded-full bg-[#C4F55C]" />
          <span className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-[#C4F55C]" />
          <span className="absolute -bottom-1 -left-1 h-2 w-2 rounded-full bg-[#C4F55C]" />
          <span className="absolute -bottom-1 -right-1 h-2 w-2 rounded-full bg-[#C4F55C]" />
        </div>
      </div>

      {/* Bottom Live Block Stream & Hash Ticker */}
      <div className="mt-2 pt-2 border-t border-[#30332B]/60 flex items-center justify-between font-mono text-[11px]">
        <div className="flex items-center gap-1.5 text-[#A4A99B]">
          <Hash className="h-3 w-3 text-[#C4F55C]" />
          <span className="text-[#F5F5F0] font-semibold">#{blockHeight}</span>
        </div>
        <div className="flex items-center gap-1 text-[#C4F55C] bg-[#10110F] px-2 py-0.5 rounded border border-[#30332B]">
          <ShieldCheck className="h-3 w-3 text-[#C4F55C]" />
          <span>{currentHash}</span>
        </div>
      </div>
    </div>
  );
}
