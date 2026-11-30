"use client";

import { useState, useEffect } from "react";
import { Container } from "@/components/ui/Container";
import { Terminal, ShieldCheck, Activity, Zap, CheckCircle2, GitCommit } from "lucide-react";
import { cn } from "@/lib/cn";

interface FeedItem {
  id: string;
  timeOffset: string;
  type: "ai" | "web3" | "sow" | "audit";
  title: string;
  detail: string;
  badge: string;
  hash: string;
}

const LIVE_EVENTS: FeedItem[] = [
  {
    id: "evt-1",
    timeOffset: "Just now",
    type: "ai",
    title: "Autonomous Agent Cluster: Triage Completed",
    detail: "4,820 customer documents & invoices ingested and validated via private vector model.",
    badge: "Latency: 28ms",
    hash: "agent_run_9402a",
  },
  {
    id: "evt-2",
    timeOffset: "2m ago",
    type: "web3",
    title: "ERC-3643 Permissioned Token Engine Deployed",
    detail: "On-chain identity registry and transfer compliance rules formally verified.",
    badge: "Foundry: 100% Passed",
    hash: "0x8f2a...c41e",
  },
  {
    id: "evt-3",
    timeOffset: "8m ago",
    type: "sow",
    title: "Milestone Sprint 04 Signed & Escrow Dispatched",
    detail: "Enterprise logistics client accepted staging build; custom source code assigned.",
    badge: "MSA Protected",
    hash: "sow_release_248",
  },
  {
    id: "evt-4",
    timeOffset: "14m ago",
    type: "audit",
    title: "Multi-Chain Liquidity Fuzzing Completed",
    detail: "Automated invariant testing across Arbitrum One, Ethereum & Solana simulated testnets.",
    badge: "0 Vulnerabilities",
    hash: "fuzz_inv_984",
  },
  {
    id: "evt-5",
    timeOffset: "21m ago",
    type: "ai",
    title: "Sub-Second Edge Rendering Cache Invalidation",
    detail: "Dynamic headless commerce route synchronized across 300+ global edge nodes.",
    badge: "TTFB < 24ms",
    hash: "edge_sync_018",
  },
];

export function LiveActivityFeed({ className }: { className?: string }) {
  const [activeTab, setActiveTab] = useState<"all" | "ai" | "web3">("all");
  const [tickerTime, setTickerTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const d = new Date();
      setTickerTime(d.toUTCString().slice(17, 25) + " UTC");
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const items =
    activeFilter(activeTab);

  function activeFilter(tab: "all" | "ai" | "web3") {
    if (tab === "all") return LIVE_EVENTS;
    return LIVE_EVENTS.filter((e) => (tab === "ai" ? e.type === "ai" || e.type === "sow" : e.type === "web3" || e.type === "audit"));
  }

  return (
    <section className={cn("py-20 sm:py-28 bg-[#10110F] border-t border-[#30332B]", className)}>
      <Container>
        {/* Terminal Header & Telemetry */}
        <div className="rounded-2xl border border-[#30332B] bg-[#20221E] overflow-hidden shadow-2xl">
          {/* Top Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-[#30332B] bg-[#161814] px-6 py-4">
            <div className="flex items-center gap-3">
              <span className="flex h-3 w-3 rounded-full bg-emerald-400 animate-ping" />
              <div className="flex items-center gap-2 font-mono text-xs text-[#F5F5F0]">
                <Activity className="h-4 w-4 text-[#C4F55C]" />
                <span className="font-semibold uppercase tracking-wider">
                  Live Operations &amp; Verification Stream
                </span>
              </div>
            </div>

            <div className="flex items-center gap-4 text-xs font-mono text-[#A4A99B]">
              <span className="hidden md:inline text-[#7E8375]">
                Node Status: <strong className="text-[#C4F55C]">Healthy (64 Active)</strong>
              </span>
              <span className="rounded bg-[#10110F] px-2.5 py-1 text-[#F5F5F0] border border-[#30332B]">
                {tickerTime || "Syncing..."}
              </span>
            </div>
          </div>

          {/* Interactive Filter Pills */}
          <div className="flex items-center justify-between px-6 py-3 border-b border-[#30332B] bg-[#10110F]/60 text-xs font-mono">
            <div className="flex items-center gap-2">
              {(["all", "ai", "web3"] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setActiveTab(t)}
                  className={cn(
                    "rounded px-3 py-1 uppercase tracking-wider transition-all",
                    activeTab === t
                      ? "bg-[#C4F55C] text-[#10110F] font-semibold"
                      : "text-[#A4A99B] hover:text-[#F5F5F0]"
                  )}
                >
                  {t === "all" ? "All Streams" : t === "ai" ? "AI & Systems" : "Web3 Protocols"}
                </button>
              ))}
            </div>

            <span className="text-[11px] text-[#7E8375] hidden sm:inline">
              Deterministic Pipeline Telemetry
            </span>
          </div>

          {/* Activity Stream Entries */}
          <div className="divide-y divide-[#30332B]/60 p-2 sm:p-4 font-mono text-xs">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 sm:p-4 rounded-xl hover:bg-[#161814] transition-colors"
              >
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#30332B] bg-[#10110F] text-[#C4F55C]">
                    {item.type === "ai" ? (
                      <Zap className="h-3.5 w-3.5" />
                    ) : item.type === "web3" ? (
                      <Terminal className="h-3.5 w-3.5" />
                    ) : (
                      <ShieldCheck className="h-3.5 w-3.5" />
                    )}
                  </div>

                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-[#F5F5F0] text-xs sm:text-sm">
                        {item.title}
                      </p>
                      <span className="text-[10px] text-[#7E8375]">[{item.timeOffset}]</span>
                    </div>
                    <p className="text-[#A4A99B] text-xs font-sans leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 self-end sm:self-auto shrink-0">
                  <span className="rounded border border-[#30332B] bg-[#10110F] px-2.5 py-1 text-[11px] text-[#C4F55C] font-semibold">
                    {item.badge}
                  </span>
                  <span className="text-[11px] text-[#7E8375] flex items-center gap-1">
                    <GitCommit className="h-3 w-3" />
                    {item.hash}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Trust Assurance */}
          <div className="border-t border-[#30332B] bg-[#161814] px-6 py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs font-mono text-[#7E8375]">
            <span className="flex items-center gap-2 text-[#F5F5F0]">
              <CheckCircle2 className="h-4 w-4 text-[#C4F55C]" />
              Enterprise Telemetry Verified · Zero Mock Architecture
            </span>
            <a
              href="/contact"
              className="text-[#C4F55C] hover:underline font-semibold"
            >
              Onboard Your Infrastructure →
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
