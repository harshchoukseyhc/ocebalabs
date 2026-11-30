import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { HeroSection } from "@/components/sections/HeroSection";
import { ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description:
    "Review the Oceba Labs Cookie Policy. Learn how we use essential, functional, and performance cookies in compliance with GDPR and ePrivacy standards.",
};

const COOKIE_TABLE = [
  {
    name: "oceba_labs_cookie_consent",
    category: "Strictly Necessary",
    provider: "Oceba Labs",
    purpose: "Stores your verified privacy and cookie preference choices.",
    expiry: "1 Year",
  },
  {
    name: "__Host-next-auth.csrf-token",
    category: "Strictly Necessary",
    provider: "Next.js Security",
    purpose: "Mitigates cross-site request forgery attacks on technical inquiry forms.",
    expiry: "Session",
  },
  {
    name: "_cfuvid",
    category: "Security & DDoS",
    provider: "Cloudflare / Vercel Edge",
    purpose: "Rate limiting and DDoS mitigation across decentralized RPC endpoints.",
    expiry: "Session",
  },
  {
    name: "_va_telemetry",
    category: "Performance & Analytics",
    provider: "Vercel Web Analytics",
    purpose: "Anonymized Core Web Vitals and route latency measurement (zero ad profiling).",
    expiry: "24 Hours",
  },
];

export default function CookiesPage() {
  return (
    <>
      <HeroSection
        variant="page"
        eyebrow="LEGAL &amp; COMPLIANCE"
        title="Cookie Policy"
        description="Transparent disclosures regarding how Oceba Labs utilizes technical, functional, and performance cookies across our digital properties in accordance with global data protection standards."
      />

      <section className="py-16 sm:py-24 bg-[#10110F]">
        <Container>
          <div className="max-w-4xl mx-auto space-y-12">
            {/* Executive Summary */}
            <div className="rounded-2xl border border-[#30332B] bg-[#20221E] p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-3 text-[#C4F55C]">
                <ShieldCheck className="h-5 w-5" />
                <span className="font-mono text-xs uppercase tracking-wider">
                  Compliance Summary · Effective November 2026
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-medium text-[#F5F5F0]">
                Our Commitment to Zero-Ad Data Hygiene
              </h2>
              <p className="text-sm leading-relaxed text-[#A4A99B]">
                Oceba Labs does not sell your personal data, nor do we run
                third-party tracking pixels (such as Meta Pixel or Google Ads
                Remarketing) across our technical portfolio. Cookies are used
                strictly to ensure platform security, enforce CSRF protection on
                client onboarding inquiries, and preserve your customized UI
                preferences.
              </p>
            </div>

            {/* What are Cookies */}
            <div className="space-y-4">
              <h3 className="text-2xl font-medium text-[#F5F5F0]">
                1. What Are Cookies and Local Storage?
              </h3>
              <p className="text-sm leading-relaxed text-[#A4A99B]">
                Cookies are small encrypted alphanumeric files deposited on your
                browser or computing hardware when accessing web interfaces. They
                enable servers to identify unique browser sessions, maintain
                authenticated state, and remember interface preferences (such as
                reduced motion or dark mode settings). LocalStorage operates
                similarly without transmitting header data on every HTTP request.
              </p>
            </div>

            {/* Cookie Classification */}
            <div className="space-y-6">
              <h3 className="text-2xl font-medium text-[#F5F5F0]">
                2. Categories of Cookies We Use
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="rounded-xl border border-[#30332B] bg-[#20221E]/70 p-6 space-y-3">
                  <span className="font-mono text-xs text-[#C4F55C] uppercase">
                    Category 01
                  </span>
                  <h4 className="text-base font-medium text-[#F5F5F0]">
                    Strictly Necessary
                  </h4>
                  <p className="text-xs leading-relaxed text-[#A4A99B]">
                    Essential for the security and basic operational functionality
                    of the website. Cannot be disabled without breaking form
                    validation and edge DDoS routing.
                  </p>
                </div>

                <div className="rounded-xl border border-[#30332B] bg-[#20221E]/70 p-6 space-y-3">
                  <span className="font-mono text-xs text-[#C4F55C] uppercase">
                    Category 02
                  </span>
                  <h4 className="text-base font-medium text-[#F5F5F0]">
                    Functional &amp; Motion
                  </h4>
                  <p className="text-xs leading-relaxed text-[#A4A99B]">
                    Stores your accessibility preferences, such as
                    prefers-reduced-motion, interactive 3D deck view states, and
                    locale parameters.
                  </p>
                </div>

                <div className="rounded-xl border border-[#30332B] bg-[#20221E]/70 p-6 space-y-3">
                  <span className="font-mono text-xs text-[#C4F55C] uppercase">
                    Category 03
                  </span>
                  <h4 className="text-base font-medium text-[#F5F5F0]">
                    Performance Telemetry
                  </h4>
                  <p className="text-xs leading-relaxed text-[#A4A99B]">
                    Collects aggregated Core Web Vitals (Largest Contentful Paint,
                    Cumulative Layout Shift) to guarantee sub-second latency across
                    global edges.
                  </p>
                </div>
              </div>
            </div>

            {/* Detailed Table */}
            <div className="space-y-4">
              <h3 className="text-2xl font-medium text-[#F5F5F0]">
                3. Technical Cookie Inventory
              </h3>
              <p className="text-sm text-[#A4A99B]">
                The table below outlines the primary cookies utilized across
                ocebalabs.com:
              </p>

              <div className="overflow-x-auto rounded-xl border border-[#30332B] bg-[#20221E]">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-[#30332B] bg-[#10110F] text-[#F5F5F0] font-mono uppercase tracking-wider">
                    <tr>
                      <th className="py-3 px-4">Cookie Identifier</th>
                      <th className="py-3 px-4">Classification</th>
                      <th className="py-3 px-4">Provider</th>
                      <th className="py-3 px-4">Operational Purpose</th>
                      <th className="py-3 px-4">Duration</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#30332B]/60 text-[#A4A99B]">
                    {COOKIE_TABLE.map((row) => (
                      <tr key={row.name} className="hover:bg-[#282B25]/50 transition-colors">
                        <td className="py-3.5 px-4 font-mono text-[#C4F55C]">
                          {row.name}
                        </td>
                        <td className="py-3.5 px-4">{row.category}</td>
                        <td className="py-3.5 px-4">{row.provider}</td>
                        <td className="py-3.5 px-4 text-[#F5F5F0]/80">{row.purpose}</td>
                        <td className="py-3.5 px-4 font-mono">{row.expiry}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Management & Revocation */}
            <div className="space-y-4">
              <h3 className="text-2xl font-medium text-[#F5F5F0]">
                4. Managing and Revoking Your Consent
              </h3>
              <p className="text-sm leading-relaxed text-[#A4A99B]">
                You can alter or revoke your cookie choices at any time directly
                via your browser configuration or by triggering the interactive
                cookie manager. Most web browsers allow you to block cookies or
                receive an alert before a cookie is placed. Note that disabling
                strictly necessary cookies may disrupt inquiry submission forms
                and responsive security protocols.
              </p>
            </div>

            {/* Contact */}
            <div className="pt-6 border-t border-[#30332B] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs text-[#7E8375]">
              <p>Oceba Labs Legal Department · legal@ocebalabs.com</p>
              <p>Last Modified: November 30, 2026</p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
