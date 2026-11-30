import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { HeroSection } from "@/components/sections/HeroSection";
import {
  ShieldCheck,
  Lock,
  EyeOff,
  Server,
  ArrowRight,
  Mail,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy | Enterprise Data Protection",
  description:
    "Review the Oceba Labs Privacy Policy. Learn about our strict zero-ad tracking architecture, GDPR and CCPA compliance, and institutional data encryption standards.",
};

export default function PrivacyPage() {
  return (
    <>
      <HeroSection
        variant="page"
        eyebrow="LEGAL &amp; COMPLIANCE"
        title="Privacy Policy"
        description="Comprehensive enterprise privacy notice detailing data governance, encryption protocols, zero-ad tracking architecture, and compliance under GDPR and CCPA standards."
      />

      <section className="py-16 sm:py-24 bg-[#10110F]">
        <Container>
          <div className="max-w-4xl mx-auto space-y-12">
            {/* Executive Summary */}
            <div className="rounded-2xl border border-[#30332B] bg-[#20221E] p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-3 text-[#C4F55C]">
                <ShieldCheck className="h-5 w-5" />
                <span className="font-mono text-xs uppercase tracking-wider">
                  Global Data Protection Framework · Effective November 2026
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-medium text-[#F5F5F0]">
                Institutional Commitment to Confidentiality &amp; Privacy
              </h2>
              <p className="text-sm leading-relaxed text-[#A4A99B]">
                Oceba Labs Inc. (“Oceba Labs”, “we”, “our”, or “us”) respects the
                confidentiality of our clients, institutional partners, and site
                visitors. This Privacy Policy outlines our data handling practices
                across our engineering portals, client onboarding flows, and digital
                interfaces. We operate on a strict principle of data minimization:
                we collect only what is strictly required to execute high-caliber
                engineering and technical deliverables.
              </p>
            </div>

            {/* Core Privacy Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="rounded-xl border border-[#30332B] bg-[#161814] p-5 space-y-2">
                <div className="flex items-center gap-2 text-[#C4F55C]">
                  <EyeOff className="h-4 w-4" />
                  <span className="font-mono text-xs uppercase font-medium">Zero-Ad Profiling</span>
                </div>
                <p className="text-xs text-[#A4A99B] leading-relaxed">
                  We never sell, monetize, or broker client data, nor do we run
                  cross-site behavioral advertising pixels.
                </p>
              </div>

              <div className="rounded-xl border border-[#30332B] bg-[#161814] p-5 space-y-2">
                <div className="flex items-center gap-2 text-[#C4F55C]">
                  <Lock className="h-4 w-4" />
                  <span className="font-mono text-xs uppercase font-medium">Zero Private Keys</span>
                </div>
                <p className="text-xs text-[#A4A99B] leading-relaxed">
                  We never solicit, store, or log client private keys or mnemonic
                  seed phrases on our infrastructure.
                </p>
              </div>

              <div className="rounded-xl border border-[#30332B] bg-[#161814] p-5 space-y-2">
                <div className="flex items-center gap-2 text-[#C4F55C]">
                  <Server className="h-4 w-4" />
                  <span className="font-mono text-xs uppercase font-medium">End-to-End Encryption</span>
                </div>
                <p className="text-xs text-[#A4A99B] leading-relaxed">
                  TLS 1.3 in transit and AES-256 at rest across all engineering
                  staging environments and communications.
                </p>
              </div>
            </div>

            {/* 1. Controller Information */}
            <div className="space-y-4">
              <h3 className="text-2xl font-medium text-[#F5F5F0]">
                1. Data Controller Information
              </h3>
              <p className="text-sm leading-relaxed text-[#A4A99B]">
                The entity responsible for the processing of your personal data is:
              </p>
              <div className="rounded-xl border border-[#30332B] bg-[#20221E]/60 p-5 space-y-1.5 font-mono text-xs text-[#A4A99B]">
                <p className="text-[#F5F5F0] font-sans font-medium text-sm">
                  Oceba Labs Inc. · Engineering &amp; Infrastructure
                </p>
                <p>Attention: Data Protection &amp; Legal Compliance</p>
                <p>Email: legal@ocebalabs.com / privacy@ocebalabs.com</p>
                <p>Jurisdiction: United States &amp; International Operations</p>
              </div>
            </div>

            {/* 2. Information We Collect */}
            <div className="space-y-4">
              <h3 className="text-2xl font-medium text-[#F5F5F0]">
                2. Information We Collect
              </h3>
              <p className="text-sm leading-relaxed text-[#A4A99B]">
                We categorize the information we collect into the following scopes:
              </p>
              <div className="space-y-3">
                <div className="rounded-xl border border-[#30332B] bg-[#20221E]/70 p-4">
                  <h4 className="text-sm font-medium text-[#F5F5F0]">
                    A. Client Inquiry &amp; Onboarding Data
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-[#A4A99B]">
                    When you submit an engineering inquiry or contract for services,
                    we collect your full name, corporate email address, organization
                    name, project budget, and technical specifications provided in
                    the discovery form.
                  </p>
                </div>
                <div className="rounded-xl border border-[#30332B] bg-[#20221E]/70 p-4">
                  <h4 className="text-sm font-medium text-[#F5F5F0]">
                    B. Cryptographic Public Data (Web3 Engagements)
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-[#A4A99B]">
                    For blockchain and token engineering engagements, we may record
                    public wallet addresses and transaction hashes strictly for
                    milestone settlement verification and contract deployment
                    ownership records. Public blockchain data is immutable and
                    publicly indexed by design.
                  </p>
                </div>
                <div className="rounded-xl border border-[#30332B] bg-[#20221E]/70 p-4">
                  <h4 className="text-sm font-medium text-[#F5F5F0]">
                    C. Technical Telemetry &amp; Log Data
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-[#A4A99B]">
                    To maintain high availability and mitigate DDoS attempts, our
                    edge infrastructure automatically records IP addresses, browser
                    user agents, request timestamps, and referrer headers. These logs
                    are retained for 30 days and purged automatically.
                  </p>
                </div>
              </div>
            </div>

            {/* 3. Lawful Bases */}
            <div className="space-y-4">
              <h3 className="text-2xl font-medium text-[#F5F5F0]">
                3. Lawful Bases for Processing (GDPR Article 6)
              </h3>
              <p className="text-sm leading-relaxed text-[#A4A99B]">
                We process your personal information only under established legal
                authorities:
              </p>
              <ul className="space-y-2 text-sm text-[#A4A99B] list-disc list-inside">
                <li>
                  <strong className="text-[#F5F5F0]">Performance of a Contract:</strong>{" "}
                  Processing required to execute SOWs, deliver bespoke code, and
                  coordinate technical sprint deployments.
                </li>
                <li>
                  <strong className="text-[#F5F5F0]">Legitimate Interests:</strong>{" "}
                  Ensuring endpoint security, mitigating malicious network traffic,
                  and maintaining reliable infrastructure uptime.
                </li>
                <li>
                  <strong className="text-[#F5F5F0]">Explicit Consent:</strong> Where
                  you opt in to technical advisory dispatches or non-essential cookie
                  analytics.
                </li>
              </ul>
            </div>

            {/* 4. Subprocessors */}
            <div className="space-y-4">
              <h3 className="text-2xl font-medium text-[#F5F5F0]">
                4. Trusted Subprocessors &amp; Infrastructure
              </h3>
              <p className="text-sm leading-relaxed text-[#A4A99B]">
                We partner with select institutional vendors who adhere to SOC2 Type
                II and ISO 27001 certifications:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  {
                    name: "Vercel Inc.",
                    purpose: "Edge hosting & serverless runtime",
                    region: "Global Edge Network",
                  },
                  {
                    name: "GitHub Enterprise",
                    purpose: "Private repository code hosting",
                    region: "United States (SOC2)",
                  },
                  {
                    name: "Cloudflare, Inc.",
                    purpose: "DDoS mitigation & DNS routing",
                    region: "Global Anycast Network",
                  },
                ].map((p, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-[#30332B] bg-[#161814] p-4 space-y-1"
                  >
                    <div className="text-sm font-medium text-[#F5F5F0]">{p.name}</div>
                    <p className="text-xs text-[#C4F55C]">{p.purpose}</p>
                    <p className="text-[11px] text-[#7E8375]">{p.region}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 5. Data Subject Rights */}
            <div className="space-y-4">
              <h3 className="text-2xl font-medium text-[#F5F5F0]">
                5. Your Statutory Rights (GDPR &amp; CCPA/CPRA)
              </h3>
              <p className="text-sm leading-relaxed text-[#A4A99B]">
                Regardless of your physical jurisdiction, Oceba Labs extends the
                following rights to all clients and visitors:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#A4A99B]">
                <div className="rounded-lg border border-[#30332B] bg-[#161814] p-3 space-y-1">
                  <span className="font-mono text-[#F5F5F0] font-semibold">Right of Access:</span>
                  <p>Request an encrypted machine-readable copy of any personal data we hold.</p>
                </div>
                <div className="rounded-lg border border-[#30332B] bg-[#161814] p-3 space-y-1">
                  <span className="font-mono text-[#F5F5F0] font-semibold">Right to Erasure:</span>
                  <p>Request complete deletion of your records (subject to statutory tax retention).</p>
                </div>
                <div className="rounded-lg border border-[#30332B] bg-[#161814] p-3 space-y-1">
                  <span className="font-mono text-[#F5F5F0] font-semibold">Right to Rectification:</span>
                  <p>Update or correct outdated or incomplete business contact information.</p>
                </div>
                <div className="rounded-lg border border-[#30332B] bg-[#161814] p-3 space-y-1">
                  <span className="font-mono text-[#F5F5F0] font-semibold">Non-Discrimination:</span>
                  <p>We never degrade services or impose penalties for exercising privacy rights.</p>
                </div>
              </div>
            </div>

            {/* 6. Contact & DPO */}
            <div className="rounded-2xl border border-[#30332B] bg-gradient-to-br from-[#20221E] to-[#161814] p-8 space-y-6">
              <div className="space-y-2">
                <span className="font-mono text-xs uppercase tracking-widest text-[#C4F55C]">
                  PRIVACY INQUIRIES &amp; DPO
                </span>
                <h3 className="text-xl sm:text-2xl font-medium text-[#F5F5F0]">
                  Exercising Your Data Rights
                </h3>
                <p className="text-sm text-[#A4A99B] max-w-2xl">
                  To submit a formal data deletion, access, or portability request,
                  please contact our compliance desk. We respond to all verified
                  requests within 30 days.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <a
                  href="mailto:privacy@ocebalabs.com"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#C4F55C] px-6 py-3 text-sm font-semibold text-[#10110F] transition-all hover:bg-[#b0e844] shadow-lg shadow-[#C4F55C]/15"
                >
                  <Mail className="h-4 w-4" />
                  Contact Privacy Officer
                </a>
                <Link
                  href="/cookies"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#30332B] bg-[#161814] px-6 py-3 text-sm font-medium text-[#F5F5F0] transition-colors hover:border-[#C4F55C]/50 hover:text-[#C4F55C]"
                >
                  Manage Cookie Settings
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
