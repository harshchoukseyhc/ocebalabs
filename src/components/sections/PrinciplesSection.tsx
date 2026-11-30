import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MotionReveal } from "@/components/motion/MotionReveal";
import { cn } from "@/lib/cn";

interface PrincipleItem {
  number: string;
  badge: string;
  title: string;
  description: string;
}

const PRINCIPLES: PrincipleItem[] = [
  {
    number: "01",
    badge: "FOUNDATION FIRST",
    title: "Think in systems, not single features.",
    description:
      "We design architecture and workflows for long-term reliability and adaptability, avoiding throwaway shortcuts that accumulate operational friction.",
  },
  {
    number: "02",
    badge: "ENGINEERING RIGOR",
    title: "Practical execution over hype.",
    description:
      "Whether deploying business automation or blockchain protocols, technology must solve verified problems with measurable efficiency and stability.",
  },
  {
    number: "03",
    badge: "CONNECTED ECOSYSTEMS",
    title: "Bridging real utility and community.",
    description:
      "Digital products and decentralized protocols achieve enduring impact only when they cultivate authentic communities, strong partnerships and clear value.",
  },
  {
    number: "04",
    badge: "TRANSPARENCY & INTEGRITY",
    title: "Clarity in code, design and strategy.",
    description:
      "We believe in open technical dialogue, honest milestones and robust documentation. We prioritize authentic security standards and verified deliverables.",
  },
  {
    number: "05",
    badge: "ADAPTIVE EVOLUTION",
    title: "Continuous iteration alongside frontier tech.",
    description:
      "From emerging AI models to evolving blockchain standards, we continuously test, refine and integrate technologies that advance our clients' capabilities.",
  },
];

export function PrinciplesSection({ className }: { className?: string }) {
  return (
    <section
      id="principles"
      aria-labelledby="principles-heading"
      className={cn("py-24 sm:py-32 bg-[#10110F]", className)}
    >
      <Container>
        <MotionReveal>
          <SectionHeading
            titleId="principles-heading"
            eyebrow="HOW WE WORK"
            title="Principles behind every build."
            description="Technology is only as good as the thinking, responsibility and purpose behind it. These principles guide how we build, collaborate and deliver."
          />
        </MotionReveal>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PRINCIPLES.map((principle, index) => {
            const isLastRow = index >= 3;
            return (
              <MotionReveal
                key={principle.number}
                delay={index * 0.06}
                className={isLastRow ? "lg:col-span-1" : ""}
              >
                <article className="group h-full flex flex-col justify-between rounded-xl border border-[#30332B] bg-[#20221E] p-7 transition-all duration-200 hover:border-[#C4F55C]/40 hover:bg-[#282B25]">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold tracking-[0.16em] text-[#C4F55C]">
                        {principle.number}. {principle.badge}
                      </span>
                    </div>

                    <h3 className="mt-5 text-xl font-medium tracking-tight text-[#F5F5F0] transition-colors group-hover:text-white">
                      {principle.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#A4A99B]">
                      {principle.description}
                    </p>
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
