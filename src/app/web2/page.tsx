import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { HeroSection } from "@/components/sections/HeroSection";
import { Web2GalleryShowcase } from "@/components/sections/Web2GalleryShowcase";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "Web2 Division",
  description:
    "AI automation, workflow automation, custom software, high-conversion websites, and technical marketing solutions by Oceba Labs.",
};

export default function Web2Page() {
  return (
    <>
      <HeroSection
        variant="page"
        eyebrow="WEB2 DIVISION"
        title="Intelligent business systems and software"
        description="Comprehensive technical practices covering autonomous AI agents, enterprise process automation, cloud software engineering, high-performance web platforms, and organic growth architecture."
        primaryAction={{
          label: "Discuss a Web2 Project",
          href: "/contact",
          iconRight: <ArrowUpRight className="h-4 w-4" />,
        }}
      />

      <section className="py-16 sm:py-24 bg-[#10110F]">
        <Container>
          <div className="mb-12">
            <SectionHeading
              eyebrow="CAPABILITIES &amp; BENTO GALLERY"
              title="Enterprise Service Architecture"
              description="Explore verified engineering practices with guaranteed delivery milestones, tech specifications, and modular onboarding scopes."
            />
          </div>

          {/* Dynamic Interactive Bento Gallery Structure with Shimmer Skull Loader */}
          <Web2GalleryShowcase />
        </Container>
      </section>

      <CTASection
        title="Build reliable Web2 infrastructure"
        description="Connect with Oceba Labs to define software architecture, automation pipelines, or digital growth programs."
        secondaryLabel="Explore Web3"
        secondaryHref="/web3"
      />
    </>
  );
}
