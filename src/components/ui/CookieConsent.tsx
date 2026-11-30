"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Cookie, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const CONSENT_STORAGE_KEY = "oceba_labs_cookie_consent";

export function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if consent has already been given
    try {
      const stored = localStorage.getItem(CONSENT_STORAGE_KEY);
      if (!stored) {
        // Show after a subtle delay (1.2s) so it doesn't jarringly block the hero
        const timer = setTimeout(() => {
          setIsVisible(true);
        }, 1200);
        return () => clearTimeout(timer);
      }
    } catch {
      // LocalStorage access restricted / incognito mode
    }
  }, []);

  const handleAcceptAll = () => {
    try {
      localStorage.setItem(
        CONSENT_STORAGE_KEY,
        JSON.stringify({ essential: true, analytics: true, functional: true, date: new Date().toISOString() })
      );
    } catch {}
    setIsVisible(false);
  };

  const handleDecline = () => {
    try {
      localStorage.setItem(
        CONSENT_STORAGE_KEY,
        JSON.stringify({ essential: true, analytics: false, functional: false, date: new Date().toISOString() })
      );
    } catch {}
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.aside
          role="region"
          aria-label="Cookie consent notice"
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-auto sm:max-w-md rounded-2xl border border-[#30332B] bg-[#10110F]/95 p-5 sm:p-6 shadow-[0_20px_50px_rgba(0,0,0,0.8),0_0_20px_rgba(196,245,92,0.1)] backdrop-blur-xl"
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#30332B] bg-[#20221E] text-[#C4F55C]">
                <Cookie className="h-4 w-4" />
              </span>
              <h3 className="text-sm font-semibold text-[#F5F5F0]">
                Privacy &amp; Cookie Consent
              </h3>
            </div>
            <button
              type="button"
              onClick={handleDecline}
              aria-label="Close cookie banner and use essential only"
              className="text-[#7E8375] hover:text-[#F5F5F0] transition-colors p-1"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Description */}
          <p className="mt-3 text-xs leading-relaxed text-[#A4A99B]">
            Oceba Labs uses strictly necessary technical cookies to operate our
            platform and privacy-preserving telemetry to measure client inquiry
            funnels. No unconsented third-party ad profiling is performed.
          </p>

          {/* Actions */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#30332B]">
            <Link
              href="/cookies"
              className="text-[11px] font-mono uppercase tracking-wider text-[#A4A99B] hover:text-[#C4F55C] transition-colors underline decoration-[#30332B] underline-offset-4"
            >
              Cookie Policy &rarr;
            </Link>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleDecline}
                className="rounded-lg border border-[#30332B] bg-[#20221E] px-3 py-1.5 text-xs font-medium text-[#F5F5F0] transition-colors hover:bg-[#282B25] active:scale-95"
              >
                Essential Only
              </button>
              <button
                type="button"
                onClick={handleAcceptAll}
                className="rounded-lg bg-[#C4F55C] px-3.5 py-1.5 text-xs font-semibold text-[#10110F] transition-all hover:bg-[#D4FF75] active:scale-95 shadow-sm shadow-[#C4F55C]/20"
              >
                Accept All
              </button>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
