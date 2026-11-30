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
  className?: string;
}

export function ServiceCard({ service, className }: ServiceCardProps) {
  const Icon = ICON_MAP[service.iconName] || Layers;

  return (
    <article
      className={cn(
        "group flex flex-col justify-between rounded-xl border border-[#30332B] bg-[#20221E] p-6 transition-all duration-200 hover:border-[#C4F55C]/40 hover:bg-[#282B25]",
        className
      )}
    >
      <div>
        <div className="flex items-center justify-between">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#30332B] bg-[#161814] text-[#A4A99B] transition-colors group-hover:border-[#C4F55C]/40 group-hover:text-[#C4F55C]">
            <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
          </div>
          <span className="font-mono text-xs text-[#7E8375]">{service.code}</span>
        </div>

        <h3 className="mt-5 text-lg font-medium tracking-[-0.015em] text-[#F5F5F0]">
          {service.title}
        </h3>
        <p className="mt-2.5 text-sm leading-[1.65] text-[#A4A99B]">
          {service.description}
        </p>
      </div>
    </article>
  );
}
