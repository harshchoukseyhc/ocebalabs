import type { Metadata } from "next";
import { Web3OverviewHero } from "@/components/sections/web3/Web3OverviewHero";
import { Web3CapabilitiesSection } from "@/components/sections/web3/Web3CapabilitiesSection";
import { Web3WhySection } from "@/components/sections/web3/Web3WhySection";
import { Web3ProcessSection } from "@/components/sections/web3/Web3ProcessSection";
import { CTASection } from "@/components/sections/CTASection";
import { WEB3_SERVICES } from "@/data/web3-services";

export const metadata: Metadata = {
  title: {
    absolute: "Web3 Development & Blockchain Solutions | Oceba Labs",
  },
  description:
    "Oceba Labs delivers blockchain development, tokenization, Web3 product development, token launch strategy and ecosystem growth solutions.",
  alternates: {
    canonical: "/web3",
  },
  openGraph: {
    title: "Web3 Development & Blockchain Solutions | Oceba Labs",
    description:
      "Oceba Labs delivers blockchain development, tokenization, Web3 product development, token launch strategy and ecosystem growth solutions.",
    url: "/web3",
    type: "website",
  },
};

const web3ServicesJsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Web3 Development & Blockchain Solutions | Oceba Labs",
  description:
    "Oceba Labs delivers blockchain development, tokenization, Web3 product development, token launch strategy and ecosystem growth solutions.",
  url: "https://ocebalabs.com/web3",
  mainEntity: {
    "@type": "ItemList",
    itemListElement: WEB3_SERVICES.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: service.title,
      description: service.shortDescription,
      url: `https://ocebalabs.com/web3/${service.slug}`,
    })),
  },
};

export default function Web3Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(web3ServicesJsonLd) }}
      />

      {/* 1. Hero Section */}
      <Web3OverviewHero />

      {/* 2. Six Core Web3 Capabilities */}
      <Web3CapabilitiesSection />

      {/* 3. Why Oceba Labs */}
      <Web3WhySection />

      {/* 4. Process: Discover -> Architect -> Build -> Launch -> Grow */}
      <Web3ProcessSection />

      {/* 5. Final CTA */}
      <CTASection
        title="Have a Web3 idea worth building?"
        description="Let's turn your vision into a product, infrastructure or ecosystem built for the decentralized future."
        primaryLabel="Let's Build Together"
        primaryHref="/contact?division=web3"
        secondaryLabel=""
        secondaryHref=""
        showEyebrow={false}
        showCommitments={false}
        showNote={false}
      />
    </>
  );
}
