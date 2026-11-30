"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SELECTED_EVENTS, type EventItem } from "@/config/events";
import { cn } from "@/lib/cn";

export function EventGallerySection({
  events = SELECTED_EVENTS,
  className,
}: {
  events?: EventItem[];
  className?: string;
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  if (!events || events.length === 0) return null;

  const currentEvent = events[currentIndex] || events[0];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? events.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === events.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="events"
      aria-labelledby="events-gallery-heading"
      className={cn(
        "relative py-24 sm:py-32 bg-white text-[#10110F] overflow-hidden",
        className
      )}
    >
      <Container>
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center mb-14 sm:mb-20">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#7E8375] mb-3">
            MAJOR EVENTS
          </p>
          <h2
            id="events-gallery-heading"
            className="text-3xl sm:text-4xl lg:text-[2.5rem] font-medium tracking-tight text-[#10110F] leading-[1.15]"
          >
            Selected Events &amp; Ecosystem
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#55594F] leading-relaxed">
            Moments from the communities, events and ecosystems we work with.
          </p>
        </div>

        {/* Three-Column Editorial Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center min-h-[380px] lg:min-h-[460px]">
          {/* Left Column: Large Event Title */}
          <div className="lg:col-span-3 order-1 flex flex-col justify-center text-center lg:text-left">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentEvent.id}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              >
                <h3 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-[-0.03em] text-[#10110F] leading-[1.12]">
                  {currentEvent.name}
                </h3>
                {currentEvent.location && (
                  <p className="mt-3 font-mono text-xs text-[#7E8375] uppercase tracking-[0.14em]">
                    {currentEvent.location}
                  </p>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Center Column: Large Event Photograph with Overlays */}
          <div className="lg:col-span-6 order-2 relative flex justify-center items-center">
            <div className="relative w-full max-w-md sm:max-w-xl lg:max-w-none aspect-[16/11] sm:aspect-[4/3] overflow-hidden rounded-2xl sm:rounded-3xl bg-[#10110F] shadow-2xl shadow-black/20">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentEvent.id}
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <Image
                    src={currentEvent.image}
                    alt={`${currentEvent.name} stage and attendees`}
                    fill
                    priority
                    sizes="(min-width: 1024px) 50vw, (min-width: 640px) 75vw, 100vw"
                    className="object-cover object-center select-none"
                  />

                  {/* Gradient Scrim for Bottom Text Legibility */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/85 via-black/40 to-transparent pointer-events-none"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Top Action: Visit Website Button */}
              {currentEvent.websiteUrl && (
                <div className="absolute top-4 left-4 sm:top-5 sm:left-5 z-20">
                  <a
                    href={currentEvent.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#10110F]/90 px-3.5 py-1.5 sm:px-4 sm:py-2 text-[11px] sm:text-xs font-semibold tracking-wider uppercase text-[#F5F5F0] hover:text-[#C4F55C] shadow-md backdrop-blur-sm transition-all duration-200 hover:bg-[#10110F] hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10110F]"
                  >
                    <span>Visit Website</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#C4F55C]" aria-hidden="true" />
                  </a>
                </div>
              )}

              {/* Bottom Label: Category Overlay */}
              <div className="absolute bottom-4 left-4 sm:bottom-5 sm:left-5 right-4 sm:right-5 z-20 pointer-events-none">
                <p className="text-xs sm:text-sm font-medium tracking-wide text-white drop-shadow-md">
                  {currentEvent.category}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Category & Description */}
          <div className="lg:col-span-3 order-3 flex flex-col justify-center text-center lg:text-left">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentEvent.id}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              >
                <h4 className="text-base sm:text-lg font-semibold text-[#10110F] tracking-tight">
                  {currentEvent.category}
                </h4>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#55594F]">
                  {currentEvent.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom Navigation Controls & Event Tabs */}
        <div className="mt-12 sm:mt-16 flex items-center justify-between gap-4 sm:gap-8 pt-8 border-t border-slate-200">
          {/* Previous Button */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous event"
            className="h-11 w-11 sm:h-12 sm:w-12 shrink-0 rounded-full border border-slate-200 bg-slate-100 text-[#10110F] hover:bg-[#C4F55C] hover:border-[#C4F55C] flex items-center justify-center transition-all duration-150 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10110F]"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          {/* Horizontal List of Event Names */}
          <div
            role="tablist"
            aria-label="Event selection"
            className="flex flex-1 items-center justify-center gap-4 sm:gap-8 overflow-x-auto py-2 px-2 scrollbar-none"
          >
            {events.map((event, idx) => {
              const isSelected = idx === currentIndex;
              return (
                <button
                  key={event.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setCurrentIndex(idx)}
                  className={cn(
                    "text-xs sm:text-sm transition-all duration-150 whitespace-nowrap outline-none focus-visible:ring-1 focus-visible:ring-[#10110F] rounded px-2 py-1",
                    isSelected
                      ? "font-semibold text-[#10110F] scale-105 border-b-2 border-[#C4F55C]"
                      : "text-slate-400 hover:text-[#10110F]"
                  )}
                >
                  <span className="block max-w-[120px] sm:max-w-[180px] lg:max-w-[240px] truncate">
                    {event.name}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Next Button */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next event"
            className="h-11 w-11 sm:h-12 sm:w-12 shrink-0 rounded-full border border-slate-200 bg-slate-100 text-[#10110F] hover:bg-[#C4F55C] hover:border-[#C4F55C] flex items-center justify-center transition-all duration-150 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10110F]"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </Container>
    </section>
  );
}
