"use client";

import {
  useState,
  useEffect,
  useRef,
  useCallback,
  useMemo,
} from "react";
import Image from "next/image";
import {
  AnimatePresence,
  LayoutGroup,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  type PanInfo,
} from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2, X } from "lucide-react";
import type { EventItem } from "@/config/events";
import { cn } from "@/lib/cn";

interface EventCarouselProps {
  items: EventItem[];
  className?: string;
}

const EASE_OUT = [0.22, 1, 0.36, 1] as const;
const AUTO_SCROLL_PX_PER_SEC = 26;
const DRAG_ACTIVATION_PX = 6;

const lightboxSlideVariants = {
  enter: (direction: number) => ({
    x: direction >= 0 ? 48 : -48,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction >= 0 ? -48 : 48,
    opacity: 0,
  }),
};

function formatIndex(num: number): string {
  return num.toString().padStart(2, "0");
}

export function EventCarousel({ items, className }: EventCarouselProps) {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const total = items.length;

  // Triplicate items in track so continuous wrapping across set boundaries is invisible
  const trackItems = useMemo(
    () =>
      [0, 1, 2].flatMap((copyIndex) =>
        items.map((item, itemIndex) => ({
          item,
          itemIndex,
          copyIndex,
          instanceId: `${copyIndex}-${item.id}`,
        }))
      ),
    [items]
  );

  const viewportRef = useRef<HTMLDivElement>(null);
  const firstCardRef = useRef<HTMLDivElement>(null);
  const secondCardRef = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const metricsRef = useRef({ stepPx: 0, setWidthPx: 0 });
  const animControlsRef = useRef<ReturnType<typeof animate> | null>(null);
  const pointerStateRef = useRef<{
    active: boolean;
    pointerId: number | null;
    startX: number;
    lastX: number;
    startTrackX: number;
    moved: boolean;
    velocityX: number;
    lastTime: number;
  }>({
    active: false,
    pointerId: null,
    startX: 0,
    lastX: 0,
    startTrackX: 0,
    moved: false,
    velocityX: 0,
    lastTime: 0,
  });
  const suppressClickRef = useRef(false);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isStepping, setIsStepping] = useState(false);
  const [isTabHidden, setIsTabHidden] = useState(false);

  // Lightbox state
  const [lightboxState, setLightboxState] = useState<{
    index: number;
    direction: number;
    openedFromInstanceId: string;
  } | null>(null);

  const isLightboxOpen = lightboxState !== null;

  // Normalize x strictly inside [-2 * setWidth, -setWidth) so middle copy is surrounded on both sides
  const normalizeTrackX = useCallback((rawX: number): number => {
    const { setWidthPx } = metricsRef.current;
    if (!setWidthPx) return rawX;
    let wrapped = rawX;
    while (wrapped > -setWidthPx) wrapped -= setWidthPx;
    while (wrapped <= -2 * setWidthPx) wrapped += setWidthPx;
    return wrapped;
  }, []);

  const syncActiveIndexFromX = useCallback(
    (currentX: number) => {
      const { stepPx, setWidthPx } = metricsRef.current;
      if (!stepPx || !setWidthPx || total === 0) return;
      const offsetIntoSet = ((-currentX % setWidthPx) + setWidthPx) % setWidthPx;
      const idx = Math.round(offsetIntoSet / stepPx) % total;
      setActiveIndex(idx);
    },
    [total]
  );

  // Measure card step and single-set width dynamically across breakpoints
  useEffect(() => {
    const measure = () => {
      const first = firstCardRef.current;
      const second = secondCardRef.current;
      if (!first) return;

      const step = second
        ? second.offsetLeft - first.offsetLeft
        : first.offsetWidth + 24;
      if (step <= 0) return;

      const setWidth = step * total;
      const hadZero = metricsRef.current.setWidthPx === 0;
      metricsRef.current = { stepPx: step, setWidthPx: setWidth };

      if (hadZero) {
        x.set(-setWidth);
      } else {
        x.set(normalizeTrackX(x.get()));
      }
      syncActiveIndexFromX(x.get());
    };

    measure();
    const ro = new ResizeObserver(measure);
    if (viewportRef.current) ro.observe(viewportRef.current);
    if (firstCardRef.current) ro.observe(firstCardRef.current);
    return () => ro.disconnect();
  }, [total, normalizeTrackX, syncActiveIndexFromX, x]);

  // Pause auto-scroll when browser tab is inactive
  useEffect(() => {
    if (typeof document === "undefined") return;
    const onVisibility = () => setIsTabHidden(document.hidden);
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  // Slow continuous right-to-left horizontal auto-scroll
  useEffect(() => {
    if (
      shouldReduceMotion ||
      isHovered ||
      isDragging ||
      isStepping ||
      isLightboxOpen ||
      isTabHidden ||
      total <= 1
    ) {
      return;
    }

    let rafId = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTs) / 1000, 0.05);
      lastTs = now;
      const { setWidthPx } = metricsRef.current;
      if (setWidthPx > 0) {
        const nextX = normalizeTrackX(x.get() - AUTO_SCROLL_PX_PER_SEC * dt);
        x.set(nextX);
        syncActiveIndexFromX(nextX);
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [
    shouldReduceMotion,
    isHovered,
    isDragging,
    isStepping,
    isLightboxOpen,
    isTabHidden,
    total,
    normalizeTrackX,
    syncActiveIndexFromX,
    x,
  ]);

  const stepCarousel = useCallback(
    (delta: number) => {
      const { stepPx } = metricsRef.current;
      if (!stepPx || total <= 1) return;

      animControlsRef.current?.stop();
      setIsStepping(true);

      const current = normalizeTrackX(x.get());
      x.set(current);
      const target = current - delta * stepPx;

      animControlsRef.current = animate(x, target, {
        duration: shouldReduceMotion ? 0.01 : 0.62,
        ease: EASE_OUT,
        onUpdate: (latest) => syncActiveIndexFromX(latest),
        onComplete: () => {
          const wrapped = normalizeTrackX(x.get());
          x.set(wrapped);
          syncActiveIndexFromX(wrapped);
          setIsStepping(false);
        },
      });
    },
    [normalizeTrackX, shouldReduceMotion, syncActiveIndexFromX, total, x]
  );

  // Unified mouse drag & touch swipe handling without breaking card click-to-expand
  const handlePointerDown = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if (event.button !== 0 && event.pointerType === "mouse") return;
      animControlsRef.current?.stop();
      setIsStepping(false);
      suppressClickRef.current = false;

      pointerStateRef.current = {
        active: true,
        pointerId: event.pointerId,
        startX: event.clientX,
        lastX: event.clientX,
        startTrackX: normalizeTrackX(x.get()),
        moved: false,
        velocityX: 0,
        lastTime: performance.now(),
      };
      x.set(pointerStateRef.current.startTrackX);
    },
    [normalizeTrackX, x]
  );

  const handlePointerMove = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      const ps = pointerStateRef.current;
      if (!ps.active || ps.pointerId !== event.pointerId) return;

      const dxTotal = event.clientX - ps.startX;
      if (!ps.moved && Math.abs(dxTotal) >= DRAG_ACTIVATION_PX) {
        ps.moved = true;
        suppressClickRef.current = true;
        setIsDragging(true);
        try {
          event.currentTarget.setPointerCapture(event.pointerId);
        } catch {
          // Ignore if pointer capture unavailable
        }
      }

      if (ps.moved) {
        const now = performance.now();
        const dt = Math.max(now - ps.lastTime, 1);
        ps.velocityX = ((event.clientX - ps.lastX) / dt) * 1000;
        ps.lastX = event.clientX;
        ps.lastTime = now;

        const next = normalizeTrackX(ps.startTrackX + dxTotal);
        x.set(next);
        syncActiveIndexFromX(next);
      }
    },
    [normalizeTrackX, syncActiveIndexFromX, x]
  );

  const finishDrag = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      const ps = pointerStateRef.current;
      if (!ps.active || ps.pointerId !== event.pointerId) return;
      const wasMoved = ps.moved;
      const releaseVelocity = ps.velocityX;
      ps.active = false;
      ps.pointerId = null;
      setIsDragging(false);

      if (wasMoved) {
        try {
          if (event.currentTarget.hasPointerCapture(event.pointerId)) {
            event.currentTarget.releasePointerCapture(event.pointerId);
          }
        } catch {
          // Ignore
        }

        // Gentle inertia glide on release
        if (!shouldReduceMotion && Math.abs(releaseVelocity) > 80) {
          setIsStepping(true);
          const momentumDelta = Math.max(-260, Math.min(260, releaseVelocity * 0.16));
          const target = x.get() + momentumDelta;
          animControlsRef.current = animate(x, target, {
            duration: 0.45,
            ease: EASE_OUT,
            onUpdate: (latest) => syncActiveIndexFromX(latest),
            onComplete: () => {
              const wrapped = normalizeTrackX(x.get());
              x.set(wrapped);
              syncActiveIndexFromX(wrapped);
              setIsStepping(false);
            },
          });
        }

        setTimeout(() => {
          suppressClickRef.current = false;
        }, 60);
      }
    },
    [normalizeTrackX, shouldReduceMotion, syncActiveIndexFromX, x]
  );

  const openLightbox = useCallback((index: number, instanceId: string) => {
    if (suppressClickRef.current) return;
    animControlsRef.current?.stop();
    setIsStepping(false);
    setLightboxState({ index, direction: 0, openedFromInstanceId: instanceId });
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxState(null);
  }, []);

  const stepLightbox = useCallback(
    (delta: number) => {
      setLightboxState((prev) => {
        if (!prev || total === 0) return prev;
        const nextIdx = (prev.index + delta + total) % total;
        return {
          ...prev,
          index: nextIdx,
          direction: delta,
        };
      });
    },
    [total]
  );

  // Lock body scroll & wire keyboard navigation when lightbox is open
  useEffect(() => {
    if (!isLightboxOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeLightbox();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        stepLightbox(1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        stepLightbox(-1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isLightboxOpen, closeLightbox, stepLightbox]);

  const handleLightboxDragEnd = useCallback(
    (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
      if (total <= 1) return;
      if (info.offset.x < -45 || info.velocity.x < -300) {
        stepLightbox(1);
      } else if (info.offset.x > 45 || info.velocity.x > 300) {
        stepLightbox(-1);
      }
    },
    [stepLightbox, total]
  );

  if (total === 0) return null;

  const lightboxItem = lightboxState ? items[lightboxState.index] : null;

  // Determine which single track card holds the active layoutId so shared zoom returns cleanly
  const activeLayoutInstanceId = lightboxState
    ? lightboxState.index === items.findIndex((i) =>
        lightboxState.openedFromInstanceId.endsWith(`-${i.id}`)
      )
      ? lightboxState.openedFromInstanceId
      : `1-${items[lightboxState.index].id}`
    : null;

  return (
    <LayoutGroup>
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Selected events and experiences"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={cn("relative", className)}
      >
        {/* Horizontal Multi-Card Viewport: 1 + peek mobile, 2 tablet, 3 desktop */}
        <div
          ref={viewportRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishDrag}
          onPointerCancel={finishDrag}
          className={cn(
            "relative overflow-hidden select-none touch-pan-y",
            isDragging ? "cursor-grabbing" : "cursor-grab"
          )}
        >
          <motion.div
            style={{ x }}
            className="flex items-stretch gap-5 sm:gap-6 will-change-transform"
          >
            {trackItems.map(({ item, itemIndex, instanceId }, idx) => {
              const attachLayoutId = activeLayoutInstanceId === instanceId;

              return (
                <div
                  key={instanceId}
                  ref={
                    idx === 0
                      ? firstCardRef
                      : idx === 1
                        ? secondCardRef
                        : undefined
                  }
                  className="w-[82%] sm:w-[calc((100%-24px)/2)] lg:w-[calc((100%-48px)/3)] shrink-0"
                >
                  <article className="group flex h-full flex-col">
                    {/* Compact Landscape Thumbnail with Shared-Element layoutId */}
                    <button
                      type="button"
                      onClick={() => openLightbox(itemIndex, instanceId)}
                      aria-label={`Expand ${item.name}`}
                      className="relative block aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#30332B] bg-[#161814] text-left transition-colors duration-200 hover:border-[#C4F55C]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4F55C]"
                    >
                      <motion.div
                        layoutId={
                          !shouldReduceMotion && attachLayoutId
                            ? "oceba-event-lightbox-frame"
                            : undefined
                        }
                        transition={{ duration: 0.45, ease: EASE_OUT }}
                        className="absolute inset-0"
                      >
                        <Image
                          src={item.image}
                          alt={`${item.name}${item.location ? ` — ${item.location}` : ""}`}
                          fill
                          draggable={false}
                          priority={idx < 4}
                          sizes="(min-width: 1024px) 360px, (min-width: 640px) 46vw, 82vw"
                          className="pointer-events-none object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                        />
                      </motion.div>

                      {/* Subtle Expand Indicator on Hover */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full border border-[#30332B] bg-[#10110F]/80 text-[#F5F5F0] opacity-0 backdrop-blur-sm transition-all duration-200 group-hover:opacity-100 group-hover:text-[#C4F55C]"
                      >
                        <Maximize2 className="h-3.5 w-3.5" />
                      </span>
                    </button>

                    {/* Concise Event Name & 2-Line Description Directly Below */}
                    <div className="mt-4 flex-1">
                      <h3 className="text-lg font-medium tracking-[-0.02em] text-[#F5F5F0] sm:text-xl">
                        {item.name}
                      </h3>
                      <p
                        title={item.description}
                        className="mt-1.5 line-clamp-2 text-sm font-normal leading-[1.6] text-[#A4A99B]"
                      >
                        {item.description}
                      </p>
                    </div>
                  </article>
                </div>
              );
            })}
          </motion.div>
        </div>

        {/* Minimal Carousel Bar: Indicator + Arrows */}
        <div className="mt-7 flex items-center justify-between border-t border-[#30332B] pt-5">
          <div className="flex items-center gap-4">
            <p
              aria-live="polite"
              className="font-mono text-xs sm:text-sm tracking-[0.12em] tabular-nums"
            >
              <span className="font-medium text-[#C4F55C]">
                {formatIndex(activeIndex + 1)}
              </span>
              <span className="text-[#7E8375]">
                {" / "}
                {formatIndex(total)}
              </span>
            </p>

            <div className="hidden items-center gap-1.5 sm:flex" aria-hidden="true">
              {items.map((item, idx) => (
                <span
                  key={item.id}
                  className={cn(
                    "block h-[2px] rounded-full transition-all duration-300",
                    idx === activeIndex ? "w-6 bg-[#C4F55C]" : "w-2.5 bg-[#30332B]"
                  )}
                />
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => stepCarousel(-1)}
              aria-label="Previous event"
              className="group/btn inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#30332B] bg-[#20221E] text-[#F5F5F0] transition-all duration-200 hover:border-[#C4F55C] hover:text-[#C4F55C] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4F55C]"
            >
              <ArrowLeft
                className="h-4 w-4 transition-transform duration-200 group-hover/btn:-translate-x-0.5"
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={() => stepCarousel(1)}
              aria-label="Next event"
              className="group/btn inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#30332B] bg-[#20221E] text-[#F5F5F0] transition-all duration-200 hover:border-[#C4F55C] hover:text-[#C4F55C] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4F55C]"
            >
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </div>

      {/* Expanded Lightbox Overlay with Shared Zoom & Swipe Navigation */}
      <AnimatePresence>
        {lightboxState && lightboxItem && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={lightboxItem.name}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            onClick={closeLightbox}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#10110F]/92 p-4 sm:p-8 backdrop-blur-md"
          >
            {/* Close Button (Top-Right) */}
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close expanded view"
              className="fixed top-5 right-5 z-[80] inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#30332B] bg-[#20221E] text-[#F5F5F0] transition-all duration-200 hover:border-[#C4F55C] hover:text-[#C4F55C] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4F55C]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            {/* Centered Expanded Stage */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex w-full max-w-5xl flex-col items-center"
            >
              <div className="relative flex w-full items-center justify-center gap-4 sm:gap-6">
                {/* Desktop Left Arrow */}
                <button
                  type="button"
                  onClick={() => stepLightbox(-1)}
                  aria-label="Previous expanded event"
                  className="hidden md:inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#30332B] bg-[#20221E] text-[#F5F5F0] transition-all duration-200 hover:border-[#C4F55C] hover:text-[#C4F55C] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4F55C]"
                >
                  <ArrowLeft className="h-5 w-5" aria-hidden="true" />
                </button>

                {/* Shared-Element Expanded Image Container */}
                <motion.div
                  layoutId={
                    shouldReduceMotion ? undefined : "oceba-event-lightbox-frame"
                  }
                  transition={{ duration: 0.45, ease: EASE_OUT }}
                  className="relative aspect-[16/10] w-full max-w-4xl overflow-hidden rounded-2xl border border-[#30332B] bg-[#161814] shadow-2xl shadow-black/70 select-none touch-pan-y"
                >
                  <AnimatePresence
                    initial={false}
                    custom={lightboxState.direction}
                    mode="popLayout"
                  >
                    <motion.div
                      key={lightboxItem.id}
                      custom={lightboxState.direction}
                      variants={shouldReduceMotion ? undefined : lightboxSlideVariants}
                      initial={shouldReduceMotion ? { opacity: 1 } : "enter"}
                      animate="center"
                      exit={shouldReduceMotion ? { opacity: 0 } : "exit"}
                      transition={{
                        x: { duration: 0.42, ease: EASE_OUT },
                        opacity: { duration: 0.3, ease: "easeOut" },
                      }}
                      drag={total > 1 ? "x" : false}
                      dragConstraints={{ left: 0, right: 0 }}
                      dragElastic={0.18}
                      onDragEnd={handleLightboxDragEnd}
                      className="relative h-full w-full cursor-grab active:cursor-grabbing"
                    >
                      <Image
                        src={lightboxItem.image}
                        alt={`${lightboxItem.name}${lightboxItem.location ? ` — ${lightboxItem.location}` : ""}`}
                        fill
                        draggable={false}
                        priority
                        quality={90}
                        sizes="(min-width: 1024px) 896px, 94vw"
                        className="pointer-events-none object-cover object-center"
                      />
                    </motion.div>
                  </AnimatePresence>
                </motion.div>

                {/* Desktop Right Arrow */}
                <button
                  type="button"
                  onClick={() => stepLightbox(1)}
                  aria-label="Next expanded event"
                  className="hidden md:inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#30332B] bg-[#20221E] text-[#F5F5F0] transition-all duration-200 hover:border-[#C4F55C] hover:text-[#C4F55C] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4F55C]"
                >
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              {/* Event Metadata + Mobile Arrows & Slide Counter */}
              <motion.div
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.08, ease: EASE_OUT }}
                className="mt-6 flex w-full max-w-4xl flex-col justify-between gap-5 sm:flex-row sm:items-end"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                    <h3 className="text-xl font-semibold tracking-[-0.02em] text-[#F5F5F0] sm:text-2xl">
                      {lightboxItem.name}
                    </h3>
                    {lightboxItem.websiteUrl && (
                      <a
                        href={lightboxItem.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-full border border-[#30332B] bg-[#20221E] px-3 py-1 text-xs font-medium text-[#C4F55C] transition-colors hover:border-[#C4F55C]"
                      >
                        <span>Visit Website</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                  <p className="mt-2 max-w-2xl text-sm font-normal leading-[1.7] text-[#A4A99B] sm:text-base">
                    {lightboxItem.description}
                  </p>
                </div>

                {/* Counter & Mobile Side Arrows */}
                <div className="flex shrink-0 items-center justify-between gap-4 sm:justify-end">
                  <p className="font-mono text-xs sm:text-sm tracking-[0.14em] tabular-nums">
                    <span className="font-medium text-[#C4F55C]">
                      {formatIndex(lightboxState.index + 1)}
                    </span>
                    <span className="text-[#7E8375]">
                      {" / "}
                      {formatIndex(total)}
                    </span>
                  </p>

                  <div className="flex items-center gap-2 md:hidden">
                    <button
                      type="button"
                      onClick={() => stepLightbox(-1)}
                      aria-label="Previous expanded event"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#30332B] bg-[#20221E] text-[#F5F5F0] transition-colors hover:border-[#C4F55C] hover:text-[#C4F55C]"
                    >
                      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => stepLightbox(1)}
                      aria-label="Next expanded event"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#30332B] bg-[#20221E] text-[#F5F5F0] transition-colors hover:border-[#C4F55C] hover:text-[#C4F55C]"
                    >
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </LayoutGroup>
  );
}
