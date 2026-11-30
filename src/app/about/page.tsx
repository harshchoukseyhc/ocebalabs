import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { HeroSection } from "@/components/sections/HeroSection";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Oceba Labs, a technology company building intelligent business solutions and decentralized infrastructure.",
};

export default function AboutPage() {
  return (
    <>
      <HeroSection
        variant="page"
        eyebrow="ABOUT OCEBA LABS"
        title="Building across two technology horizons"
        description={SITE_CONFIG.positioning}
      />

      <section className="py-16 sm:py-24 bg-[#10110F]">
        <Container>
          <SectionHeading
            eyebrow="COMPANY OVERVIEW (SHELL)"
            title="Foundation & Structure"
            description="Route shell reserved for verified company background, leadership profiles, and operational principles."
          />

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-[#30332B] bg-[#20221E] p-7">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#C4F55C]">
                [PLACEHOLDER · COMPANY STORY]
              </p>
              <h3 className="mt-4 text-xl font-medium text-[#F5F5F0]">
                Unified Technology Practice
              </h3>
              <p className="mt-3 text-sm leading-[1.65] text-[#A4A99B]">
                Placeholder section for Oceba Labs background, founding mission,
                and engineering standards across intelligent business software
                and decentralized infrastructure.
              </p>
            </div>

            <div className="rounded-xl border border-[#30332B] bg-[#20221E] p-7">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#C4F55C]">
                [PLACEHOLDER · TEAM &amp; OPERATIONS]
              </p>
              <h3 className="mt-4 text-xl font-medium text-[#F5F5F0]">
                Leadership &amp; Operating Model
              </h3>
              <p className="mt-3 text-sm leading-[1.65] text-[#A4A99B]">
                Placeholder section reserved for verified team profiles,
                operating regions, and technical advisory details when provided.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <CTASection
        title="Ready to work together?"
        description="Connect with Oceba Labs to explore your technical goals across our Web2 and Web3 practices."
        secondaryLabel="Explore Case Studies"
        secondaryHref="/projects"
      />
    </>
  );
}
