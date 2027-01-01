import { Target, Wrench, Layers, MessageSquare, LifeBuoy } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MotionReveal } from "@/components/motion/MotionReveal";
import { WHY_OCEBA_PILLARS } from "@/data/web2-services";

const PILLAR_ICONS = [Target, Wrench, Layers, MessageSquare, LifeBuoy] as const;

export function Web2WhySection() {
  return (
    <section
      id="why-oceba-labs"
      aria-labelledby="why-oceba-heading"
      className="border-b border-[#30332B] bg-[#10110F] py-20 sm:py-28"
    >
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Sticky Left Heading & Context */}
          <div className="lg:col-span-5">
            <MotionReveal>
              <div className="lg:sticky lg:top-24">
                <SectionHeading
                  titleId="why-oceba-heading"
                  eyebrow="WHY OCEBA LABS"
                  title="Beyond delivering services. We build solutions."
                  description="Technology only creates value when it fits how your business actually works. We combine practical engineering judgment with structured execution from discovery through ongoing support."
                />

                <div className="mt-8 rounded-2xl border border-[#30332B] bg-[#20221E]/70 p-6">
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#C4F55C]">
                    HOW WE WORK WITH TEAMS
                  </p>
                  <p className="mt-3 text-sm leading-[1.7] text-[#A4A99B]">
                    Rather than shipping isolated deliverables, we align automation,
                    software architecture, digital growth, and brand clarity into a
                    coherent system your organization can rely on.
                  </p>
                </div>
              </div>
            </MotionReveal>
          </div>

          {/* Right Five Pillars */}
          <div className="lg:col-span-7">
            <ol className="space-y-4">
              {WHY_OCEBA_PILLARS.map((pillar, index) => {
                const Icon = PILLAR_ICONS[index] ?? Target;
                return (
                  <li key={pillar.number}>
                    <MotionReveal delay={index * 0.05}>
                      <div className="group relative flex flex-col gap-4 rounded-2xl border border-[#30332B] bg-[#20221E] p-6 sm:flex-row sm:items-start sm:gap-6 sm:p-7 transition-all duration-200 hover:border-[#C4F55C]/60 hover:bg-[#242722]">
                        {/* Left subtle lime accent bar on hover */}
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-y-5 left-0 w-[2px] rounded-full bg-[#C4F55C] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                        />

                        <div className="flex items-center gap-3 sm:block">
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#30332B] bg-[#10110F] text-[#C4F55C] transition-colors group-hover:border-[#C4F55C]/50">
                            <Icon className="h-5 w-5" aria-hidden="true" />
                          </div>
                          <span className="font-mono text-xs text-[#7E8375] sm:hidden">
                            {pillar.number}
                          </span>
                        </div>

                        <div className="flex-1">
                          <div className="flex items-center justify-between gap-4">
                            <h3 className="text-lg font-medium tracking-tight text-[#F5F5F0] sm:text-xl">
                              {pillar.title}
                            </h3>
                            <span className="hidden font-mono text-xs text-[#7E8375] transition-colors group-hover:text-[#C4F55C] sm:inline">
                              {pillar.number}
                            </span>
                          </div>
                          <p className="mt-2.5 text-sm leading-[1.7] text-[#A4A99B]">
                            {pillar.description}
                          </p>
                        </div>
                      </div>
                    </MotionReveal>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </Container>
    </section>
  );
}
