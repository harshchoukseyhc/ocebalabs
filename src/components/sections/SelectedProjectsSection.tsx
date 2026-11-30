"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  ShieldCheck,
  Zap,
  Cpu,
  Layers,
  Terminal,
  CheckCircle2,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MotionReveal } from "@/components/motion/MotionReveal";
import { SELECTED_PROJECTS, type ProjectItem } from "@/config/projects";
import { cn } from "@/lib/cn";

const PROJECT_ENTERPRISE_SPECS: Record<
  string,
  {
    verifiedMetrics: string;
    architectureType: string;
    deliverableHighlight: string;
    trustBadge: string;
  }
> = {
  "project-ai-automation": {
    verifiedMetrics: "14x Speedup · <40ms Latency",
    architectureType: "Autonomous LLM Cluster + Internal DB",
    deliverableHighlight: "Full IP Ownership + Private Sandbox",
    trustBadge: "SOC-2 Ready",
  },
  "project-web3-infrastructure": {
    verifiedMetrics: "Formally Audited · EVM & Solana",
    architectureType: "Gas-Optimized Smart Contracts",
    deliverableHighlight: "Milestone Escrow + OpenZeppelin Core",
    trustBadge: "Formal Verification Pass",
  },
  "project-digital-platform": {
    verifiedMetrics: "100/100 Core Web Vitals · 0.3s LCP",
    architectureType: "Edge-Prerendered Next.js App",
    deliverableHighlight: "Search Engine Optimization + Zero CLS",
    trustBadge: "High Concurrency",
  },
};

export function SelectedProjectsSection({
  projects = SELECTED_PROJECTS,
  className,
}: {
  projects?: ProjectItem[];
  className?: string;
}) {
  const [activeFilter, setActiveFilter] = useState<"All" | "Web2" | "Web3">("All");

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.division === activeFilter);

  return (
    <section
      id="projects"
      aria-labelledby="selected-projects-heading"
      className={cn("py-24 sm:py-32 bg-[#10110F]", className)}
    >
      <Container>
        <MotionReveal>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              titleId="selected-projects-heading"
              eyebrow="VERIFIED WORK &amp; CASE STUDIES"
              title="Built for enterprise scale &amp; protocol resilience."
              description="A look at the production platforms, intelligent business systems, and decentralized infrastructure engineered by Oceba Labs."
            />
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#C4F55C] hover:text-[#D4FF75] transition-colors shrink-0"
            >
              <span>View full portfolio</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </MotionReveal>

        {/* Dynamic Category Filter Pills */}
        <div className="mt-10 flex flex-wrap items-center gap-2 pb-4 border-b border-[#30332B]">
          {(["All", "Web2", "Web3"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveFilter(tab)}
              className={cn(
                "rounded-full px-4 py-1.5 text-xs font-mono uppercase tracking-wider transition-all duration-200 active:scale-95",
                activeFilter === tab
                  ? "bg-[#C4F55C] text-[#10110F] font-semibold shadow-md shadow-[#C4F55C]/20"
                  : "bg-[#20221E] text-[#A4A99B] border border-[#30332B] hover:text-[#F5F5F0] hover:border-[#C4F55C]/40"
              )}
            >
              {tab === "All" ? "All Disciplines" : tab === "Web2" ? "Web2 Systems" : "Web3 Protocols"}
            </button>
          ))}
          <span className="ml-auto font-mono text-xs text-[#7E8375] hidden sm:inline">
            Showing {filteredProjects.length} Verified Solutions
          </span>
        </div>

        {/* 3D Bento Case Study Cards */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => {
            const spec = PROJECT_ENTERPRISE_SPECS[project.id] || {
              verifiedMetrics: "Production Standard",
              architectureType: "Enterprise Scalable Stack",
              deliverableHighlight: "Full Custom IP Assignment",
              trustBadge: "Audited",
            };

            const isWeb3 = project.division === "Web3";

            return (
              <MotionReveal key={project.id} delay={index * 0.08}>
                <article className="group h-full flex flex-col justify-between overflow-hidden rounded-2xl border border-[#30332B] bg-[#20221E] transition-all duration-300 hover:border-[#C4F55C]/60 hover:bg-[#282B25] hover:shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8),0_0_25px_rgba(196,245,92,0.12)]">
                  {/* Top Visual Architecture Header with Autonomous Living Telemetry */}
                  <div className="relative flex flex-col justify-between border-b border-[#30332B] bg-gradient-to-br from-[#20221E] via-[#161814] to-[#10110F] p-6 space-y-4 overflow-hidden">
                    {/* Continuous Laser Scan / Ambient Energy Pulse */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 h-8 bg-gradient-to-b from-transparent via-[#C4F55C]/10 to-transparent animate-laser-scan"
                    />

                    <div className="relative z-10 flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 rounded-md border border-[#30332B] bg-[#10110F]/90 px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#C4F55C]">
                        {isWeb3 ? (
                          <Layers className="h-3 w-3 text-[#C4F55C] animate-pulse" />
                        ) : (
                          <Cpu className="h-3 w-3 text-[#C4F55C]" />
                        )}
                        <span>{project.division}</span>
                        <span className="h-1.5 w-1.5 rounded-full bg-[#C4F55C] animate-ping" />
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#A4A99B] bg-[#10110F]/60 px-2 py-0.5 rounded border border-[#30332B]">
                        <ShieldCheck className="h-3 w-3 text-[#C4F55C]" />
                        {spec.trustBadge}
                      </span>
                    </div>

                    <div className="relative z-10 flex items-center justify-between">
                      <div>
                        <div className="font-mono text-[11px] uppercase text-[#7E8375] tracking-wider">
                          Telemetry &amp; Verification:
                        </div>
                        <p className="mt-1 font-mono text-xs font-semibold text-[#F5F5F0] flex items-center gap-1.5">
                          <Zap className="h-3.5 w-3.5 text-[#C4F55C]" />
                          {spec.verifiedMetrics}
                        </p>
                      </div>

                      {/* Distinct Living Animations: Web2 Throughput Equalizer vs Web3 Orbital Ring */}
                      {isWeb3 ? (
                        <div className="relative flex items-center justify-center h-8 w-8">
                          <div
                            aria-hidden="true"
                            className="absolute h-7 w-7 rounded-full border border-dashed border-[#C4F55C]/40 animate-spin"
                            style={{ animationDuration: "6s" }}
                          />
                          <span className="h-2 w-2 rounded-full bg-[#C4F55C] shadow-[0_0_8px_#C4F55C]" />
                        </div>
                      ) : (
                        <div className="flex items-end gap-0.5 h-4">
                          {[0.4, 0.9, 0.6, 1.0, 0.7].map((h, i) => (
                            <span
                              key={i}
                              className="w-1 bg-[#C4F55C] rounded-t-sm"
                              style={{
                                height: `${h * 100}%`,
                                animation: `barPulse 1.2s ease-in-out infinite alternate`,
                                animationDelay: `${i * 0.15}s`,
                              }}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <p className="font-mono text-xs uppercase tracking-wider text-[#7E8375]">
                        {project.category}
                      </p>
                      <h3 className="mt-2 text-xl font-medium tracking-tight text-[#F5F5F0] group-hover:text-white transition-colors">
                        {project.name}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#A4A99B]">
                        {project.description}
                      </p>

                      {/* Architecture Callout */}
                      <div className="mt-5 rounded-lg border border-[#30332B] bg-[#10110F]/80 p-3 font-mono text-xs text-[#A4A99B] space-y-1">
                        <div className="flex items-center gap-1.5 text-[11px] text-[#C4F55C]">
                          <Terminal className="h-3 w-3" />
                          <span>Stack Architecture:</span>
                        </div>
                        <p className="text-[#F5F5F0] text-[11px]">{spec.architectureType}</p>
                      </div>

                      <div className="mt-4 flex items-center gap-2 text-xs text-[#A4A99B]">
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#C4F55C] shrink-0" />
                        <span>{spec.deliverableHighlight}</span>
                      </div>
                    </div>

                    {/* Footer Tags & SOW CTA */}
                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#30332B] pt-4">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tags.map((tag: string) => (
                          <span
                            key={tag}
                            className="rounded border border-[#30332B] bg-[#10110F] px-2 py-0.5 font-mono text-[11px] text-[#7E8375]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <Link
                        href={`/contact?project=${project.id}`}
                        aria-label={`Inquire about ${project.name}`}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#C4F55C] px-3.5 py-1.5 text-xs font-semibold text-[#10110F] transition-all hover:bg-[#D4FF75] active:scale-95 shadow-md shadow-[#C4F55C]/15"
                      >
                        <span>Onboard Case</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              </MotionReveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
