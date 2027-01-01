import { HomeHeroSection } from "@/components/sections/home/HomeHeroSection";
import { HomePositioningSection } from "@/components/sections/home/HomePositioningSection";
import { HomePillarsSection } from "@/components/sections/home/HomePillarsSection";
import { HomeWhySection } from "@/components/sections/home/HomeWhySection";
import { HomeCapabilitiesSection } from "@/components/sections/home/HomeCapabilitiesSection";
import { HomeImpactSection } from "@/components/sections/home/HomeImpactSection";
import { HomeExperiencesSection } from "@/components/sections/home/HomeExperiencesSection";
import { HomeEcosystemSection } from "@/components/sections/home/HomeEcosystemSection";
import { PreFooterHorizonCTA } from "@/components/sections/PreFooterHorizonCTA";

export default function HomePage() {
  return (
    <>
      {/* Section 02: Cinematic Hero */}
      <HomeHeroSection />

      {/* Section 03: Introduction / Positioning */}
      <HomePositioningSection />

      {/* Section 04: Our Technology Pillars (Web2, AI, Web3) */}
      <HomePillarsSection />

      {/* Section 05: Why Oceba Labs */}
      <HomeWhySection />

      {/* Section 06: Capabilities / What We Build */}
      <HomeCapabilitiesSection />

      {/* Section 07: Impact / Metrics */}
      <HomeImpactSection />

      {/* Section 08: Selected Work / Experiences */}
      <HomeExperiencesSection />

      {/* Section 09: Our Ecosystem */}
      <HomeEcosystemSection />

      {/* Section 10: Final CTA */}
      <PreFooterHorizonCTA
        eyebrow="HAVE SOMETHING IN MIND?"
        leadLine=""
        headline="Let's build what's next."
        description="Have an idea, a challenge or a vision for your business? Let's explore what we can create together."
        primaryLabel="Start a Conversation"
        primaryHref="/contact"
        secondaryLabel="Explore Our Services"
        secondaryHref="/#pillars"
      />
    </>
  );
}
