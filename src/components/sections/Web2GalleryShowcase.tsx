"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  SlidersHorizontal,
  Zap,
  Terminal,
  Copy,
  Check,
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
    badge: "OPERATIONS",
    title: "Business Process Automation",
    subtitle: "Zero-latency synchronization across billing, CRM and inventory systems.",
    description:
      "End-to-end integration workflows that turn fragmented manual tasks into self-healing, automated background operations.",
    metrics: { label: "System Uptime", value: "99.98%" },
    deliverables: [
      "Multi-System Webhook & Event Handlers",
      "Automated Invoicing & Stripe Reconciliations",
      "Real-time Executive Slack & Email Digests",
    ],
    techTags: ["Zapier / Make", "Custom Webhooks", "PostgreSQL"],
  },
  {
    id: "software-development",
    category: "software",
    code: "03",
    badge: "FULL-STACK ARCHITECTURE",
    title: "Mission-Critical Software Development",
    subtitle: "High-throughput cloud applications built with resilient architectural standards.",
    description:
      "Engineered from day one for speed, horizontal scaling and zero-downtime deployments. We build the backbone of your digital business.",
    metrics: { label: "API Latency", value: "<45ms" },
    deliverables: [
      "Microservice & Serverless Cloud Topologies",
      "Strict TypeScript & Schema-Driven APIs",
      "Automated CI/CD Pipelines with 90%+ Test Coverage",
    ],
    techTags: ["TypeScript", "Next.js", "Docker", "AWS / Vercel"],
  },
  {
    id: "websites",
    category: "web",
    code: "04",
    badge: "PERFORMANCE PLATFORMS",
    title: "High-Conversion Web Platforms",
    subtitle: "Sub-second load speeds, modern aesthetics and conversion-focused architectures.",
    description:
      "We build responsive, SEO-optimized web platforms that combine premium editorial aesthetics with uncompromising performance scores.",
    metrics: { label: "Lighthouse Score", value: "100/100" },
    deliverables: [
      "Core Web Vitals Perfection & Zero Layout Shift",
      "Headless CMS Integration (Sanity, Contentful)",
      "Interactive Product Calculators & Funnels",
    ],
    techTags: ["React 19", "Tailwind CSS", "Framer Motion"],
  },
  {
    id: "digital-marketing-seo",
    category: "marketing",
    code: "05",
    badge: "ORGANIC SCALE",
    title: "Technical SEO & Inbound Funnels",
    subtitle: "Programmatic search architecture that captures qualified commercial demand.",
    description:
      "From technical search auditing and schema markup to programmatic directory generation, we build durable organic acquisition engines.",
    metrics: { label: "Organic Search", value: "+320% Avg" },
    deliverables: [
      "Dynamic Programmatic SEO Landing Page Systems",
      "Rich Snippets & Structured JSON-LD Knowledge Graphs",
      "Server-Side Rendering Speed Optimizations",
    ],
    techTags: ["JSON-LD", "Google Search Console", "Screaming Frog"],
  },
  {
    id: "creative-services",
    category: "marketing",
    code: "06",
    badge: "BRAND SYSTEM",
    title: "Design Systems & Product Identity",
    subtitle: "Distinctive, high-trust digital branding tailored for modern technology leaders.",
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

  return (
    <div className="space-y-10">
      {/* Category Filter Pills & Gallery Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-[#30332B]">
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

        <div className="flex items-center gap-2 text-xs font-mono text-[#A4A99B] self-end sm:self-auto">
          <SlidersHorizontal className="h-3.5 w-3.5 text-[#C4F55C]" />
          <span>Showing {filteredItems.length} Verified Practices</span>
        </div>
      </div>

      {/* Skull Structure / Skeleton Loader State */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <SkeletonCard variant="bento" className="lg:col-span-2" />
          <SkeletonCard variant="compact" />
          <SkeletonCard variant="compact" />
          <SkeletonCard variant="compact" />
          <SkeletonCard variant="compact" />
        </div>
      ) : (
        /* Dynamic Bento Gallery Structure */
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
                {/* Top Badge & Metric Callout */}
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="inline-flex items-center gap-2 rounded-md border border-[#30332B] bg-[#10110F] px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-[#C4F55C]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#C4F55C]" />
                      {item.badge}
                    </span>

                    <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#F5F5F0] bg-[#10110F]/80 px-2.5 py-1 rounded border border-[#30332B]">
                      <Zap className="h-3 w-3 text-[#C4F55C]" />
                      {item.metrics.value}
                    </span>
                  </div>

                  {/* Title & Subtitle */}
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

                  {/* Interactive Architecture Preview on Featured Bento */}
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

                  {/* Deliverables Checklist */}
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

                {/* Footer Meta & Onboard CTA */}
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
