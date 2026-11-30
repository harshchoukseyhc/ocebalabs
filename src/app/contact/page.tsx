import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { HeroSection } from "@/components/sections/HeroSection";
import { ContactForm } from "@/components/forms/ContactForm";
import { ShieldCheck, Clock, FileCode, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact & Project Onboarding | Oceba Labs",
  description:
    "Initiate an engineering engagement with Oceba Labs. Schedule discovery for Web2 intelligent business automation, bespoke software, or Web3 decentralized infrastructure.",
};

export default function ContactPage() {
  return (
    <>
      <HeroSection
        variant="page"
        eyebrow="CLIENT ONBOARDING"
        title="Start an engineering conversation"
        description="Share your systems specifications and project goals. We provide rapid discovery, NDA coverage, and milestone-based Statement of Work architecture."
      />

      <section className="py-16 sm:py-24 bg-[#10110F]">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left Column: Practice Guarantees & Channels */}
            <div className="lg:col-span-4 space-y-8">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#C4F55C]">
                  DIRECT PRACTICE CHANNELS
                </p>
                <h2 className="mt-3 text-2xl font-medium tracking-tight text-[#F5F5F0]">
                  Rapid Discovery &amp; SOW
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#A4A99B]">
                  Direct access to our lead engineers. Every client engagement is
                  protected by mutual confidentiality and structured under agile
                  milestone escrow.
                </p>
              </div>

              {/* Enterprise Commitments Card */}
              <div className="rounded-xl border border-[#30332B] bg-[#20221E] p-5 space-y-3.5 text-xs">
                <div className="flex items-center gap-2 text-[#C4F55C] font-mono uppercase tracking-wider text-[11px] font-semibold">
                  <ShieldCheck className="h-4 w-4" />
                  Client Guarantees
                </div>
                <div className="space-y-2.5 text-[#A4A99B]">
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#C4F55C] shrink-0 mt-0.5" />
                    <span>100% IP &amp; custom source code ownership assigned upon milestone.</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Clock className="h-3.5 w-3.5 text-[#C4F55C] shrink-0 mt-0.5" />
                    <span>Initial technical response within 24 business hours.</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <FileCode className="h-3.5 w-3.5 text-[#C4F55C] shrink-0 mt-0.5" />
                    <span>Verifiable GitHub commits &amp; private staging environments.</span>
                  </div>
                </div>
              </div>

              {/* Direct Channels */}
              <dl className="space-y-4 border-t border-[#30332B] pt-6 text-sm">
                <div>
                  <dt className="font-mono text-xs uppercase tracking-[0.14em] text-[#7E8375]">
                    Inquiries &amp; SOW Desk
                  </dt>
                  <dd className="mt-1 text-[#F5F5F0] font-mono text-xs">
                    {SITE_CONFIG.placeholders.email}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-xs uppercase tracking-[0.14em] text-[#7E8375]">
                    Encrypted Protocol Comms
                  </dt>
                  <dd className="mt-1 text-[#F5F5F0] font-mono text-xs">
                    {SITE_CONFIG.placeholders.xHandle}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-xs uppercase tracking-[0.14em] text-[#7E8375]">
                    Engineering Base
                  </dt>
                  <dd className="mt-1 text-[#F5F5F0]">
                    {SITE_CONFIG.placeholders.location}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Right Column: Interactive Onboarding Form */}
            <div className="lg:col-span-8">
              <ContactForm />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
