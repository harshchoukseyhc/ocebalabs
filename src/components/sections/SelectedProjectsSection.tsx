import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MotionReveal } from "@/components/motion/MotionReveal";
import { SELECTED_PROJECTS, type ProjectItem } from "@/config/projects";
import { cn } from "@/lib/cn";

export function SelectedProjectsSection({
  projects = SELECTED_PROJECTS,
  className,
}: {
  projects?: ProjectItem[];
  className?: string;
}) {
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
              eyebrow="PORTFOLIO & CAPABILITIES"
              title="Selected Work"
              description="A look at the products, platforms and digital experiences we are building."
            />
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#C4F55C] hover:text-[#D4FF75] transition-colors"
            >
              <span>View all projects</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </MotionReveal>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <MotionReveal key={project.id} delay={index * 0.08}>
              <article className="group h-full flex flex-col justify-between overflow-hidden rounded-xl border border-[#30332B] bg-[#20221E] transition-all duration-200 hover:border-[#C4F55C]/40 hover:bg-[#282B25]">
                {/* Visual Header / Division Banner */}
                <div className="relative flex h-40 items-end justify-between border-b border-[#30332B] bg-gradient-to-br from-[#20221E] via-[#161814] to-[#10110F] p-6">
                  <span className="rounded-md border border-[#30332B] bg-[#10110F]/80 px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F5F5F0]">
                    {project.division}
                  </span>
                  {project.statusLabel && (
                    <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#C4F55C]">
                      {project.statusLabel}
                    </span>
                  )}
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-[#7E8375]">
                      {project.category}
                    </p>
                    <h3 className="mt-2 text-xl font-medium tracking-tight text-[#F5F5F0] group-hover:text-white">
                      {project.name}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#A4A99B]">
                      {project.description}
                    </p>
                  </div>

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

                    {project.projectUrl && (
                      <Link
                        href={project.projectUrl}
                        aria-label={`Inquire about ${project.name}`}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#A4A99B] transition-colors hover:text-[#C4F55C]"
                      >
                        <span>Details</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            </MotionReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
