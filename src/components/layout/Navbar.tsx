"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { Wordmark } from "@/components/brand/Wordmark";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { MobileNav } from "@/components/layout/MobileNav";
import { cn } from "@/lib/cn";

export function Navbar() {
  const pathname = usePathname();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const mobileOpen = openForPath === pathname;

  const closeMobile = useCallback(() => {
    setOpenForPath(null);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-50 h-16 border-b border-[#30332B] bg-[#10110F]/90 backdrop-blur-md">
        <Container className="flex h-full items-center justify-between gap-6">
          <Wordmark href="/" />

          <nav
            aria-label="Primary"
            className="hidden items-center gap-1 md:flex"
          >
            {SITE_CONFIG.navItems.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "relative rounded-md px-3.5 py-2 text-sm font-medium transition-colors duration-150",
                    isActive
                      ? "text-[#F5F5F0]"
                      : "text-[#A4A99B] hover:text-[#F5F5F0]"
                  )}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-3.5 -bottom-[1px] h-[1.5px] bg-[#C4F55C]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center md:flex">
            <Button
              href={SITE_CONFIG.primaryCta.href}
              variant="primary"
              size="sm"
            >
              {SITE_CONFIG.primaryCta.label}
            </Button>
          </div>

          <button
            type="button"
            onClick={() =>
              setOpenForPath((prev) => (prev === pathname ? null : pathname))
            }
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-panel"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#30332B] bg-[#20221E] text-[#A4A99B] transition-colors hover:border-[#C4F55C]/40 hover:text-[#F5F5F0] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </Container>
      </header>

      <MobileNav isOpen={mobileOpen} onClose={closeMobile} />
    </>
  );
}
