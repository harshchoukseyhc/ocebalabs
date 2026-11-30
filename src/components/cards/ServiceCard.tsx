import type { ComponentType } from "react";
import {
  Cpu,
  Workflow,
  Code2,
  Globe,
  TrendingUp,
  Palette,
  Layers,
  Coins,
  Rocket,
  Compass,
  Share2,
  Users,
  Zap,
  ShieldCheck,
} from "lucide-react";
import type { ServiceItem } from "@/data/divisions";
import { cn } from "@/lib/cn";

const ICON_MAP: Record<string, ComponentType<{ className?: string }>> = {
  Cpu,
  Workflow,
  Code2,
  Globe,
  TrendingUp,
  Palette,
  Layers,
  Coins,
  Rocket,
  Compass,
  Share2,
  Users,
};

interface ServiceCardProps {
  service: ServiceItem;
  variant?: "web2" | "web3";
  className?: string;
}

export function ServiceCard({
  service,
  variant = "web2",
  className,
}: ServiceCardProps) {
  const Icon = ICON_MAP[service.iconName] || Layers;
  const isWeb3 = variant === "web3";

  return (
    <article
      className={cn(
        "group relative flex flex-col justify-between overflow-hidden rounded-xl border border-[#30332B] bg-[#20221E] p-6 transition-all duration-300 hover:border-[#C4F55C] hover:bg-[#282B25] hover:shadow-[0_15px_40px_rgba(0,0,0,0.6),0_0_20px_rgba(196,245,92,0.1)]",
        className
      )}
    >
      {/* Autonomous Scanline / Glow depending on variant */}
      {isWeb3 ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-[radial-gradient(circle,rgba(196,245,92,0.15)_0%,transparent_70%)] animate-pulse"
        />
      ) : (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 h-6 bg-gradient-to-b from-transparent via-[#C4F55C]/10 to-transparent animate-laser-scan"
        />
      )}

      <div>
        <div className="flex items-center justify-between">
          <div className="relative">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#30332B] bg-[#161814] text-[#A4A99B] transition-colors group-hover:border-[#C4F55C] group-hover:text-[#C4F55C]">
              <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
            </div>

            {/* Living Autonomous Indicator on Icon */}
            {isWeb3 ? (
              <span className="absolute -bottom-1 -right-1 flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C4F55C] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#C4F55C]" />
              </span>
            ) : (
              <span className="absolute -top-1 -right-1 flex h-2 w-2">
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#C4F55C] animate-pulse" />
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            {isWeb3 ? (
              <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#C4F55C] bg-[#10110F] px-2 py-0.5 rounded border border-[#30332B]">
                <ShieldCheck className="h-3 w-3" />
                <span>ON-CHAIN</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#F5F5F0] bg-[#10110F] px-2 py-0.5 rounded border border-[#30332B]">
                <Zap className="h-2.5 w-2.5 text-[#C4F55C]" />
                <span>PIPELINE</span>
              </span>
            )}
            <span className="font-mono text-xs text-[#7E8375]">{service.code}</span>
          </div>
        </div>

        <h3 className="mt-5 text-lg font-medium tracking-[-0.015em] text-[#F5F5F0] group-hover:text-white transition-colors">
          {service.title}
        </h3>
        <p className="mt-2.5 text-sm leading-[1.65] text-[#A4A99B]">
          {service.description}
        </p>
      </div>

      {/* Autonomous Footer Micro-Telemetry */}
      <div className="mt-6 pt-3 border-t border-[#30332B]/60 flex items-center justify-between text-[11px] font-mono text-[#7E8375]">
        <span>{isWeb3 ? "EVM · SOL · MOVE" : "99.98% SLA Guaranteed"}</span>
        <span className="text-[#C4F55C] group-hover:underline">Explore Scope →</span>
      </div>
    </article>
  );
}
