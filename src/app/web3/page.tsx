import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { HeroSection } from "@/components/sections/HeroSection";
import { Web3StackDeck } from "@/components/cards/Web3StackDeck";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "Web3 Division",
  description:
    "Blockchain engineering, tokenization, token launch support, Web3 products, community infrastructure, and ecosystem growth by Oceba Labs.",
};

export default function Web3Page() {
  return (
    <>
      <HeroSection
        variant="page"
        eyebrow="WEB3 DIVISION"
        title="Decentralized infrastructure and ecosystem growth"
        description="Comprehensive technical practice covering smart contract engineering, tokenization modeling, institutional dApp interfaces, liquidity architecture, and high-velocity ecosystem marketing."
        primaryAction={{
          label: "Discuss a Web3 Build",
          href: "/contact",
          iconRight: <ArrowUpRight className="h-4 w-4" />,
        }}
      />

      <section className="py-16 sm:py-24 bg-[#10110F] overflow-hidden">
        <Container>
          <div className="mb-12">
            <SectionHeading
              eyebrow="PROTOCOL ARCHITECTURE &amp; 3D DECK"
              title="Decentralized Capabilities Deck"
              description="Navigate through our audited Web3 disciplines. Use the interactive 3D deck or switch to grid view to inspect verified scopes and deliverables."
            />
          </div>

          {/* 3D Stack / Card Deck with Depth, Blurry Side Cards and Shifting Arrows */}
          <Web3StackDeck />
        </Container>
      </section>

      <CTASection
        title="Ship Web3 systems with technical rigor"
        description="Partner with Oceba Labs across smart contract development, product engineering, and structured launch execution."
        secondaryLabel="Explore Web2"
        secondaryHref="/web2"
      />
    </>
  );
}
