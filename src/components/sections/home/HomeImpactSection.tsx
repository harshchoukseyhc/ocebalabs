"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { MotionReveal } from "@/components/motion/MotionReveal";
import { cn } from "@/lib/cn";

interface MetricItem {
  value: number;
  suffix: string;
  hasComma: boolean;
  label: string;
  formattedDisplay: string;
}

const VERIFIED_METRICS: MetricItem[] = [
  {
    value: 120,
    suffix: "+",
    hasComma: false,
    label: "Events Hosted & Supported",
    formattedDisplay: "120+",
  },
  {
    value: 50000,
    suffix: "+",
    hasComma: true,
    label: "Attendees & Community Reached",
    formattedDisplay: "50,000+",
  },
  {
    value: 30,
    suffix: "+",
    hasComma: false,
    label: "Projects & Partners Supported",
    formattedDisplay: "30+",
  },
  {
    value: 15,
    suffix: "+",
    hasComma: false,
    label: "Countries & Global Ecosystems",
    formattedDisplay: "15+",
  },
];

function easeOutExpo(t: number): number {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
}

function formatWithCommas(num: number): string {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

function AnimatedCounter({
  target,
  suffix,
  hasComma,
  delay = 0,
  shouldAnimate,
  reducedMotion,
}: {
  target: number;
  suffix: string;
  hasComma: boolean;
  delay?: number;
  shouldAnimate: boolean;
  reducedMotion: boolean;
}) {
  const spanRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!shouldAnimate || reducedMotion) return;

    let startTime: number | null = null;
    let animationFrameId: number;
    const duration = 1800;

    const timer = setTimeout(() => {
      const step = (timestamp: number) => {
        if (!startTime) startTime = timestamp;
        const elapsed = timestamp - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const currentVal = Math.floor(easeOutExpo(progress) * target);

        if (spanRef.current) {
          spanRef.current.textContent = hasComma
            ? formatWithCommas(currentVal)
            : currentVal.toString();
        }

        if (progress < 1) {
          animationFrameId = requestAnimationFrame(step);
        } else if (spanRef.current) {
          spanRef.current.textContent = hasComma
            ? formatWithCommas(target)
            : target.toString();
        }
      };

      animationFrameId = requestAnimationFrame(step);
    }, delay);

    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(animationFrameId);
    };
  }, [shouldAnimate, reducedMotion, target, hasComma, delay]);

  return (
    <span className="tabular-nums">
      <span ref={spanRef}>
        {hasComma ? formatWithCommas(target) : target.toString()}
      </span>
      <span>{suffix}</span>
    </span>
  );
}

export function HomeImpactSection({ className }: { className?: string }) {
  const [isInView, setIsInView] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const shouldReduceMotion = Boolean(useReducedMotion());

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      id="impact"
      aria-labelledby="home-impact-heading"
      className={cn(
        "relative overflow-hidden border-b border-[#30332B] bg-gradient-to-b from-[#10110F] via-[#20221E] to-[#10110F] py-24 sm:py-32",
        className
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-[#C4F55C]/8 blur-3xl"
      />

      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Narrative */}
          <div className="lg:col-span-5">
            <MotionReveal>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#C4F55C]">
                GLOBAL REACH &amp; COMMUNITY
              </p>
              <h2
                id="home-impact-heading"
                className="mt-4 text-3xl font-semibold tracking-[-0.03em] leading-[1.1] text-[#F5F5F0] sm:text-4xl lg:text-[3rem]"
              >
                Built around progress. Driven by possibilities.
              </h2>
              <p className="mt-6 max-w-lg text-base font-normal leading-[1.75] text-[#A4A99B] sm:text-lg">
                From technical systems to developer gatherings and ecosystem
                initiatives, we focus on work that turns ambitious ideas into
                real momentum.
              </p>
            </MotionReveal>
          </div>

          {/* Right Animated Verified Metrics Grid */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-2 gap-x-8 gap-y-12 sm:gap-x-12 sm:gap-y-14">
              {VERIFIED_METRICS.map((metric, index) => (
                <MotionReveal key={metric.label} delay={index * 0.06}>
                  <div className="group relative border-l border-[#30332B] pl-5 sm:pl-8">
                    <span
                      aria-hidden="true"
                      className="absolute top-0 left-[-1px] h-7 w-[2px] bg-gradient-to-b from-[#C4F55C] to-transparent"
                    />
                    <p
                      aria-label={`${metric.formattedDisplay} ${metric.label}`}
                      className="text-4xl font-semibold tracking-[-0.03em] leading-none text-[#F5F5F0] transition-colors duration-200 group-hover:text-[#C4F55C] sm:text-5xl lg:text-[3.5rem]"
                    >
                      <AnimatedCounter
                        target={metric.value}
                        suffix={metric.suffix}
                        hasComma={metric.hasComma}
                        delay={index * 160}
                        shouldAnimate={isInView}
                        reducedMotion={shouldReduceMotion}
                      />
                    </p>
                    <p className="mt-3 text-xs font-medium uppercase tracking-[0.14em] leading-snug text-[#A4A99B] sm:text-sm">
                      {metric.label}
                    </p>
                  </div>
                </MotionReveal>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
