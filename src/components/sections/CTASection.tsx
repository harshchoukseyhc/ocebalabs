import { ArrowUpRight, ShieldCheck, Clock, FileCode, Lock, Coins } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

interface CTASectionProps {
  eyebrow?: string;
  title: string;
  description: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  showEyebrow?: boolean;
  showCommitments?: boolean;
  showNote?: boolean;
  showBrandAccent?: boolean;
  className?: string;
}

export function CTASection({
  eyebrow = "CLIENT ONBOARDING & SOW DESK",
  title = "Have an idea worth building?",
  description = "Whether accelerating business operations with autonomous AI workflows or architecting high-throughput Web3 protocols, let's schedule an executive discovery session.",
  primaryLabel = "Initiate Client SOW Inquiry",
  primaryHref = "/contact",
  secondaryLabel = "Review Terms & MSA",
  secondaryHref = "/terms",
  showEyebrow = true,
  showCommitments = true,
  showNote = true,
  showBrandAccent = false,
  className,
}: CTASectionProps) {
  return (
    <section className={cn("py-20 sm:py-28 bg-[#10110F]", className)}>
      <Container>
        <div className="relative overflow-hidden rounded-3xl border border-[#30332B] bg-gradient-to-br from-[#20221E] via-[#161814] to-[#10110F] p-8 sm:p-12 lg:p-16 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9),0_0_35px_rgba(196,245,92,0.08)]">
          {/* Subtle Ambient Radial Lime Lighting */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#C4F55C]/10 blur-3xl"
          />

          {showBrandAccent && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-16 right-8 h-52 w-52 rounded-full border border-[#30332B]/70 opacity-60"
            />
          )}

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-4">
              {showEyebrow && eyebrow && (
                <div className="inline-flex items-center gap-2 rounded-full border border-[#30332B] bg-[#10110F] px-3.5 py-1 text-[11px] font-mono uppercase tracking-widest text-[#C4F55C]">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>{eyebrow}</span>
                </div>
              )}

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-[#F5F5F0] leading-[1.12]">
                {title}
              </h2>

              <p className="text-base sm:text-lg leading-relaxed text-[#A4A99B] max-w-xl">
                {description}
              </p>

              {/* High-Trust Deal Closing Commitments */}
              {showCommitments && (
                <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#A4A99B]">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-[#C4F55C] shrink-0" />
                    <span>24-Hour Technical SOW Response</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Lock className="h-4 w-4 text-[#C4F55C] shrink-0" />
                    <span>Mutual NDA Coverage Included</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FileCode className="h-4 w-4 text-[#C4F55C] shrink-0" />
                    <span>100% Client Code &amp; IP Ownership</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Coins className="h-4 w-4 text-[#C4F55C] shrink-0" />
                    <span>Milestone Escrow (Fiat Wire + Stablecoins)</span>
                  </div>
                </div>
              )}
            </div>

            {/* Right Action Matrix */}
            <div className="lg:col-span-5 flex flex-col gap-4 lg:items-end">
              <Button
                href={primaryHref}
                variant="primary"
                size="lg"
                iconRight={<ArrowUpRight className="h-4 w-4" />}
                className="w-full sm:w-auto text-center shadow-xl shadow-[#C4F55C]/20"
              >
                {primaryLabel}
              </Button>

              {secondaryLabel && secondaryHref && (
                <Button
                  href={secondaryHref}
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto text-center"
                >
                  {secondaryLabel}
                </Button>
              )}

              {showNote && (
                <p className="font-mono text-[11px] text-[#7E8375] text-center lg:text-right">
                  Direct engagement with Principal Systems Architects.
                </p>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
