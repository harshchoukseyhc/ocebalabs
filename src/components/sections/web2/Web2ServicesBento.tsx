"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Cpu,
  Code2,
  TrendingUp,
  Palette,
  Workflow,
  Database,
  Layers,
  Globe,
  Search,
  Sparkles,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MotionReveal } from "@/components/motion/MotionReveal";
import { WEB2_SERVICES, type Web2ServiceDetail } from "@/data/web2-services";

function getServiceBySlugRequired(slug: Web2ServiceDetail["slug"]) {
  return WEB2_SERVICES.find((s) => s.slug === slug) ?? WEB2_SERVICES[0];
}

export function Web2ServicesBento() {
  const shouldReduceMotion = useReducedMotion();

  const automation = getServiceBySlugRequired("ai-business-automation");
  const development = getServiceBySlugRequired("web-software-development");
  const marketing = getServiceBySlugRequired("digital-marketing-growth");
  const branding = getServiceBySlugRequired("branding-creative-solutions");

  return (
    <section
      id="services"
      aria-labelledby="web2-services-heading"
      className="border-b border-[#30332B] bg-[#10110F] py-20 sm:py-28"
    >
      <Container>
        <MotionReveal>
          <SectionHeading
            titleId="web2-services-heading"
            eyebrow="SERVICES OVERVIEW"
            title="Four core disciplines built for modern operations."
            description="Every capability is structured to solve real operational bottlenecks, sharpen customer experiences, and build durable digital systems."
          />
        </MotionReveal>

        {/* Asymmetric Bento Grid with 4 Distinct Card Layouts */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* 01 · AI & BUSINESS AUTOMATION — Wide Split Architecture Card */}
          <MotionReveal delay={0.04} className="lg:col-span-7">
            <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#30332B] bg-[#20221E] p-7 sm:p-9 transition-all duration-300 hover:border-[#C4F55C]/60 hover:shadow-[0_20px_50px_-15px_rgba(0,0,0,0.85)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#C4F55C]/80 to-transparent opacity-60 transition-opacity group-hover:opacity-100"
              />

              <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-center">
                <div className="md:col-span-7">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#30332B] bg-[#10110F] text-[#C4F55C] transition-colors group-hover:border-[#C4F55C]/50">
                      <Cpu className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#A4A99B]">
                      {automation.code} · {automation.eyebrow}
                    </span>
                  </div>

                  <h3 className="mt-6 text-2xl font-medium tracking-tight text-[#F5F5F0] sm:text-[1.65rem]">
                    {automation.title}
                  </h3>
                  <p className="mt-3 text-sm leading-[1.7] text-[#A4A99B] sm:text-[0.9375rem]">
                    {automation.shortDescription}
                  </p>
                </div>

                {/* Distinct Visual 01: Conceptual Workflow Pipeline */}
                <div
                  aria-hidden="true"
                  className="md:col-span-5 rounded-xl border border-[#30332B] bg-[#10110F]/90 p-4 space-y-3"
                >
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-[#7E8375]">
                    <span>Workflow Pipeline</span>
                    <span className="text-[#C4F55C]">Automated</span>
                  </div>

                  <div className="space-y-2.5">
                    <div className="flex items-center gap-2.5 rounded-lg border border-[#30332B] bg-[#20221E]/70 px-3 py-2">
                      <Workflow className="h-3.5 w-3.5 text-[#C4F55C]" />
                      <span className="font-mono text-[11px] text-[#F5F5F0]">
                        Intake &amp; Triggers
                      </span>
                    </div>

                    <div className="relative mx-auto h-4 w-[1.5px] bg-[#30332B] overflow-hidden">
                      {!shouldReduceMotion && (
                        <motion.span
                          animate={{ y: ["-100%", "200%"] }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "linear",
                          }}
                          className="block h-2 w-full bg-[#C4F55C]"
                        />
                      )}
                    </div>

                    <div className="flex items-center gap-2.5 rounded-lg border border-[#C4F55C]/35 bg-[#C4F55C]/10 px-3 py-2">
                      <Cpu className="h-3.5 w-3.5 text-[#C4F55C]" />
                      <span className="font-mono text-[11px] text-[#F5F5F0]">
                        AI &amp; Decision Logic
                      </span>
                    </div>

                    <div className="relative mx-auto h-4 w-[1.5px] bg-[#30332B] overflow-hidden">
                      {!shouldReduceMotion && (
                        <motion.span
                          animate={{ y: ["-100%", "200%"] }}
                          transition={{
                            duration: 2,
                            delay: 0.9,
                            repeat: Infinity,
                            ease: "linear",
                          }}
                          className="block h-2 w-full bg-[#C4F55C]"
                        />
                      )}
                    </div>

                    <div className="flex items-center gap-2.5 rounded-lg border border-[#30332B] bg-[#20221E]/70 px-3 py-2">
                      <Database className="h-3.5 w-3.5 text-[#A4A99B]" />
                      <span className="font-mono text-[11px] text-[#A4A99B]">
                        CRM &amp; Internal Sync
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-7 flex items-center justify-between border-t border-[#30332B] pt-5">
                <span className="font-mono text-xs text-[#7E8375]">
                  Agents · Workflows · Integrations
                </span>
                <Link
                  href={`/web2/${automation.slug}`}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#C4F55C] transition-colors hover:text-[#D4FF75] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4F55C] rounded"
                >
                  <span>{automation.ctaLabel}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </article>
          </MotionReveal>

          {/* 02 · WEB & SOFTWARE DEVELOPMENT — Vertical Layered Stack Card */}
          <MotionReveal delay={0.08} className="lg:col-span-5">
            <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#30332B] bg-[#20221E] p-7 sm:p-8 transition-all duration-300 hover:border-[#C4F55C]/60 hover:shadow-[0_20px_50px_-15px_rgba(0,0,0,0.85)]">
              <div>
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#30332B] bg-[#10110F] text-[#C4F55C] transition-colors group-hover:border-[#C4F55C]/50">
                    <Code2 className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs text-[#7E8375]">
                    {development.code} · {development.eyebrow}
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-medium tracking-tight text-[#F5F5F0] sm:text-2xl">
                  {development.title}
                </h3>
                <p className="mt-3 text-sm leading-[1.68] text-[#A4A99B]">
                  {development.shortDescription}
                </p>

                {/* Distinct Visual 02: Layered Architecture Stack */}
                <div
                  aria-hidden="true"
                  className="mt-6 space-y-2 rounded-xl border border-[#30332B] bg-[#10110F]/85 p-3.5"
                >
                  <div className="flex items-center justify-between rounded-md border border-[#30332B] bg-[#20221E]/75 px-3 py-2 font-mono text-[11px] text-[#F5F5F0] transition-transform duration-300 group-hover:translate-x-1">
                    <span className="flex items-center gap-2">
                      <Globe className="h-3.5 w-3.5 text-[#C4F55C]" />
                      Web Experience Layer
                    </span>
                    <span className="text-[#7E8375]">UI</span>
                  </div>
                  <div className="flex items-center justify-between rounded-md border border-[#30332B] bg-[#20221E]/55 px-3 py-2 font-mono text-[11px] text-[#A4A99B] transition-transform duration-300 group-hover:translate-x-0.5">
                    <span className="flex items-center gap-2">
                      <Layers className="h-3.5 w-3.5 text-[#C4F55C]" />
                      Modular Application APIs
                    </span>
                    <span className="text-[#7E8375]">API</span>
                  </div>
                  <div className="flex items-center justify-between rounded-md border border-[#30332B] bg-[#20221E]/40 px-3 py-2 font-mono text-[11px] text-[#A4A99B]">
                    <span className="flex items-center gap-2">
                      <Database className="h-3.5 w-3.5 text-[#A4A99B]" />
                      Structured Cloud Data
                    </span>
                    <span className="text-[#7E8375]">DB</span>
                  </div>
                </div>
              </div>

              <div className="mt-7 flex items-center justify-between border-t border-[#30332B] pt-5">
                <Link
                  href={`/web2/${development.slug}`}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#C4F55C] transition-colors hover:text-[#D4FF75] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4F55C] rounded"
                >
                  <span>{development.ctaLabel}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </article>
          </MotionReveal>

          {/* 03 · DIGITAL MARKETING & GROWTH — Trajectory Signal Card */}
          <MotionReveal delay={0.12} className="lg:col-span-5">
            <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#30332B] bg-[#20221E] p-7 sm:p-8 transition-all duration-300 hover:border-[#C4F55C]/60 hover:shadow-[0_20px_50px_-15px_rgba(0,0,0,0.85)]">
              <div>
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#30332B] bg-[#10110F] text-[#C4F55C] transition-colors group-hover:border-[#C4F55C]/50">
                    <TrendingUp className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs text-[#7E8375]">
                    {marketing.code} · {marketing.eyebrow}
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-medium tracking-tight text-[#F5F5F0] sm:text-2xl">
                  {marketing.title}
                </h3>
                <p className="mt-3 text-sm leading-[1.68] text-[#A4A99B]">
                  {marketing.shortDescription}
                </p>

                {/* Distinct Visual 03: Search & Conversion Funnel Motif */}
                <div
                  aria-hidden="true"
                  className="mt-6 rounded-xl border border-[#30332B] bg-[#10110F]/85 p-4"
                >
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-[#7E8375]">
                    <span className="flex items-center gap-1.5">
                      <Search className="h-3 w-3 text-[#C4F55C]" />
                      Search &amp; Conversion Path
                    </span>
                    <span className="text-[#C4F55C]">Structured SEO</span>
                  </div>

                  <div className="mt-4 flex items-end gap-2 h-16">
                    {[28, 42, 56, 70, 84, 100].map((height, idx) => (
                      <div
                        key={height}
                        className="flex-1 rounded-t-sm border border-[#30332B] bg-[#20221E] transition-all duration-300 group-hover:border-[#C4F55C]/40"
                        style={{
                          height: `${height}%`,
                          background:
                            idx >= 4
                              ? "linear-gradient(180deg, rgba(196,245,92,0.45) 0%, rgba(196,245,92,0.08) 100%)"
                              : undefined,
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-7 flex items-center justify-between border-t border-[#30332B] pt-5">
                <Link
                  href={`/web2/${marketing.slug}`}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#C4F55C] transition-colors hover:text-[#D4FF75] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4F55C] rounded"
                >
                  <span>{marketing.ctaLabel}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </article>
          </MotionReveal>

          {/* 04 · BRANDING & CREATIVE SOLUTIONS — Wide Design System Showcase Card */}
          <MotionReveal delay={0.16} className="lg:col-span-7">
            <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#30332B] bg-[#20221E] p-7 sm:p-9 transition-all duration-300 hover:border-[#C4F55C]/60 hover:shadow-[0_20px_50px_-15px_rgba(0,0,0,0.85)]">
              <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-center">
                {/* Distinct Visual 04: Brand Tokens & Type Specimen */}
                <div
                  aria-hidden="true"
                  className="order-2 md:order-1 md:col-span-5 rounded-xl border border-[#30332B] bg-[#10110F]/90 p-4 space-y-3.5"
                >
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-[#7E8375]">
                    <span>Identity &amp; UI Tokens</span>
                    <Sparkles className="h-3.5 w-3.5 text-[#C4F55C]" />
                  </div>

                  <div className="rounded-lg border border-[#30332B] bg-[#20221E]/70 p-3 flex items-baseline justify-between">
                    <span className="text-2xl font-medium tracking-tight text-[#F5F5F0]">
                      Aa
                    </span>
                    <span className="font-mono text-[10px] text-[#A4A99B]">
                      Type &amp; Grid Hierarchy
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <div className="rounded-md border border-[#30332B] bg-[#10110F] p-2">
                      <span className="block h-3 w-full rounded-sm bg-[#10110F] border border-[#30332B]" />
                      <span className="mt-1.5 block font-mono text-[9px] text-[#7E8375]">
                        Base
                      </span>
                    </div>
                    <div className="rounded-md border border-[#30332B] bg-[#20221E] p-2">
                      <span className="block h-3 w-full rounded-sm bg-[#20221E] border border-[#30332B]" />
                      <span className="mt-1.5 block font-mono text-[9px] text-[#A4A99B]">
                        Surface
                      </span>
                    </div>
                    <div className="rounded-md border border-[#30332B] bg-[#161814] p-2">
                      <span className="block h-3 w-full rounded-sm bg-[#C4F55C]" />
                      <span className="mt-1.5 block font-mono text-[9px] text-[#C4F55C]">
                        Accent
                      </span>
                    </div>
                  </div>
                </div>

                <div className="order-1 md:order-2 md:col-span-7">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#30332B] bg-[#10110F] text-[#C4F55C] transition-colors group-hover:border-[#C4F55C]/50">
                      <Palette className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#A4A99B]">
                      {branding.code} · {branding.eyebrow}
                    </span>
                  </div>

                  <h3 className="mt-6 text-2xl font-medium tracking-tight text-[#F5F5F0] sm:text-[1.65rem]">
                    {branding.title}
                  </h3>
                  <p className="mt-3 text-sm leading-[1.7] text-[#A4A99B] sm:text-[0.9375rem]">
                    {branding.shortDescription}
                  </p>
                </div>
              </div>

              <div className="mt-7 flex items-center justify-between border-t border-[#30332B] pt-5">
                <span className="font-mono text-xs text-[#7E8375]">
                  Brand Identity · UI/UX · Creative Assets
                </span>
                <Link
                  href={`/web2/${branding.slug}`}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#C4F55C] transition-colors hover:text-[#D4FF75] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4F55C] rounded"
                >
                  <span>{branding.ctaLabel}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </article>
          </MotionReveal>
        </div>
      </Container>
    </section>
  );
}
