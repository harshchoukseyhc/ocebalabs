"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import Image from "next/image";

interface HeroVideoBackgroundProps {
  videoSrc?: string;
  posterSrc?: string;
  className?: string;
}

function subscribeReducedMotion(callback: () => void) {
  if (typeof window === "undefined" || !window.matchMedia) {
    return () => {};
  }
  const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getReducedMotionSnapshot(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot(): boolean {
  return false;
}

export function HeroVideoBackground({
  videoSrc = "/videos/observe-hero.mp4",
  posterSrc = "/images/ocean-hero.jpg",
  className,
}: HeroVideoBackgroundProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  useEffect(() => {
    const video = videoRef.current;
    if (!video || prefersReducedMotion) return;

    // Smooth ambient speed
    video.playbackRate = 0.5;

    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Handled: poster image remains visible
      });
    }
  }, [prefersReducedMotion]);

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 h-full w-full overflow-hidden select-none pointer-events-none"
    >
      {/* Ocean fallback poster: Prevents black frame before video loads & serves reduced motion */}
      <Image
        src={posterSrc}
        alt="Oceba Labs ocean ambiance"
        fill
        priority
        quality={90}
        sizes="100vw"
        className={`object-cover object-bottom ${className || ""}`}
      />

      {/* Looping ambient background video anchored to bottom where glowing subject resides */}
      {!prefersReducedMotion && (
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={posterSrc}
          className={`absolute inset-0 h-full w-full object-cover object-bottom motion-reduce:hidden ${
            className || ""
          }`}
        >
          <source src={videoSrc} type="video/mp4" />
          <source
            src="https://designerstephen.github.io/public-assets/videos/observe-hero.mp4"
            type="video/mp4"
          />
        </video>
      )}
    </div>
  );
}
