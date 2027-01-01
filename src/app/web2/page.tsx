import type { Metadata } from "next";
import { Web2OverviewHero } from "@/components/sections/web2/Web2OverviewHero";
import { Web2ServicesBento } from "@/components/sections/web2/Web2ServicesBento";
import { Web2WhySection } from "@/components/sections/web2/Web2WhySection";
import { Web2ProcessSection } from "@/components/sections/web2/Web2ProcessSection";
import { CTASection } from "@/components/sections/CTASection";
import { WEB2_SERVICES } from "@/data/web2-services";

export const metadata: Metadata = {
  title: "Web2 Solutions & Services",
  description:
    "Oceba Labs Web2 solutions help businesses simplify operations, build digital products, and create smarter customer experiences through AI automation, custom software, digital growth, and branding.",
  alternates: {
    canonical: "/web2",
  },
  openGraph: {
    title: "Web2 Solutions & Services | Oceba Labs",
    description:
      "AI & Business Automation, Web & Software Development, Digital Marketing & Growth, and Branding & Creative Solutions by Oceba Labs.",
    url: "/web2",
    type: "website",
  },
};

const web2ServicesJsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Oceba Labs Web2 Solutions",
  description:
    "Technology that moves your business forward through software, automation, digital growth, and creative systems.",
  url: "https://ocebalabs.com/web2",
  mainEntity: {
    "@type": "ItemList",
    itemListElement: WEB2_SERVICES.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: service.title,
      description: service.shortDescription,
      url: `https://ocebalabs.com/web2/${service.slug}`,
    })),
  },
};

export default function Web2Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(web2ServicesJsonLd) }}
      />

      {/* 1. Hero Section */}
      <Web2OverviewHero />

      {/* 2. Services Overview (Four Distinct Layouts) */}
      <Web2ServicesBento />

      {/* 3. Why Oceba Labs */}
      <Web2WhySection />

      {/* 4. Our Process (Five-Step Progression) */}
      <Web2ProcessSection />

      {/* 5. Final CTA */}
      <CTASection
        title="Have a business challenge in mind?"
        description="Let's explore how the right technology can help you move forward."
        primaryLabel="Start a Conversation"
        primaryHref="/contact?division=web2"
        secondaryLabel=""
        secondaryHref=""
        showEyebrow={false}
        showCommitments={false}
        showNote={false}
      />
    </>
  );
}
