"use client";

import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/cn";

interface MetricItem {
  value: number;
  suffix: string;
  hasComma: boolean;
  label: string;
  formattedDisplay: string;
}

const METRICS: MetricItem[] = [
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
}: {
  target: number;
  suffix: string;
  hasComma: boolean;
  delay?: number;
  shouldAnimate: boolean;
}) {
  const spanRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!shouldAnimate) return;

    let startTime: number | null = null;
    let animationFrameId: number;
    const duration = 2000;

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
  }, [shouldAnimate, target, hasComma, delay]);

  return (
    <span className="tabular-nums">
      <span ref={spanRef}>
        {hasComma ? formatWithCommas(target) : target.toString()}
      </span>
      <span>{suffix}</span>
    </span>
  );
}

export function ImpactMetricsSection({ className }: { className?: string }) {
  const [isInView, setIsInView] = useState(false);
  const ref = useRef<HTMLElement>(null);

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
      aria-labelledby="impact-metrics-heading"
      className={cn(
        "relative overflow-hidden bg-gradient-to-b from-[#10110F] via-[#20221E] to-[#10110F] py-24 sm:py-32 border-y border-[#30332B]",
        className
      )}
    >
      {/* Subtle ambient lime lighting glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-[#C4F55C]/8 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-[#C4F55C]/6 blur-3xl"
      />

      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-center">
          {/* Left Column: Dominant Headline & Supporting Statement */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C4F55C] mb-4">
              COMMUNITY &amp; ECOSYSTEM
            </p>
            <h2
              id="impact-metrics-heading"
              className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-[#F5F5F0] leading-[1.08]"
            >
              Technology is only the beginning.
            </h2>
            <p className="mt-6 text-base sm:text-lg text-[#A4A99B] leading-relaxed max-w-lg">
              From building communities to connecting ecosystems, we turn ideas
              into meaningful progress through technology, collaboration and
              execution.
            </p>
          </div>

          {/* Right Column: Editorial Large Success Metrics Grid */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-2 gap-x-8 gap-y-12 sm:gap-x-12 sm:gap-y-16">
              {METRICS.map((metric, index) => {
                const delayMs = index * 180;
                return (
                  <div
                    key={metric.label}
                    className="relative flex flex-col justify-between border-l border-[#30332B] pl-5 sm:pl-8 group"
                  >
                    {/* Lime highlight accent on top of vertical divider */}
                    <div
                      aria-hidden="true"
                      className="absolute top-0 left-[-1px] h-6 w-[2px] bg-gradient-to-b from-[#C4F55C] to-transparent opacity-80"
                    />

                    <div>
                      <p
                        aria-label={`${metric.formattedDisplay} ${metric.label}`}
                        className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] text-[#F5F5F0] leading-none transition-colors duration-200 group-hover:text-[#C4F55C]"
                      >
                        <AnimatedCounter
                          target={metric.value}
                          suffix={metric.suffix}
                          hasComma={metric.hasComma}
                          delay={delayMs}
                          shouldAnimate={isInView}
                        />
                      </p>
                      <p className="mt-3 font-mono text-xs sm:text-sm uppercase tracking-wider text-[#A4A99B] leading-snug">
                        {metric.label}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
