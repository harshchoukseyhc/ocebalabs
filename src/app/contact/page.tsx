import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { HeroSection } from "@/components/sections/HeroSection";
import { ContactForm } from "@/components/forms/ContactForm";
import {
  ShieldCheck,
  Clock,
  FileCode,
  CheckCircle2,
  Phone,
  Calendar,
  MessageSquare,
  ExternalLink,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Contact & Project Onboarding | Oceba Labs",
  description:
    "Initiate an engineering engagement with Oceba Labs. Schedule discovery for Web2 intelligent business automation, bespoke software, or Web3 decentralized infrastructure.",
};

const DISCOVERY_SLOTS = [
  {
    day: "Tomorrow",
    time: "10:00 AM UTC",
    label: "EMEA / ASIA Alignment",
  },
  {
    day: "Tomorrow",
    time: "02:00 PM UTC",
    label: "GLOBAL / US EAST Alignment",
  },
  {
    day: "Thursday",
    time: "05:00 PM UTC",
    label: "US WEST / PACIFIC Alignment",
  },
];

export default function ContactPage() {
  return (
    <>
      <HeroSection
        variant="page"
        eyebrow="CLIENT ONBOARDING &amp; AUTOMATIONS"
        title="Start an engineering conversation"
        description="Share your systems specifications and project goals. We provide rapid discovery, NDA coverage, and milestone-based Statement of Work architecture."
      />

      <section className="py-16 sm:py-24 bg-[#10110F]">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left Column: Practice Guarantees & Channels */}
            <div className="lg:col-span-4 space-y-7">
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

              {/* Direct Calling & Urgent Hotline Card */}
              <div className="rounded-2xl border border-[#30332B] bg-[#20221E] p-5 space-y-3 shadow-xl">
                <div className="flex items-center justify-between text-xs font-mono text-[#C4F55C]">
                  <span className="flex items-center gap-2 font-semibold uppercase tracking-wider">
                    <Phone className="h-4 w-4" />
                    Direct Calling Hotline
                  </span>
                  <span className="text-[#A4A99B] text-[10px]">MON-FRI 8AM-8PM</span>
                </div>

                <p className="text-xs text-[#A4A99B]">
                  Have an urgent production incident or institutional SOW? Dial our
                  direct engineering desk:
                </p>

                <div className="flex flex-col gap-2 pt-1 font-mono text-xs">
                  <a
                    href="tel:+18884206232"
                    className="inline-flex items-center justify-between rounded-lg border border-[#30332B] bg-[#10110F] px-3.5 py-2 text-[#F5F5F0] hover:border-[#C4F55C] hover:text-[#C4F55C] transition-all"
                  >
                    <span>+1 (888) 420-OCEBA</span>
                    <span className="text-[10px] text-[#7E8375] uppercase">Click to call</span>
                  </a>

                  <a
                    href="https://t.me/ocebalabs_direct"
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center justify-between rounded-lg border border-[#30332B] bg-[#10110F] px-3.5 py-2 text-[#F5F5F0] hover:border-[#C4F55C] hover:text-[#C4F55C] transition-all"
                  >
                    <span className="flex items-center gap-2">
                      <MessageSquare className="h-3.5 w-3.5 text-[#C4F55C]" />
                      Telegram Executive Desk
                    </span>
                    <ExternalLink className="h-3 w-3 text-[#7E8375]" />
                  </a>
                </div>
              </div>

              {/* Instant Calendar Discovery Slots */}
              <div className="rounded-2xl border border-[#30332B] bg-[#20221E] p-5 space-y-3 shadow-xl">
                <div className="flex items-center gap-2 text-xs font-mono text-[#C4F55C] uppercase tracking-wider font-semibold">
                  <Calendar className="h-4 w-4" />
                  <span>Available Technical Discovery Slots:</span>
                </div>

                <div className="space-y-2">
                  {DISCOVERY_SLOTS.map((slot) => {
                    const calUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent("Oceba Labs Technical Discovery Call")}&details=${encodeURIComponent("Executive technical architecture review and SOW scoping session with Oceba Labs Principal Engineers.")}&location=${encodeURIComponent("Google Meet (link provided upon confirmation)")}`;

                    return (
                      <a
                        key={slot.label}
                        href={calUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="group block rounded-xl border border-[#30332B] bg-[#10110F] p-3 text-xs transition-all hover:border-[#C4F55C]/60 hover:bg-[#161814]"
                      >
                        <div className="flex items-center justify-between font-mono">
                          <span className="font-semibold text-[#F5F5F0] group-hover:text-[#C4F55C] transition-colors">
                            {slot.day} · {slot.time}
                          </span>
                          <span className="text-[10px] text-[#C4F55C] uppercase">Book Slot →</span>
                        </div>
                        <p className="mt-1 text-[11px] text-[#7E8375]">{slot.label}</p>
                      </a>
                    );
                  })}
                </div>
              </div>

              {/* Enterprise Commitments Card */}
              <div className="rounded-2xl border border-[#30332B] bg-[#20221E] p-5 space-y-3.5 text-xs">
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

            {/* Right Column: Interactive Onboarding Form with Automations */}
            <div className="lg:col-span-8">
              <ContactForm />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
