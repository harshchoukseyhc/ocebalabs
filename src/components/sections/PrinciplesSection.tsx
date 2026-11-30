import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MotionReveal } from "@/components/motion/MotionReveal";
import { CheckCircle2, Lock, GitPullRequest, Scale, Award } from "lucide-react";
import { cn } from "@/lib/cn";

interface PrincipleItem {
  number: string;
  badge: string;
  title: string;
  description: string;
  clientBenefit: string;
}

const PRINCIPLES: PrincipleItem[] = [
  {
    number: "01",
    badge: "FOUNDATION FIRST",
    title: "Zero-Technical-Debt Architecture",
    description:
      "We design system architecture and workflows for long-term scalability, modularity, and rapid iteration, avoiding brittle shortcuts that cause costly operational failures.",
    clientBenefit: "Guaranteed maintainable code with documented schemas and typed interfaces.",
  },
  {
    number: "02",
    badge: "ENGINEERING RIGOR",
    title: "Deterministic Milestones & Formal Testing",
    description:
      "Whether deploying autonomous AI pipelines or decentralized smart contracts, code is verified against rigorous test suites, fuzzing, and end-to-end integration benchmarks.",
    clientBenefit: "Bi-weekly sprint demos with verifiable staging links and GitHub PRs.",
  },
  {
    number: "03",
    badge: "IP SOVEREIGNTY",
    title: "100% Client Code & Intellectual Property",
    description:
      "Upon milestone settlement, every line of custom source code, smart contract bytecode, and deployment script is unconditionally assigned to your organization.",
    clientBenefit: "Zero proprietary lock-in. You retain absolute custody of your technology.",
  },
  {
    number: "04",
    badge: "TRANSPARENCY & INTEGRITY",
    title: "Audited Security & Cryptographic Standards",
    description:
      "We prioritize verifiable security standards: multi-sig treasury governance, automated static code analysis, and third-party audit coordination prior to public deployment.",
    clientBenefit: "Protection of digital assets, Total Value Locked (TVL), and customer data.",
  },
  {
    number: "05",
    badge: "ADAPTIVE EVOLUTION",
    title: "Frontier AI & Multi-Chain Capability",
    description:
      "From emerging autonomous agent frameworks to zero-knowledge proofs and parallelized execution layers, we continuously advance our clients with production-ready frontier tech.",
    clientBenefit: "Future-proof products that lead their respective market sectors.",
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
            eyebrow="ENGINEERING GOVERNANCE &amp; STANDARDS"
            title="Institutional principles behind every build."
            description="How the world's leading technology practices operate: uncompromising security, complete intellectual property sovereignty, and deterministic sprint execution."
          />
        </MotionReveal>

        {/* 3D Principle Cards Grid */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PRINCIPLES.map((principle, index) => {
            const isLastRow = index >= 3;
            return (
              <MotionReveal
                key={principle.number}
                delay={index * 0.06}
                className={isLastRow ? "lg:col-span-1" : ""}
              >
                <article className="group h-full flex flex-col justify-between rounded-2xl border border-[#30332B] bg-[#20221E] p-7 sm:p-8 transition-all duration-300 hover:border-[#C4F55C]/60 hover:bg-[#282B25] hover:shadow-[0_20px_50px_rgba(0,0,0,0.8),0_0_20px_rgba(196,245,92,0.1)]">
                  <div>
                    {/* Top Number & Badge with Autonomous Rotating Beacon */}
                    <div className="flex items-center justify-between border-b border-[#30332B] pb-4">
                      <div className="flex items-center gap-2">
                        <span className="relative flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C4F55C] opacity-75" />
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-[#C4F55C]" />
                        </span>
                        <span className="font-mono text-xs font-semibold tracking-[0.16em] text-[#C4F55C]">
                          {principle.badge}
                        </span>
                      </div>
                      <span className="font-mono text-xs text-[#7E8375] font-semibold bg-[#10110F] px-2 py-0.5 rounded border border-[#30332B]">
                        {principle.number}
                      </span>
                    </div>

                    <h3 className="mt-5 text-xl font-medium tracking-tight text-[#F5F5F0] transition-colors group-hover:text-white">
                      {principle.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#A4A99B]">
                      {principle.description}
                    </p>
                  </div>

                  {/* Client Value Proposition Box */}
                  <div className="mt-6 pt-5 border-t border-[#30332B] rounded-lg bg-[#10110F]/60 p-3 space-y-1">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#C4F55C] flex items-center gap-1.5 font-semibold">
                      <CheckCircle2 className="h-3 w-3" />
                      Client Guarantee:
                    </span>
                    <p className="text-xs text-[#F5F5F0]/90 leading-snug">
                      {principle.clientBenefit}
                    </p>
                  </div>
                </article>
              </MotionReveal>
            );
          })}

          {/* 6th Card: Institutional Certification Summary */}
          <MotionReveal delay={0.3} className="lg:col-span-1">
            <div className="h-full flex flex-col justify-between rounded-2xl border border-[#C4F55C]/40 bg-gradient-to-br from-[#20221E] via-[#20221E] to-[#161814] p-7 sm:p-8 shadow-xl">
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-[#C4F55C]">
                  <Award className="h-5 w-5" />
                  <span className="font-mono text-xs uppercase tracking-wider font-semibold">
                    CLIENT TRUST FRAMEWORK
                  </span>
                </div>

                <h3 className="text-xl font-medium text-[#F5F5F0]">
                  Ready to onboard your technical roadmap?
                </h3>

                <ul className="space-y-2 text-xs text-[#A4A99B]">
                  <li className="flex items-center gap-2">
                    <Lock className="h-3.5 w-3.5 text-[#C4F55C]" />
                    <span>Mutual Non-Disclosure Agreement before discovery</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <GitPullRequest className="h-3.5 w-3.5 text-[#C4F55C]" />
                    <span>Sprint milestone escrow &amp; live staging reviews</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Scale className="h-3.5 w-3.5 text-[#C4F55C]" />
                    <span>Governed by Master Services Agreement (MSA)</span>
                  </li>
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-[#30332B]">
                <a
                  href="/contact"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#C4F55C] px-4 py-2.5 text-xs font-semibold text-[#10110F] transition-all hover:bg-[#b0e844] shadow-md shadow-[#C4F55C]/20"
                >
                  Schedule Technical Discovery
                </a>
              </div>
            </div>
          </MotionReveal>
        </div>
      </Container>
    </section>
  );
}
