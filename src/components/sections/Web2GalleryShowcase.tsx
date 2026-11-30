"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  SlidersHorizontal,
  Zap,
  Terminal,
  Copy,
  Check,
  Pause,
  Play,
  ChevronLeft,
  ChevronRight,
  RotateCw,
  LayoutGrid,
} from "lucide-react";
import { motion } from "framer-motion";
import { SkeletonCard } from "@/components/ui/SkeletonCard";
import { cn } from "@/lib/cn";

type CategoryFilter = "all" | "ai" | "software" | "web" | "marketing";

interface BentoItem {
  id: string;
  category: CategoryFilter;
  code: string;
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  metrics: { label: string; value: string };
  deliverables: string[];
  techTags: string[];
  featured?: boolean;
}

const BENTO_ITEMS: BentoItem[] = [
  {
    id: "ai-automation",
    category: "ai",
    code: "01",
    badge: "CORE ENGINE · AUTONOMOUS AI",
    title: "Enterprise AI Agents & Workflow Automation",
    subtitle: "Eliminate manual operational bottlenecks with tailored autonomous LLM pipelines.",
    description:
      "We design and deploy private LLM agents connected directly to your internal database, ERP, and customer support channels to execute document processing, triage, and multi-step approvals autonomously.",
    metrics: { label: "Operational Speed", value: "14x Faster" },
    deliverables: [
      "Custom Retrieval-Augmented Generation (RAG) Pipelines",
      "Autonomous Decision & Escalation Agent Trees",
      "Internal CRM, Slack & Email Integration Connectors",
      "Enterprise Data Privacy & Local Model Options",
    ],
    techTags: ["LangChain", "OpenAI / Claude APIs", "Pinecone", "Python", "Node.js"],
    featured: true,
  },
  {
    id: "business-automation",
    category: "ai",
    code: "02",
    badge: "OPERATIONAL INFRASTRUCTURE",
    title: "Process & Data Pipeline Automation",
    subtitle: "Turn disjointed software stacks into unified, self-healing automated workflows.",
    description:
      "Eliminate repetitive data entry and manual reconciliation between disparate SaaS tools. We engineer zero-downtime webhook pipelines, event brokers, and automated audit logging.",
    metrics: { label: "Error Reduction", value: "99.4%" },
    deliverables: [
      "End-to-End Invoice & Billing Reconciliation",
      "Webhook & API Event Mesh Engineering",
      "Automated PDF / Document Parsing & Ingestion",
      "Real-Time Health Monitoring & Pager Alerts",
    ],
    techTags: ["Next.js", "Trigger.dev", "Temporal", "PostgreSQL", "Redis"],
  },
  {
    id: "software-development",
    category: "software",
    code: "03",
    badge: "BESPOKE ENGINEERING",
    title: "Custom Cloud Software & Enterprise Platforms",
    subtitle: "Scalable backends, high-throughput APIs, and mission-critical business portals.",
    description:
      "Built with typed architecture, strict security boundaries, and modular microservices. We engineer bespoke platforms that give growing businesses defensible technological advantages.",
    metrics: { label: "System Uptime", value: "99.98% SLA" },
    deliverables: [
      "Modular REST & GraphQL API Architecture",
      "Role-Based Access Control (RBAC) & Audit Trails",
      "Multi-Tenant Database Partitioning",
      "Automated CI/CD Pipelines with 90%+ Test Coverage",
    ],
    techTags: ["TypeScript", "Node.js", "Docker", "AWS / GCP", "Supabase"],
  },
  {
    id: "web-development",
    category: "web",
    code: "04",
    badge: "HIGH CONVERSION PLATFORMS",
    title: "High-Performance Web Platforms & Portals",
    subtitle: "Ultra-fast digital products engineered to convert visitors into institutional clients.",
    description:
      "Sub-second load times, flawless responsiveness across mobile and desktop, zero layout shifts, and deep search engine indexing that establishes category authority.",
    metrics: { label: "Core Web Vitals", value: "100/100" },
    deliverables: [
      "Full Server-Side Rendering (SSR) & Static Generation",
      "Sub-Second Largest Contentful Paint (LCP < 0.6s)",
      "Accessible Semantic Markup (WCAG 2.1 AA)",
      "Integrated Inquiry & Lead Routing Systems",
    ],
    techTags: ["Next.js", "React 19", "Tailwind CSS", "Vercel Edge", "SEO Architecture"],
  },
  {
    id: "technical-marketing",
    category: "marketing",
    code: "05",
    badge: "SEARCH & POSITIONING",
    title: "Technical SEO & Digital Growth Systems",
    subtitle: "Data-driven organic search engine optimization and programmatic distribution.",
    description:
      "We architect technical content pipelines, structured schema markup, and high-converting acquisition funnels designed specifically for technology companies and B2B practices.",
    metrics: { label: "Organic Acquisition", value: "340% Lift" },
    deliverables: [
      "Comprehensive Schema.org & JSON-LD Engineering",
      "Programmatic SEO Page Generation Engines",
      "Conversion Rate Optimization (CRO) Telemetry",
      "Technical Content & Knowledge Graph Alignment",
    ],
    techTags: ["Schema.org", "Programmatic SEO", "Vercel Analytics", "Lighthouse"],
  },
  {
    id: "design-systems",
    category: "software",
    code: "06",
    badge: "UI/UX ARCHITECTURE",
    title: "Product Design & Design Systems",
    subtitle: "Dark-mode, tactile glassmorphism interfaces built for enterprise software.",
    description:
      "Every icon, component and layout is crafted to signal institutional credibility, technological sophistication and product clarity.",
    metrics: { label: "Brand Retention", value: "High Trust" },
    deliverables: [
      "Complete Component Design System (Figma)",
      "Interactive Micro-Interactions & Motion Tokens",
      "Marketing Collateral & Pitch Assets",
    ],
    techTags: ["Figma", "UI/UX Architecture", "Design Tokens"],
  },
];

export function Web2GalleryShowcase() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>("all");
  const [isLoading, setIsLoading] = useState(true);
  const [copiedCode, setCopiedCode] = useState(false);
  const [viewMode, setViewMode] = useState<"rotating" | "grid">("rotating");
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const touchStartXRef = useRef<number | null>(null);

  // Progressive load (0.6s) to display skeleton skull structure
  useEffect(() => {
    if (!isLoading) return;
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 600);
    return () => clearTimeout(timer);
  }, [isLoading]);

  const handleCategorySelect = (category: CategoryFilter) => {
    if (category === selectedCategory) return;
    setSelectedCategory(category);
    setIsLoading(true);
    setCarouselIndex(0);
  };

  const handleCopyCode = () => {
    const code = `const agentEngine = new AutonomousAgentCluster({\n  trigger: "incoming_inquiry",\n  validation: SchemaValidator({ strict: true }),\n  action: async (ctx) => ctx.syncToCRM({ latency: "<40ms" })\n});`;
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(code);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    }
  };

  const filteredItems =
    selectedCategory === "all"
      ? BENTO_ITEMS
      : BENTO_ITEMS.filter((item) => item.category === selectedCategory);

  const itemCount = filteredItems.length;

  const handleNext = useCallback(() => {
    setCarouselIndex((prev) => (prev + 1) % itemCount);
  }, [itemCount]);

  const handlePrev = useCallback(() => {
    setCarouselIndex((prev) => (prev - 1 + itemCount) % itemCount);
  }, [itemCount]);

  // Continuous Auto-Rotation Loop: Freezes on Hover
  useEffect(() => {
    if (viewMode !== "rotating" || isHovered || itemCount <= 1) return;

    const interval = setInterval(() => {
      handleNext();
    }, 3200);

    return () => clearInterval(interval);
  }, [viewMode, isHovered, itemCount, handleNext]);

  // Touch Swipe for Mobile Responsiveness
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartXRef.current - touchEndX;
    if (diff > 45) {
      handleNext();
    } else if (diff < -45) {
      handlePrev();
    }
    touchStartXRef.current = null;
  };

  return (
    <div className="space-y-10">
      {/* Category Filter Pills & Mode Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-4 border-b border-[#30332B]">
        {/* Practice Filter Pills */}
        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              { id: "all", label: "All Capabilities" },
              { id: "ai", label: "AI & Automation" },
              { id: "software", label: "Software Systems" },
              { id: "web", label: "Web Applications" },
              { id: "marketing", label: "SEO & Growth" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleCategorySelect(tab.id)}
              className={cn(
                "rounded-full px-4 py-1.5 text-xs font-medium transition-all duration-200 active:scale-95 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C4F55C]",
                selectedCategory === tab.id
                  ? "bg-[#C4F55C] text-[#10110F] font-semibold shadow-md shadow-[#C4F55C]/20"
                  : "bg-[#20221E] text-[#A4A99B] border border-[#30332B] hover:text-[#F5F5F0] hover:border-[#C4F55C]/40"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* View Mode Switcher: Rotating 3D Carousel vs Bento Grid */}
        <div className="flex items-center gap-3 self-end lg:self-auto">
          <div className="flex items-center rounded-lg border border-[#30332B] bg-[#10110F] p-1">
            <button
              type="button"
              onClick={() => setViewMode("rotating")}
              aria-label="Rotating 3D Gallery view"
              className={cn(
                "rounded px-3 py-1 text-xs font-medium transition-colors flex items-center gap-1.5",
                viewMode === "rotating"
                  ? "bg-[#20221E] text-[#C4F55C] shadow-sm"
                  : "text-[#A4A99B] hover:text-[#F5F5F0]"
              )}
            >
              <RotateCw className="h-3.5 w-3.5" />
              <span>Rotating Gallery</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              aria-label="Bento Grid view"
              className={cn(
                "rounded px-3 py-1 text-xs font-medium transition-colors flex items-center gap-1.5",
                viewMode === "grid"
                  ? "bg-[#20221E] text-[#C4F55C] shadow-sm"
                  : "text-[#A4A99B] hover:text-[#F5F5F0]"
              )}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              <span>Bento Grid</span>
            </button>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-[#A4A99B] hidden sm:flex">
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#C4F55C]" />
            <span>{filteredItems.length} Practices</span>
          </div>
        </div>
      </div>

      {/* Skull Structure / Skeleton Loader State */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <SkeletonCard variant="bento" className="lg:col-span-2" />
          <SkeletonCard variant="compact" />
          <SkeletonCard variant="compact" />
        </div>
      ) : viewMode === "rotating" ? (
        /* Rotating 3D Gallery (Hover to Stop / Inspect) */
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative space-y-6"
        >
          {/* Rotating Telemetry Header */}
          <div className="flex items-center justify-between px-1">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#30332B] bg-[#20221E] px-3.5 py-1 text-xs font-mono uppercase tracking-wider text-[#F5F5F0]">
                {isHovered ? (
                  <>
                    <Pause className="h-3 w-3 text-amber-300" />
                    <span className="text-amber-300">Paused (Inspecting)</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3 w-3 text-[#C4F55C] animate-pulse" />
                    <span className="text-[#C4F55C]">Rotating · Hover to Pause</span>
                  </>
                )}
              </span>

              <span className="font-mono text-xs text-[#7E8375]">
                [{String(carouselIndex + 1).padStart(2, "0")} / {String(itemCount).padStart(2, "0")}]
              </span>
            </div>

            {/* Manual Navigation Controls */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous capability card"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#30332B] bg-[#20221E] text-[#F5F5F0] transition-all hover:border-[#C4F55C] hover:bg-[#C4F55C] hover:text-[#10110F] active:scale-95"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next capability card"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#30332B] bg-[#20221E] text-[#F5F5F0] transition-all hover:border-[#C4F55C] hover:bg-[#C4F55C] hover:text-[#10110F] active:scale-95"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* 3D Rotating Stage */}
          <div className="relative min-h-[500px] sm:min-h-[530px] w-full perspective-1200 flex items-center justify-center overflow-visible py-4 select-none">
            {filteredItems.map((item, index) => {
              let offset = index - carouselIndex;
              if (offset > itemCount / 2) offset -= itemCount;
              if (offset < -itemCount / 2) offset += itemCount;

              const isCenter = offset === 0;
              const isLeft = offset === -1;
              const isRight = offset === 1;
              const isFar = Math.abs(offset) >= 2;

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
                  key={item.id}
                  onClick={() => {
                    if (!isCenter) setCarouselIndex(index);
                  }}
                  animate={{
                    x: xOffset,
                    scale,
                    rotateY,
                    filter: blur,
                    opacity,
                    zIndex,
                  }}
                  transition={{
                    duration: 0.5,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{
                    zIndex,
                    transformStyle: "preserve-3d",
                  }}
                  className={cn(
                    "absolute w-full max-w-xl cursor-pointer rounded-2xl border p-7 sm:p-9 transition-shadow duration-300",
                    isCenter
                      ? "border-[#C4F55C] bg-[#20221E] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.85),0_0_35px_rgba(196,245,92,0.15)] cursor-default"
                      : "border-[#30332B] bg-[#20221E]/80 hover:border-[#C4F55C]/50 hover:bg-[#20221E]"
                  )}
                >
                  {/* Active Top Highlight Line */}
                  {isCenter && (
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#C4F55C] to-transparent"
                    />
                  )}

                  {/* Autonomous Laser Scanline for Active Center Card */}
                  {isCenter && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 h-10 bg-gradient-to-b from-transparent via-[#C4F55C]/12 to-transparent animate-laser-scan"
                    />
                  )}

                  {/* Header Badge & Autonomous Pipeline Telemetry */}
                  <div className="flex items-center justify-between gap-4">
                    <span className="inline-flex items-center gap-2 rounded-md border border-[#30332B] bg-[#10110F] px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[#C4F55C]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#C4F55C] animate-ping" />
                      {item.badge}
                    </span>

                    {/* Live Dancing Throughput Bars */}
                    <div className="flex items-center gap-2">
                      <div className="flex items-end gap-0.5 h-3.5 hidden xs:flex">
                        {[0.5, 0.9, 0.4, 0.8, 1.0, 0.6].map((h, i) => (
                          <span
                            key={i}
                            className="w-1 bg-[#C4F55C] rounded-t-sm"
                            style={{
                              height: `${h * 100}%`,
                              animation: `barPulse 1.1s ease-in-out infinite alternate`,
                              animationDelay: `${i * 0.15}s`,
                            }}
                          />
                        ))}
                      </div>
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#F5F5F0] bg-[#10110F] px-2.5 py-1 rounded border border-[#30332B]">
                        <Zap className="h-3 w-3 text-[#C4F55C]" />
                        {item.metrics.value}
                      </span>
                    </div>
                  </div>

                  {/* Title & Description */}
                  <div className="mt-6">
                    <h3 className="text-2xl sm:text-3xl font-medium tracking-tight text-[#F5F5F0]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm font-medium text-[#C4F55C]">
                      {item.subtitle}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#A4A99B]">
                      {item.description}
                    </p>
                  </div>

                  {/* Deliverables Checklist */}
                  <div className="mt-6 pt-5 border-t border-[#30332B]">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#C4F55C] mb-3 flex items-center gap-1.5 font-semibold">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Scope Deliverables Included:
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      {item.deliverables.map((d) => (
                        <li key={d} className="flex items-start gap-2">
                          <CheckCircle2 className="h-3.5 w-3.5 text-[#C4F55C] shrink-0 mt-0.5" />
                          <span className="text-[#F5F5F0]/90 leading-tight">{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech Tags & CTA */}
                  <div className="mt-6 pt-5 border-t border-[#30332B] flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {item.techTags.map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-[#30332B] bg-[#10110F] px-2 py-0.5 font-mono text-[11px] text-[#7E8375]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <Link
                      href={`/contact?service=${item.id}`}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#C4F55C] px-4 py-2 text-xs font-semibold text-[#10110F] transition-all hover:bg-[#D4FF75] active:scale-95 shadow-md shadow-[#C4F55C]/15"
                    >
                      <span>Onboard Practice</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Bottom Pagination Dots */}
          <div className="flex items-center justify-center gap-2 pt-2">
            {filteredItems.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setCarouselIndex(i)}
                aria-label={`Go to card ${i + 1}`}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-300",
                  i === carouselIndex
                    ? "w-8 bg-[#C4F55C]"
                    : "w-2 bg-[#30332B] hover:bg-[#A4A99B]"
                )}
              />
            ))}
          </div>

          <p className="block sm:hidden text-center font-mono text-[11px] text-[#7E8375] pt-1">
            ← Swipe horizontally to shift practices · Tap to pause →
          </p>
        </div>
      ) : (
        /* Alternative Bento Grid View */
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredItems.map((item) => {
            const isFeatured = item.featured && selectedCategory === "all";

            return (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className={cn(
                  "group relative flex flex-col justify-between rounded-2xl border border-[#30332B] bg-[#20221E] p-7 sm:p-8 transition-all duration-300 hover:border-[#C4F55C]/50 hover:bg-[#282B25] hover:shadow-2xl hover:shadow-black/50",
                  isFeatured ? "lg:col-span-2 bg-gradient-to-br from-[#20221E] via-[#20221E] to-[#161814]" : ""
                )}
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="inline-flex items-center gap-2 rounded-md border border-[#30332B] bg-[#10110F] px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-[#C4F55C]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#C4F55C] animate-ping" />
                      {item.badge}
                    </span>

                    <div className="flex items-center gap-2">
                      <div className="flex items-end gap-0.5 h-3 hidden sm:flex">
                        {[0.4, 0.9, 0.6, 1.0].map((h, i) => (
                          <span
                            key={i}
                            className="w-1 bg-[#C4F55C] rounded-t-sm"
                            style={{
                              height: `${h * 100}%`,
                              animation: `barPulse 1.3s ease-in-out infinite alternate`,
                              animationDelay: `${i * 0.2}s`,
                            }}
                          />
                        ))}
                      </div>
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#F5F5F0] bg-[#10110F]/80 px-2.5 py-1 rounded border border-[#30332B]">
                        <Zap className="h-3 w-3 text-[#C4F55C]" />
                        {item.metrics.value}
                      </span>
                    </div>
                  </div>

                  <div className="mt-6">
                    <h3 className="text-xl sm:text-2xl font-medium tracking-tight text-[#F5F5F0] group-hover:text-white transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm font-medium text-[#C4F55C]">
                      {item.subtitle}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#A4A99B]">
                      {item.description}
                    </p>
                  </div>

                  {isFeatured && (
                    <div className="mt-6 rounded-xl border border-[#30332B] bg-[#10110F]/90 p-4 font-mono text-xs text-[#A4A99B] space-y-2">
                      <div className="flex items-center justify-between border-b border-[#30332B] pb-2 text-[11px] text-[#7E8375]">
                        <span className="flex items-center gap-1.5 text-[#C4F55C]">
                          <Terminal className="h-3.5 w-3.5" />
                          pipeline.architecture.ts
                        </span>
                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.preventDefault();
                              handleCopyCode();
                            }}
                            aria-label="Copy architecture code"
                            className="inline-flex items-center gap-1 text-[11px] text-[#A4A99B] hover:text-[#C4F55C] transition-colors"
                          >
                            {copiedCode ? (
                              <>
                                <Check className="h-3 w-3 text-[#C4F55C]" />
                                <span className="text-[#C4F55C]">Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3 w-3" />
                                <span>Copy Code</span>
                              </>
                            )}
                          </button>
                          <span>v2.4.0 active</span>
                        </div>
                      </div>
                      <p className="text-[#F5F5F0]">
                        <span className="text-[#C4F55C]">const</span> agentEngine ={" "}
                        <span className="text-sky-300">new</span>{" "}
                        <span className="text-amber-200">AutonomousAgentCluster</span>({`{`}
                      </p>
                      <p className="pl-4">
                        trigger: <span className="text-emerald-300">&quot;incoming_inquiry&quot;</span>,
                      </p>
                      <p className="pl-4">
                        validation: <span className="text-amber-200">SchemaValidator</span>({`{ strict: true }`}),
                      </p>
                      <p className="pl-4">
                        action: <span className="text-sky-300">async</span> (ctx) =&gt; ctx.syncToCRM({`{ latency: &quot;&lt;40ms&quot; }`})
                      </p>
                      <p>{`});`}</p>
                    </div>
                  )}

                  <div className="mt-6 pt-5 border-t border-[#30332B]">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#A4A99B] mb-2.5">
                      Included Scope Deliverables:
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      {item.deliverables.map((d) => (
                        <li key={d} className="flex items-start gap-2">
                          <CheckCircle2 className="h-3.5 w-3.5 text-[#C4F55C] shrink-0 mt-0.5" />
                          <span className="text-[#F5F5F0]/90">{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 pt-5 border-t border-[#30332B] flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {item.techTags.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-[#30332B] bg-[#10110F] px-2 py-0.5 font-mono text-[11px] text-[#7E8375]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={`/contact?service=${item.id}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F5F5F0] hover:text-[#C4F55C] transition-colors"
                  >
                    <span>Onboard Capability</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#C4F55C]" />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      )}
    </div>
  );
}
