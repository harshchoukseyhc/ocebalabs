import type { Metadata } from "next";
import { AboutHeroSection } from "@/components/sections/about/AboutHeroSection";
import { AboutStorySection } from "@/components/sections/about/AboutStorySection";
import { AboutMeaningSection } from "@/components/sections/about/AboutMeaningSection";
import { AboutWhoWeAreSection } from "@/components/sections/about/AboutWhoWeAreSection";
import { AboutVisionMissionSection } from "@/components/sections/about/AboutVisionMissionSection";
import { AboutWhatWeDoSection } from "@/components/sections/about/AboutWhatWeDoSection";
import { AboutPrinciplesSection } from "@/components/sections/about/AboutPrinciplesSection";
import { AboutEcosystemSection } from "@/components/sections/about/AboutEcosystemSection";
import { AboutFounderQuoteSection } from "@/components/sections/about/AboutFounderQuoteSection";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: {
    absolute: "About Oceba Labs | Intelligent Technology & Digital Solutions",
  },
  description:
    "Learn about Oceba Labs, a technology company building intelligent business solutions through AI, software development, automation and decentralized infrastructure.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Oceba Labs | Intelligent Technology & Digital Solutions",
    description:
      "Learn about Oceba Labs, a technology company building intelligent business solutions through AI, software development, automation and decentralized infrastructure.",
    url: "/about",
    type: "website",
    images: [
      {
        url: "/images/hero-poster.jpg",
        width: 1280,
        height: 720,
        alt: "Oceba Labs — Intelligent Technology & Digital Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Oceba Labs | Intelligent Technology & Digital Solutions",
    description:
      "Learn about Oceba Labs, a technology company building intelligent business solutions through AI, software development, automation and decentralized infrastructure.",
    images: ["/images/hero-poster.jpg"],
  },
};

const aboutPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "About Oceba Labs | Intelligent Technology & Digital Solutions",
  description:
    "Learn about Oceba Labs, a technology company building intelligent business solutions through AI, software development, automation and decentralized infrastructure.",
  url: "https://ocebalabs.com/about",
  mainEntity: {
    "@type": "Organization",
    name: "Oceba Labs",
    url: "https://ocebalabs.com",
    description:
      "Oceba Labs is a technology company building intelligent business solutions and decentralized infrastructure.",
  },
};

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutPageJsonLd) }}
      />

      {/* 1. About Hero Section */}
      <AboutHeroSection />

      {/* 2. Our Story */}
      <AboutStorySection />

      {/* 3. The Meaning Behind Oceba */}
      <AboutMeaningSection />

      {/* 4. Who We Are */}
      <AboutWhoWeAreSection />

      {/* 5. Vision & Mission */}
      <AboutVisionMissionSection />

      {/* 6. What We Do */}
      <AboutWhatWeDoSection />

      {/* 7. Our Principles / Values */}
      <AboutPrinciplesSection />

      {/* 8. Our Ecosystem */}
      <AboutEcosystemSection />

      {/* 9. Founder's Quote */}
      <AboutFounderQuoteSection />

      {/* 10. Final CTA */}
      <CTASection
        title="Let's build what's next."
        description="Have an idea, a challenge or a vision for your business? Let's explore what we can create together."
        primaryLabel="Start a Conversation"
        primaryHref="/contact"
        secondaryLabel="Explore Our Services"
        secondaryHref="/web2"
        showEyebrow={false}
        showCommitments={false}
        showNote={false}
        showBrandAccent={true}
      />
    </>
  );
}
