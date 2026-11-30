"use client";

import { useEffect, useState } from "react";
import { Cpu, ShieldCheck, Zap, Layers, RefreshCw } from "lucide-react";
import { cn } from "@/lib/cn";

interface Node {
  id: string;
  label: string;
  sub: string;
  x: number;
  y: number;
  category: "ai" | "web3" | "core";
}

const NODES: Node[] = [
  { id: "node-1", label: "Autonomous Agent Core", sub: "Private LLM Cluster", x: 20, y: 35, category: "ai" },
  { id: "node-2", label: "ERP & Vector DB Mesh", sub: "Pinecone / Postgres", x: 22, y: 75, category: "ai" },
  { id: "node-3", label: "Deterministic Escrow", sub: "Agile Milestone Hub", x: 50, y: 55, category: "core" },
  { id: "node-4", label: "EVM Smart Contracts", sub: "Arbitrum & Ethereum", x: 78, y: 35, category: "web3" },
  { id: "node-5", label: "Solana Parallel State", sub: "Anchor Protocol", x: 80, y: 75, category: "web3" },
];

export function NetworkPulseCanvas({ className }: { className?: string }) {
  const [activeNode, setActiveNode] = useState<string>("node-3");
  const [pulseKey, setPulseKey] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setPulseKey((k) => (k + 1) % 100);
    }, 2400);
    return () => clearInterval(timer);
  }, []);

  return (
    <div
      className={cn(
        "relative rounded-2xl border border-[#30332B] bg-[#161814] p-6 sm:p-8 overflow-hidden shadow-2xl",
        className
      )}
    >
      {/* Top Telemetry Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-[#30332B]">
        <div>
          <div className="flex items-center gap-2 text-[#C4F55C] font-mono text-xs uppercase tracking-widest font-semibold">
            <Zap className="h-4 w-4" />
            <span>Interactive Infrastructure Topology</span>
          </div>
          <h3 className="mt-1 text-xl font-medium text-[#F5F5F0]">
            Autonomous AI &amp; Decentralized Consensus Mesh
          </h3>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto font-mono text-xs text-[#A4A99B]">
          <span className="flex h-2 w-2 rounded-full bg-[#C4F55C] animate-ping" />
          <span>Real-time Routing Active</span>
        </div>
      </div>

      {/* Interactive 3D SVG Topology Mesh */}
      <div className="relative my-6 aspect-[16/9] min-h-[260px] sm:min-h-[320px] w-full rounded-xl bg-[#10110F] border border-[#30332B] overflow-hidden flex items-center justify-center p-4">
        {/* Background circuit grid */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(to_right,#30332B18_1px,transparent_1px),linear-gradient(to_bottom,#30332B18_1px,transparent_1px)] bg-[size:24px_24px]"
        />

        {/* Dynamic connection lines */}
        <svg
          className="absolute inset-0 h-full w-full pointer-events-none"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          {/* Signal Pulse Paths */}
          <line x1="20" y1="35" x2="50" y2="55" stroke="#30332B" strokeWidth="0.8" />
          <line x1="22" y1="75" x2="50" y2="55" stroke="#30332B" strokeWidth="0.8" />
          <line x1="50" y1="55" x2="78" y2="35" stroke="#30332B" strokeWidth="0.8" />
          <line x1="50" y1="55" x2="80" y2="75" stroke="#30332B" strokeWidth="0.8" />

          {/* Animated Lime Beams */}
          <line
            key={`beam-1-${pulseKey}`}
            x1="20"
            y1="35"
            x2="50"
            y2="55"
            stroke="#C4F55C"
            strokeWidth="1.2"
            strokeDasharray="4 8"
            className="animate-pulse"
          />
          <line
            key={`beam-2-${pulseKey}`}
            x1="50"
            y1="55"
            x2="78"
            y2="35"
            stroke="#C4F55C"
            strokeWidth="1.2"
            strokeDasharray="4 8"
            className="animate-pulse"
          />
        </svg>

        {/* Nodes */}
        {NODES.map((node) => {
          const isSelected = activeNode === node.id;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setActiveNode(node.id)}
              style={{
                left: `${node.x}%`,
                top: `${node.y}%`,
                transform: "translate(-50%, -50%)",
              }}
              className={cn(
                "group absolute flex flex-col items-center gap-1.5 transition-all duration-300 focus:outline-none",
                isSelected ? "scale-110 z-20" : "scale-95 opacity-80 hover:opacity-100 hover:scale-100 z-10"
              )}
            >
              <div
                className={cn(
                  "flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-xl border transition-all duration-200 shadow-xl",
                  isSelected
                    ? "border-[#C4F55C] bg-[#20221E] text-[#C4F55C] shadow-[0_0_20px_rgba(196,245,92,0.3)]"
                    : "border-[#30332B] bg-[#161814] text-[#A4A99B] hover:border-[#C4F55C]/50"
                )}
              >
                {node.category === "ai" ? (
                  <Cpu className="h-5 w-5" />
                ) : node.category === "web3" ? (
                  <Layers className="h-5 w-5" />
                ) : (
                  <ShieldCheck className="h-5 w-5" />
                )}
              </div>

              <div className="text-center pointer-events-none">
                <span
                  className={cn(
                    "block font-mono text-[10px] sm:text-xs font-semibold whitespace-nowrap px-2 py-0.5 rounded",
                    isSelected
                      ? "bg-[#20221E] text-[#F5F5F0] border border-[#30332B]"
                      : "text-[#A4A99B] bg-[#10110F]/80"
                  )}
                >
                  {node.label}
                </span>
                <span className="hidden sm:block text-[9px] text-[#7E8375] font-mono whitespace-nowrap">
                  {node.sub}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Node Info & Deliverable Specs */}
      <div className="rounded-xl border border-[#30332B] bg-[#10110F]/80 p-4 font-mono text-xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-center gap-2 text-[#A4A99B]">
          <RefreshCw className="h-3.5 w-3.5 text-[#C4F55C] animate-spin" />
          <span>
            Selected Node:{" "}
            <strong className="text-[#F5F5F0]">
              {NODES.find((n) => n.id === activeNode)?.label}
            </strong>
          </span>
        </div>

        <div className="text-[#7E8375] text-[11px]">
          Click any architecture node to inspect pipeline routing.
        </div>
      </div>
    </div>
  );
}
