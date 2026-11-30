import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";
import { Wordmark } from "@/components/brand/Wordmark";
import { Container } from "@/components/ui/Container";

export function Footer() {
  return (
    <footer className="border-t border-[#30332B] bg-[#10110F]">
      <Container className="py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          {/* Brand Summary */}
          <div className="md:col-span-4">
            <Wordmark href="/" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#A4A99B]">
              {SITE_CONFIG.positioning}
            </p>
            <p className="mt-4 font-mono text-xs uppercase tracking-[0.14em] text-[#7E8375]">
              Web2 Systems · Web3 Infrastructure
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-2">
            <h2 className="font-mono text-xs uppercase tracking-[0.15em] text-[#F5F5F0]">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SITE_CONFIG.navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[#A4A99B] transition-colors hover:text-[#C4F55C]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/contact"
                  className="text-[#A4A99B] transition-colors hover:text-[#C4F55C]"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Divisions */}
          <div className="md:col-span-2">
            <h2 className="font-mono text-xs uppercase tracking-[0.15em] text-[#F5F5F0]">
              Divisions
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/web2"
                  className="text-[#A4A99B] transition-colors hover:text-[#C4F55C]"
                >
                  Web2 Solutions
                </Link>
              </li>
              <li>
                <Link
                  href="/web3"
                  className="text-[#A4A99B] transition-colors hover:text-[#C4F55C]"
                >
                  Web3 Infrastructure
                </Link>
              </li>
              <li>
                <Link
                  href="/projects"
                  className="text-[#A4A99B] transition-colors hover:text-[#C4F55C]"
                >
                  Case Studies
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & Governance */}
          <div className="md:col-span-2">
            <h2 className="font-mono text-xs uppercase tracking-[0.15em] text-[#F5F5F0]">
              Legal
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/terms"
                  className="text-[#A4A99B] transition-colors hover:text-[#C4F55C]"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="text-[#A4A99B] transition-colors hover:text-[#C4F55C]"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/cookies"
                  className="text-[#A4A99B] transition-colors hover:text-[#C4F55C]"
                >
                  Cookie Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect Details */}
          <div className="md:col-span-2">
            <h2 className="font-mono text-xs uppercase tracking-[0.15em] text-[#F5F5F0]">
              Connect
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#A4A99B]">
              <li>
                <Link
                  href="/contact"
                  className="text-[#F5F5F0] underline decoration-[#30332B] underline-offset-4 transition-colors hover:text-[#C4F55C] hover:decoration-[#C4F55C]"
                >
                  Start an inquiry
                </Link>
              </li>
              <li className="font-mono text-xs text-[#7E8375]">
                {SITE_CONFIG.placeholders.email}
              </li>
              <li className="font-mono text-xs text-[#7E8375]">
                {SITE_CONFIG.placeholders.xHandle}
              </li>
              <li className="font-mono text-xs text-[#7E8375]">
                {SITE_CONFIG.placeholders.location}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#30332B] pt-8 text-xs text-[#7E8375] sm:flex-row sm:items-center">
          <p>© 2026 {SITE_CONFIG.name}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/privacy"
              className="transition-colors hover:text-[#C4F55C]"
            >
              Privacy Policy
            </Link>
            <span>·</span>
            <Link
              href="/terms"
              className="transition-colors hover:text-[#C4F55C]"
            >
              Terms &amp; Conditions
            </Link>
            <span>·</span>
            <Link
              href="/cookies"
              className="transition-colors hover:text-[#C4F55C]"
            >
              Cookie Policy
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
