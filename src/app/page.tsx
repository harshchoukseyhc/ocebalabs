import { ArrowRight, ArrowUpRight } from "lucide-react";
import { DIVISIONS } from "@/data/divisions";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { HeroSection } from "@/components/sections/HeroSection";
import { CTASection } from "@/components/sections/CTASection";
import { DivisionCard } from "@/components/cards/DivisionCard";
import { MotionReveal } from "@/components/motion/MotionReveal";
import { EventGallerySection } from "@/components/sections/EventGallerySection";
import { ImpactMetricsSection } from "@/components/sections/ImpactMetricsSection";
import { PartnersMarqueeSection } from "@/components/sections/PartnersMarqueeSection";
import { SelectedProjectsSection } from "@/components/sections/SelectedProjectsSection";
import { PrinciplesSection } from "@/components/sections/PrinciplesSection";
import { NetworkPulseCanvas } from "@/components/ui/NetworkPulseCanvas";
import { LiveActivityFeed } from "@/components/sections/LiveActivityFeed";

export default function HomePage() {
  return (
    <>
      {/* 1. Hero Section (PRESERVED UNTOUCHED) */}
      <HeroSection
        variant="ocean"
        eyebrow="OCEBA LABS"
        title="Building intelligent business solutions and decentralized infrastructure."
        description="Oceba Labs helps businesses automate operations, build digital products and grow in the Web3 ecosystem through technology, infrastructure and strategic execution."
        primaryAction={{
          label: "Let's Talk",
          href: "/contact",
          iconRight: <ArrowUpRight className="h-4 w-4" />,
        }}
        secondaryAction={{
          label: "Explore Divisions",
          href: "/#divisions",
          iconRight: <ArrowRight className="h-4 w-4" />,
        }}
      />

      {/* 2. Web2 & Web3 Divisions with 3D Mouse Tilt & Topology Canvas */}
      <section
        id="divisions"
        aria-labelledby="divisions-heading"
        className="py-24 sm:py-32 lg:py-36 bg-[#10110F]"
      >
        <Container>
          <MotionReveal>
            <SectionHeading
              titleId="divisions-heading"
              eyebrow="DIVISIONS"
              title="Two specialized practices, one company"
              description="Oceba Labs delivers practical Web2 business solutions and decentralized Web3 infrastructure through dedicated, complementary teams."
            />
          </MotionReveal>

          <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-10">
            {DIVISIONS.map((division, index) => (
              <MotionReveal key={division.id} delay={index * 0.08}>
                <DivisionCard division={division} className="h-full" />
              </MotionReveal>
            ))}
          </div>

          {/* Interactive Topology Mesh */}
          <div className="mt-14">
            <MotionReveal delay={0.2}>
              <NetworkPulseCanvas />
            </MotionReveal>
          </div>
        </Container>
      </section>

      {/* 3. Event Gallery (Contrasting White Editorial Section) */}
      <EventGallerySection />

      {/* 4. Impact & Success Metrics Section */}
      <ImpactMetricsSection />

      {/* 5. Live Activity Feed & Operational Telemetry (High-Trust Enterprise Stream) */}
      <LiveActivityFeed />

      {/* 6. Trusted Partners & Ecosystem Section */}
      <PartnersMarqueeSection />

      <div className="ocean-hairline" aria-hidden="true" />

      {/* 7. Selected Projects Showcase */}
      <SelectedProjectsSection />

      <div className="ocean-hairline" aria-hidden="true" />

      {/* 8. Our Principles Section (Refined Foundation) */}
      <PrinciplesSection />

      {/* 9. Final CTA Section */}
      <CTASection
        eyebrow="START A CONVERSATION"
        title="Have an idea worth building?"
        description="Whether you are improving business operations or building a Web3 product, let's discuss how we can bring your next idea to life."
        primaryLabel="Start a Project"
        primaryHref="/contact"
        secondaryLabel="View Our Work"
        secondaryHref="/projects"
      />
    </>
  );
}
