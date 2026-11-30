"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";
import { Wordmark } from "@/components/brand/Wordmark";
import { Container } from "@/components/ui/Container";
import { ShieldCheck, Clock, ArrowUpRight } from "lucide-react";

export function Footer() {
  const [utcTime, setUtcTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setUtcTime(now.toUTCString().slice(17, 25) + " UTC");
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="border-t border-[#30332B] bg-[#10110F]">
      <Container className="py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          {/* Brand Summary */}
          <div className="md:col-span-4 space-y-4">
            <Wordmark href="/" />
            <p className="max-w-sm text-sm leading-relaxed text-[#A4A99B]">
              {SITE_CONFIG.positioning}
            </p>

            {/* Live Operational Status & UTC Clock */}
            <div className="rounded-xl border border-[#30332B] bg-[#161814] p-3 space-y-1.5 font-mono text-xs max-w-xs">
              <div className="flex items-center justify-between text-[#C4F55C]">
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#C4F55C] animate-pulse" />
                  Systems Operational
                </span>
                <span className="text-[#A4A99B] text-[11px]">99.98% SLA</span>
              </div>
              <div className="flex items-center gap-1.5 text-[11px] text-[#7E8375]">
                <Clock className="h-3 w-3 text-[#A4A99B]" />
                <span>Global Desk: {utcTime || "Synchronizing..."}</span>
              </div>
            </div>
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
              Governance
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/terms"
                  className="text-[#A4A99B] transition-colors hover:text-[#C4F55C]"
                >
                  Terms &amp; MSA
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
              Initiate
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#A4A99B]">
              <li>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1 text-[#F5F5F0] underline decoration-[#30332B] underline-offset-4 transition-colors hover:text-[#C4F55C] hover:decoration-[#C4F55C]"
                >
                  <span>Start an inquiry</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#C4F55C]" />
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

        {/* Bottom Bar with Corporate Guarantees */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#30332B] pt-8 text-xs text-[#7E8375] sm:flex-row sm:items-center">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-[#C4F55C]" />
            <p>© 2026 {SITE_CONFIG.name}. Master Services Agreement Protected.</p>
          </div>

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
              Terms &amp; MSA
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
