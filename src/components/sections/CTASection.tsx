import { ArrowUpRight } from "lucide-react";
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
  className?: string;
}

export function CTASection({
  eyebrow = "START A CONVERSATION",
  title,
  description,
  primaryLabel = "Let's Talk",
  primaryHref = "/contact",
  secondaryLabel,
  secondaryHref,
  className,
}: CTASectionProps) {
  return (
    <section className={cn("py-16 sm:py-24", className)}>
      <Container>
        <div className="relative overflow-hidden rounded-xl border border-[#30332B] bg-gradient-to-br from-[#20221E] via-[#161814] to-[#10110F] px-6 py-12 sm:px-10 sm:py-16 lg:px-14">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="mb-3 font-mono text-xs uppercase tracking-[0.16em] text-[#C4F55C]">
                {eyebrow}
              </p>
              <h2 className="text-2xl font-medium tracking-[-0.025em] leading-[1.16] text-[#F5F5F0] sm:text-3xl lg:text-[2.125rem]">
                {title}
              </h2>
              <p className="mt-4 text-base leading-[1.65] text-[#A4A99B]">
                {description}
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center shrink-0">
              <Button
                href={primaryHref}
                variant="primary"
                size="lg"
                iconRight={<ArrowUpRight className="h-4 w-4" />}
              >
                {primaryLabel}
              </Button>
              {secondaryLabel && secondaryHref && (
                <Button href={secondaryHref} variant="outline" size="lg">
                  {secondaryLabel}
                </Button>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
