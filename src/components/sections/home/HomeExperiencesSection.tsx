"use client";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MotionReveal } from "@/components/motion/MotionReveal";
import { EventCarousel } from "@/components/ui/EventCarousel";
import { SELECTED_EVENTS } from "@/config/events";

// Lead with verified flagship photography while keeping all data sourced from SELECTED_EVENTS
const ORDERED_EXPERIENCE_EVENTS = [
  ...SELECTED_EVENTS.filter((event) => event.id === "malaysia-blockchain-week"),
  ...SELECTED_EVENTS.filter((event) => event.id !== "malaysia-blockchain-week"),
];

export function HomeExperiencesSection() {
  return (
    <section
      id="experiences"
      aria-labelledby="home-experiences-heading"
      className="border-b border-[#30332B] bg-[#10110F] py-20 sm:py-24 lg:py-28"
    >
      <Container>
        <MotionReveal>
          <SectionHeading
            titleId="home-experiences-heading"
            eyebrow="SELECTED WORK & EXPERIENCES"
            title="Ideas deserve to be built."
            description="Moments from the ecosystem, developer summits and technology initiatives Oceba Labs supports."
          />
        </MotionReveal>

        <MotionReveal delay={0.06} className="mt-10 sm:mt-12">
          <EventCarousel items={ORDERED_EXPERIENCE_EVENTS} />
        </MotionReveal>
      </Container>
    </section>
  );
}
