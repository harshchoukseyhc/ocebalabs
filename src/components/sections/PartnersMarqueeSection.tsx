import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PARTNERS_ECOSYSTEM, type PartnerItem } from "@/config/partners";
import { cn } from "@/lib/cn";

function PartnerMark({ item }: { item: PartnerItem }) {
  const content = (
    <div className="group/item flex items-center gap-3 transition-colors duration-200">
      {item.logoPath ? (
        <Image
          src={item.logoPath}
          alt={`${item.name} logo`}
          width={120}
          height={32}
          className="h-7 w-auto object-contain grayscale opacity-60 transition-all duration-200 group-hover/item:grayscale-0 group-hover/item:opacity-100"
        />
      ) : (
        /* Minimal geometric mark and typographical treatment */
        <div className="flex items-center gap-2.5">
          <div className="flex h-7 w-7 items-center justify-center rounded border border-[#30332B] bg-[#20221E] text-[#7E8375] transition-all duration-200 group-hover/item:border-[#C4F55C]/40 group-hover/item:text-[#C4F55C]">
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              aria-hidden="true"
              className="transition-transform duration-200 group-hover/item:scale-110"
            >
              <rect
                x="1"
                y="1"
                width="12"
                height="12"
                rx="2"
                stroke="currentColor"
                strokeWidth="1.2"
              />
              <path
                d="M3 7.5C4.5 6 6 6 7.5 7.5C9 9 10.5 9 12 7.5"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#A4A99B] transition-colors duration-200 group-hover/item:text-[#F5F5F0] whitespace-nowrap">
            {item.name}
          </span>
        </div>
      )}
    </div>
  );

  if (item.url) {
    return (
      <a
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${item.name} (opens in new tab)`}
        className="outline-none focus-visible:ring-1 focus-visible:ring-[#C4F55C] rounded"
      >
        {content}
      </a>
    );
  }

  return <div>{content}</div>;
}

export function PartnersMarqueeSection({ className }: { className?: string }) {
  return (
    <section
      aria-labelledby="partners-heading"
      className={cn(
        "relative overflow-hidden py-16 sm:py-20 bg-[#10110F]",
        className
      )}
    >
      <Container className="mb-10">
        <SectionHeading
          titleId="partners-heading"
          align="center"
          eyebrow="ECOSYSTEM NETWORK"
          title="Trusted Partners & Ecosystem"
          description="Working alongside teams building the next generation of technology."
        />
      </Container>

      {/* Marquee viewport with subtle edge fade masks */}
      <div className="relative w-full overflow-hidden">
        {/* Left edge fade mask */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#10110F] to-transparent sm:w-28 lg:w-40"
        />

        {/* Right edge fade mask */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#10110F] to-transparent sm:w-28 lg:w-40"
        />

        {/* Continuous Left-to-Right Marquee Loop */}
        <div
          tabIndex={0}
          aria-label="Partner and ecosystem logo marquee moving left to right. Pause on hover."
          className="animate-marquee-ltr select-none py-3 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C4F55C]"
        >
          {/* Track 1 */}
          <div className="flex shrink-0 items-center gap-12 pr-12 sm:gap-16 sm:pr-16">
            {PARTNERS_ECOSYSTEM.map((partner) => (
              <PartnerMark key={partner.id} item={partner} />
            ))}
          </div>

          {/* Track 2 (Duplicate for continuous seamless marquee) */}
          <div
            aria-hidden="true"
            className="flex shrink-0 items-center gap-12 pr-12 sm:gap-16 sm:pr-16"
          >
            {PARTNERS_ECOSYSTEM.map((partner) => (
              <PartnerMark
                key={`${partner.id}-dup`}
                item={partner}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
