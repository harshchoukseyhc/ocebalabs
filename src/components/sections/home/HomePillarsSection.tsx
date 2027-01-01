"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Code2, Cpu, Blocks, Globe, Layers, Database } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { MotionReveal } from "@/components/motion/MotionReveal";
import { HOME_PILLARS, type HomePillar } from "@/data/home";
import { cn } from "@/lib/cn";

function Web2ArchitectureVisual() {
  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden rounded-2xl border border-[#30332B] bg-[#10110F] p-6 sm:p-8"
    >
      <div className="flex items-center justify-between border-b border-[#30332B] pb-4">
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#7E8375]">
          DIGITAL ARCHITECTURE
        </span>
        <Globe className="h-4 w-4 text-[#C4F55C]" />
      </div>

      <div className="mt-6 space-y-3">
        <div className="flex items-center justify-between rounded-xl border border-[#30332B] bg-[#20221E] px-4 py-3.5 transition-transform duration-300 group-hover:translate-x-1">
          <div className="flex items-center gap-3">
            <Code2 className="h-4 w-4 text-[#C4F55C]" />
            <span className="text-sm font-medium text-[#F5F5F0]">
              Web Interfaces &amp; Brand Systems
            </span>
          </div>
          <span className="font-mono text-[11px] text-[#7E8375]">L1</span>
        </div>

        <div className="flex items-center justify-between rounded-xl border border-[#30332B] bg-[#161814] px-4 py-3.5 transition-transform duration-300 group-hover:translate-x-0.5">
          <div className="flex items-center gap-3">
            <Layers className="h-4 w-4 text-[#C4F55C]" />
            <span className="text-sm font-medium text-[#F5F5F0]/90">
              Custom Application Logic
            </span>
          </div>
          <span className="font-mono text-[11px] text-[#7E8375]">L2</span>
        </div>

        <div className="flex items-center justify-between rounded-xl border border-[#30332B] bg-[#10110F] px-4 py-3.5">
          <div className="flex items-center gap-3">
            <Database className="h-4 w-4 text-[#A4A99B]" />
            <span className="text-sm font-medium text-[#A4A99B]">
              Scalable Cloud Infrastructure
            </span>
          </div>
          <span className="font-mono text-[11px] text-[#7E8375]">L3</span>
        </div>
      </div>
    </div>
  );
}

function AiSignalVisual({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden rounded-2xl border border-[#30332B] bg-[#10110F] p-6 sm:p-8"
    >
      <div className="flex items-center justify-between border-b border-[#30332B] pb-4">
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#7E8375]">
          INTELLIGENT FLOW
        </span>
        <Cpu className="h-4 w-4 text-[#C4F55C]" />
      </div>

      <div className="mt-6 flex flex-col gap-2">
        <div className="flex items-center justify-between rounded-xl border border-[#30332B] bg-[#20221E] px-4 py-3">
          <span className="text-xs font-medium uppercase tracking-[0.14em] text-[#A4A99B]">
            Operational Input
          </span>
          <span className="h-2 w-2 rounded-full bg-[#A4A99B]" />
        </div>

        <div className="relative mx-auto h-6 w-[1.5px] overflow-hidden bg-[#30332B]">
          {!reducedMotion && (
            <motion.span
              animate={{ y: ["-100%", "220%"] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
              className="block h-3 w-full bg-[#C4F55C]"
            />
          )}
        </div>

        <div className="flex items-center justify-between rounded-xl border border-[#C4F55C]/45 bg-[#C4F55C]/10 px-4 py-3.5">
          <span className="text-sm font-medium text-[#F5F5F0]">
            AI Agents &amp; Decision Engine
          </span>
          <span className="h-2 w-2 rounded-full bg-[#C4F55C] motion-safe:animate-pulse" />
        </div>

        <div className="relative mx-auto h-6 w-[1.5px] overflow-hidden bg-[#30332B]">
          {!reducedMotion && (
            <motion.span
              animate={{ y: ["-100%", "220%"] }}
              transition={{
                duration: 2.2,
                delay: 1.1,
                repeat: Infinity,
                ease: "linear",
              }}
              className="block h-3 w-full bg-[#C4F55C]"
            />
          )}
        </div>

        <div className="flex items-center justify-between rounded-xl border border-[#30332B] bg-[#20221E] px-4 py-3">
          <span className="text-xs font-medium uppercase tracking-[0.14em] text-[#F5F5F0]">
            Automated Execution
          </span>
          <span className="h-2 w-2 rounded-full bg-[#C4F55C]/70" />
        </div>
      </div>
    </div>
  );
}

function Web3MeshVisual({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden rounded-2xl border border-[#30332B] bg-[#10110F] p-6 sm:p-8"
    >
      <div className="flex items-center justify-between border-b border-[#30332B] pb-4">
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#7E8375]">
          DECENTRALIZED MESH
        </span>
        <Blocks className="h-4 w-4 text-[#C4F55C]" />
      </div>

      <div className="mt-4 flex items-center justify-center">
        <svg viewBox="0 0 280 170" fill="none" className="h-auto w-full max-w-[280px]">
          <line x1="56" y1="44" x2="140" y2="86" stroke="#30332B" strokeWidth="1.2" />
          <line x1="224" y1="44" x2="140" y2="86" stroke="#30332B" strokeWidth="1.2" />
          <line x1="56" y1="128" x2="140" y2="86" stroke="#30332B" strokeWidth="1.2" />
          <line x1="224" y1="128" x2="140" y2="86" stroke="#30332B" strokeWidth="1.2" />
          <line x1="56" y1="44" x2="224" y2="44" stroke="#30332B" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="56" y1="128" x2="224" y2="128" stroke="#30332B" strokeWidth="1" strokeDasharray="3 3" />

          {!reducedMotion && (
            <>
              <motion.path
                d="M 56 44 L 140 86 L 224 128"
                stroke="#C4F55C"
                strokeWidth="1.6"
                strokeLinecap="round"
                initial={{ pathLength: 0.2, pathOffset: 0, opacity: 0 }}
                animate={{ pathOffset: [0, 0.82], opacity: [0, 0.9, 0] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.path
                d="M 224 44 L 140 86 L 56 128"
                stroke="#C4F55C"
                strokeWidth="1.6"
                strokeLinecap="round"
                initial={{ pathLength: 0.2, pathOffset: 0, opacity: 0 }}
                animate={{ pathOffset: [0, 0.82], opacity: [0, 0.9, 0] }}
                transition={{
                  duration: 3.2,
                  delay: 1.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </>
          )}

          {[
            { x: 56, y: 44, label: "CONTRACTS" },
            { x: 224, y: 44, label: "TOKENS" },
            { x: 140, y: 86, label: "PROTOCOL", core: true },
            { x: 56, y: 128, label: "DAPPS" },
            { x: 224, y: 128, label: "ECOSYSTEM" },
          ].map((node) => (
            <g key={node.label}>
              <circle
                cx={node.x}
                cy={node.y}
                r={node.core ? 9 : 6}
                fill="#10110F"
                stroke={node.core ? "#C4F55C" : "#30332B"}
                strokeWidth="1.5"
              />
              <circle
                cx={node.x}
                cy={node.y}
                r={node.core ? 4 : 2.5}
                fill={node.core ? "#C4F55C" : "#A4A99B"}
              />
              <text
                x={node.x}
                y={node.y + (node.y < 86 ? -14 : 20)}
                textAnchor="middle"
                fill="#7E8375"
                fontSize="8"
                fontFamily="ui-monospace, SFMono-Regular, monospace"
                letterSpacing="0.08em"
              >
                {node.label}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}

function PillarVisual({
  pillarKey,
  reducedMotion,
}: {
  pillarKey: HomePillar["key"];
  reducedMotion: boolean;
}) {
  if (pillarKey === "web2") return <Web2ArchitectureVisual />;
  if (pillarKey === "ai") return <AiSignalVisual reducedMotion={reducedMotion} />;
  return <Web3MeshVisual reducedMotion={reducedMotion} />;
}

export function HomePillarsSection() {
  const shouldReduceMotion = Boolean(useReducedMotion());

  return (
    <section
      id="pillars"
      aria-labelledby="home-pillars-heading"
      className="border-b border-[#30332B] bg-[#161814] py-24 sm:py-32 lg:py-36"
    >
      <Container>
        <MotionReveal>
          <SectionHeading
            titleId="home-pillars-heading"
            eyebrow="OUR TECHNOLOGY PILLARS"
            title="Three directions. One vision."
            description="Each practice operates with deep focus while connecting into one cohesive technology vision for modern organizations."
          />
        </MotionReveal>

        <div className="mt-16 space-y-8">
          {HOME_PILLARS.map((pillar, index) => {
            const isVisualLeft = index === 1;

            return (
              <MotionReveal key={pillar.key} delay={index * 0.06}>
                <article className="group relative overflow-hidden rounded-3xl border border-[#30332B] bg-[#20221E] p-7 sm:p-10 lg:p-12 transition-colors duration-300 hover:border-[#C4F55C]/55">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#C4F55C]/70 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />

                  <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
                    {/* Text Content */}
                    <div
                      className={cn(
                        "lg:col-span-7",
                        isVisualLeft && "lg:order-2"
                      )}
                    >
                      <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#C4F55C]">
                        {pillar.tag}
                      </p>

                      <h3 className="mt-4 text-2xl font-semibold tracking-[-0.025em] text-[#F5F5F0] sm:text-3xl lg:text-[2.125rem]">
                        {pillar.title}
                      </h3>

                      <p className="mt-4 max-w-xl text-base font-normal leading-[1.7] text-[#A4A99B]">
                        {pillar.description}
                      </p>

                      <ul
                        aria-label={`${pillar.title} capabilities`}
                        className="mt-7 grid grid-cols-1 gap-2.5 border-t border-[#30332B] pt-6 sm:grid-cols-2"
                      >
                        {pillar.capabilities.map((cap) => (
                          <li
                            key={cap}
                            className="flex items-center gap-2.5 text-sm text-[#F5F5F0]/90"
                          >
                            <span
                              aria-hidden="true"
                              className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C4F55C]"
                            />
                            <span>{cap}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-8">
                        <Button
                          href={pillar.exploreHref}
                          variant="outline"
                          size="md"
                          iconRight={
                            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                          }
                        >
                          {pillar.exploreLabel}
                        </Button>
                      </div>
                    </div>

                    {/* Technical Visual */}
                    <div
                      className={cn(
                        "lg:col-span-5",
                        isVisualLeft && "lg:order-1"
                      )}
                    >
                      <PillarVisual
                        pillarKey={pillar.key}
                        reducedMotion={shouldReduceMotion}
                      />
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
