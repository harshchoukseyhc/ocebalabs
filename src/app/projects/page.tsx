import type { Metadata } from "next";
import { PROJECT_PLACEHOLDERS } from "@/data/divisions";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectCard } from "@/components/cards/ProjectCard";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore case studies, product launches and technical architecture delivered by Oceba Labs across Web2 and Web3.",
};

export default function ProjectsPage() {
  return (
    <>
      <HeroSection
        variant="page"
        eyebrow="PROJECTS"
        title="Selected work and case studies"
        description="Route shell for Oceba Labs case studies across Web2 and Web3. Real engagements, architecture summaries, and verified deliverables will populate this archive."
      />

      <section className="py-16 sm:py-24 bg-[#10110F]">
        <Container>
          <SectionHeading
            eyebrow="CASE STUDY SLOTS (PLACEHOLDERS)"
            title="Archive Structure"
            description="Placeholder cards demonstrating the reusable ProjectCard layout. No unverified clients or fabricated metrics are included."
          />

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PROJECT_PLACEHOLDERS.map((project) => (
              <ProjectCard key={project.id} project={project} href="/contact" />
            ))}
          </div>
        </Container>
      </section>

      <CTASection
        title="Planning a technical build?"
        description="Share your scope with our team to explore how Oceba Labs structures Web2 and Web3 engagements."
        secondaryLabel="About Oceba Labs"
        secondaryHref="/about"
      />
    </>
  );
}
