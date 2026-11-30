import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ProjectPlaceholder } from "@/data/divisions";
import { cn } from "@/lib/cn";

interface ProjectCardProps {
  project: ProjectPlaceholder;
  href?: string;
  className?: string;
}

export function ProjectCard({ project, href, className }: ProjectCardProps) {
  return (
    <article
      className={cn(
        "group flex flex-col justify-between overflow-hidden rounded-xl border border-[#30332B] bg-[#20221E] transition-all duration-200 hover:border-[#C4F55C]/40 hover:bg-[#282B25]",
        className
      )}
    >
      {/* Structured Preview Surface Placeholder */}
      <div className="relative flex h-44 items-end justify-between border-b border-[#30332B] bg-gradient-to-br from-[#20221E] via-[#161814] to-[#10110F] p-5">
        <span className="rounded-md border border-[#30332B] bg-[#10110F]/80 px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F5F5F0]">
          {project.division}
        </span>
        <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#C4F55C]">
          {project.statusLabel}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <h3 className="text-lg font-medium tracking-[-0.015em] text-[#F5F5F0]">
            {project.title}
          </h3>
          <p className="mt-2.5 text-sm leading-[1.65] text-[#A4A99B]">
            {project.summary}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#30332B] pt-4">
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded border border-[#30332B] bg-[#10110F] px-2 py-0.5 font-mono text-[11px] text-[#7E8375]"
              >
                {tag}
              </span>
            ))}
          </div>

          {href && (
            <Link
              href={href}
              aria-label={`View ${project.title}`}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#A4A99B] transition-colors hover:text-[#C4F55C]"
            >
              <span>Details</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
