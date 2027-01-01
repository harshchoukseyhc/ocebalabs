"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { SITE_CONFIG } from "@/config/site";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileNav({ isOpen, onClose }: MobileNavProps) {
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="mobile-navigation-panel"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-0 top-16 bottom-0 z-40 border-t border-[#30332B] bg-[#10110F]/98 backdrop-blur-lg md:hidden"
        >
          <nav
            aria-label="Primary mobile"
            className="mx-auto flex h-full max-w-6xl flex-col justify-between px-5 py-8"
          >
            <ul className="space-y-1.5">
              {SITE_CONFIG.navItems.map((item) => {
                const isHashLink = item.href.includes("#");
                const isActive =
                  !isHashLink &&
                  (item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href));

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={onClose}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "flex items-center justify-between rounded-lg px-4 py-3.5 text-base font-medium transition-colors",
                        isActive
                          ? "border border-[#30332B] bg-[#20221E] text-[#F5F5F0]"
                          : "text-[#A4A99B] hover:bg-[#20221E] hover:text-[#F5F5F0]"
                      )}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-[#C4F55C]"
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="space-y-4 border-t border-[#30332B] pt-6">
              <p className="text-xs leading-relaxed text-[#A4A99B]">
                {SITE_CONFIG.positioning}
              </p>
              <Button
                href={SITE_CONFIG.primaryCta.href}
                variant="primary"
                size="md"
                onClick={onClose}
                className="w-full"
              >
                {SITE_CONFIG.primaryCta.label}
              </Button>
            </div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
