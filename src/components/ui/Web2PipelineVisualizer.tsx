"use client";

import { useEffect, useState } from "react";
import { Server, Cpu, Database, Activity, Zap } from "lucide-react";
import { cn } from "@/lib/cn";

interface Web2PipelineVisualizerProps {
  className?: string;
  compact?: boolean;
}

export function Web2PipelineVisualizer({
  className,
  compact = false,
}: Web2PipelineVisualizerProps) {
  // Live simulated telemetry stream
  const [throughput, setThroughput] = useState(1420);
  const [latency, setLatency] = useState(12);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setThroughput((prev) => {
        const delta = Math.floor(Math.random() * 81) - 40;
        return Math.max(1200, Math.min(1850, prev + delta));
      });
      setLatency((prev) => {
        const delta = Math.floor(Math.random() * 5) - 2;
        return Math.max(8, Math.min(18, prev + delta));
      });
      setActiveStep((prev) => (prev + 1) % 3);
    }, 1800);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl border border-[#30332B] bg-gradient-to-b from-[#141612] via-[#10110F] to-[#141612] p-4 select-none",
        compact ? "py-3 px-3.5" : "p-4 sm:p-5",
        className
      )}
    >
      {/* Autonomous Continuous Laser Scan Line sweeping down */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 h-10 bg-gradient-to-b from-transparent via-[#C4F55C]/12 to-transparent animate-laser-scan"
      />

      {/* Top Telemetry Bar */}
      <div className="flex items-center justify-between text-[11px] font-mono border-b border-[#30332B]/70 pb-2.5 mb-3.5">
        <div className="flex items-center gap-2">
          <span className="flex h-2 w-2 rounded-full bg-[#C4F55C] animate-ping" />
          <span className="text-[#C4F55C] font-semibold tracking-wider uppercase">
            CLOUD PIPELINE · AUTONOMOUS
          </span>
        </div>
        <div className="flex items-center gap-3 text-[#A4A99B]">
          <span className="flex items-center gap-1">
            <Zap className="h-3 w-3 text-[#C4F55C]" />
            <span className="text-[#F5F5F0] font-semibold">{throughput}</span> req/s
          </span>
          <span className="flex items-center gap-1 hidden xs:flex">
            <Activity className="h-3 w-3 text-[#C4F55C]" />
            <span className="text-[#F5F5F0] font-semibold">{latency}ms</span>
          </span>
        </div>
      </div>

      {/* Continuous Animated Data Flow Nodes */}
      <div className="relative flex items-center justify-between gap-2 py-1">
        {/* Node 1: Ingestion API */}
        <div className="relative z-10 flex flex-col items-center gap-1.5 flex-1">
          <div
            className={cn(
              "flex h-9 w-9 items-center justify-center rounded-lg border transition-all duration-300",
              activeStep === 0
                ? "border-[#C4F55C] bg-[#C4F55C]/20 text-[#C4F55C] shadow-[0_0_15px_rgba(196,245,92,0.4)] scale-105"
                : "border-[#30332B] bg-[#161814] text-[#A4A99B]"
            )}
          >
            <Server className="h-4 w-4" />
          </div>
          <span className="font-mono text-[9px] uppercase tracking-wider text-[#A4A99B] text-center">
            Ingest API
          </span>
        </div>

        {/* Conduit 1 with Traveling Laser Pulse */}
        <div className="relative flex-1 h-[2px] bg-[#30332B] overflow-hidden -mt-4">
          <div className="absolute inset-y-0 w-8 bg-gradient-to-r from-transparent via-[#C4F55C] to-transparent animate-packet-flow" />
        </div>

        {/* Node 2: Autonomous AI Agent Cluster */}
        <div className="relative z-10 flex flex-col items-center gap-1.5 flex-1">
          <div
            className={cn(
              "flex h-9 w-9 items-center justify-center rounded-lg border transition-all duration-300",
              activeStep === 1
                ? "border-[#C4F55C] bg-[#C4F55C]/20 text-[#C4F55C] shadow-[0_0_15px_rgba(196,245,92,0.4)] scale-105"
                : "border-[#30332B] bg-[#161814] text-[#A4A99B]"
            )}
          >
            <Cpu className="h-4 w-4" />
          </div>
          <span className="font-mono text-[9px] uppercase tracking-wider text-[#C4F55C] font-semibold text-center">
            AI Cluster
          </span>
        </div>

        {/* Conduit 2 with Traveling Laser Pulse */}
        <div className="relative flex-1 h-[2px] bg-[#30332B] overflow-hidden -mt-4">
          <div
            className="absolute inset-y-0 w-8 bg-gradient-to-r from-transparent via-[#C4F55C] to-transparent animate-packet-flow"
            style={{ animationDelay: "0.6s" }}
          />
        </div>

        {/* Node 3: Cloud Database / ERP Sink */}
        <div className="relative z-10 flex flex-col items-center gap-1.5 flex-1">
          <div
            className={cn(
              "flex h-9 w-9 items-center justify-center rounded-lg border transition-all duration-300",
              activeStep === 2
                ? "border-[#C4F55C] bg-[#C4F55C]/20 text-[#C4F55C] shadow-[0_0_15px_rgba(196,245,92,0.4)] scale-105"
                : "border-[#30332B] bg-[#161814] text-[#A4A99B]"
            )}
          >
            <Database className="h-4 w-4" />
          </div>
          <span className="font-mono text-[9px] uppercase tracking-wider text-[#A4A99B] text-center">
            Cloud ERP
          </span>
        </div>
      </div>

      {/* Real-time Dynamic Telemetry Waveform Bars */}
      <div className="mt-3.5 pt-2 border-t border-[#30332B]/60 flex items-center justify-between">
        <span className="font-mono text-[10px] text-[#7E8375] uppercase tracking-wider">
          Throughput Velocity:
        </span>
        <div className="flex items-end gap-1 h-4">
          {[0.4, 0.7, 1.0, 0.5, 0.85, 0.6, 0.95, 0.75, 1.0, 0.65].map((height, i) => (
            <span
              key={i}
              className="w-1 bg-[#C4F55C] rounded-t-sm"
              style={{
                height: `${height * 100}%`,
                opacity: 0.35 + (i % 3) * 0.3,
                animation: `barPulse 1.2s ease-in-out infinite alternate`,
                animationDelay: `${i * 0.12}s`,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
