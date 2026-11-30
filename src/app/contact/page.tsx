import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { HeroSection } from "@/components/sections/HeroSection";
import { ContactForm } from "@/components/forms/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a technical inquiry with Oceba Labs. Share your Web2 business automation or Web3 infrastructure goals.",
};

export default function ContactPage() {
  return (
    <>
      <HeroSection
        variant="page"
        eyebrow="INQUIRIES"
        title="Start a technical conversation"
        description="Share your technical requirements and division interest. This route shell features the reusable ContactForm ready for backend integration."
      />

      <section className="py-16 sm:py-24 bg-[#10110F]">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#C4F55C]">
                DIRECT CHANNELS (PLACEHOLDERS)
              </p>
              <h2 className="mt-3 text-2xl font-medium tracking-[-0.02em] text-[#F5F5F0]">
                Project Inquiries
              </h2>
              <p className="mt-3 text-sm leading-[1.65] text-[#A4A99B]">
                Use the inquiry form to outline your Web2 or Web3 goals. Replace
                the placeholders below with verified company contact details.
              </p>

              <dl className="mt-8 space-y-5 border-t border-[#30332B] pt-6 text-sm">
                <div>
                  <dt className="font-mono text-xs uppercase tracking-[0.14em] text-[#7E8375]">
                    Email
                  </dt>
                  <dd className="mt-1 text-[#F5F5F0]">
                    {SITE_CONFIG.placeholders.email}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-xs uppercase tracking-[0.14em] text-[#7E8375]">
                    X / Social
                  </dt>
                  <dd className="mt-1 text-[#F5F5F0]">
                    {SITE_CONFIG.placeholders.xHandle}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-xs uppercase tracking-[0.14em] text-[#7E8375]">
                    Location
                  </dt>
                  <dd className="mt-1 text-[#F5F5F0]">
                    {SITE_CONFIG.placeholders.location}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-8">
              <ContactForm />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
