import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { HeroSection } from "@/components/sections/HeroSection";
import {
  FileText,
  ShieldAlert,
  Coins,
  CheckCircle2,
  Lock,
  Scale,
  Code2,
  Building2,
  ArrowRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Terms and Conditions | Master Services Agreement",
  description:
    "Review Oceba Labs Terms of Service and Master Services Agreement. Comprehensive contractual terms for Web2 engineering, custom software, and Web3 decentralized infrastructure.",
};

export default function TermsPage() {
  return (
    <>
      <HeroSection
        variant="page"
        eyebrow="CONTRACTUAL GOVERNANCE"
        title="Terms &amp; Conditions"
        description="Master Services Agreement (MSA) and enterprise contractual provisions governing Web2 software engineering, custom application delivery, and Web3 decentralized infrastructure engagements."
      />

      <section className="py-16 sm:py-24 bg-[#10110F]">
        <Container>
          <div className="max-w-4xl mx-auto space-y-12">
            {/* Executive Summary Card */}
            <div className="rounded-2xl border border-[#30332B] bg-[#20221E] p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-3 text-[#C4F55C]">
                <Scale className="h-5 w-5" />
                <span className="font-mono text-xs uppercase tracking-wider">
                  Master Services Agreement · Version 2.4 · Effective November 2026
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-medium text-[#F5F5F0]">
                Client Onboarding &amp; Execution Framework
              </h2>
              <p className="text-sm leading-relaxed text-[#A4A99B]">
                These Terms and Conditions (“Agreement”) constitute the standard
                Master Services Agreement between Oceba Labs Inc. (“Oceba Labs”,
                “Company”, “we”, “our”) and the corporate entity or individual
                contracting for engineering services (“Client”, “you”). By executing
                a Statement of Work (SOW), issuing a purchase order, or remitting
                milestone payments, you agree to be bound by the terms detailed
                herein.
              </p>
            </div>

            {/* Quick Navigation Summary */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {[
                { title: "1. Scope & SOWs", desc: "Agile sprints, deliverables, change control" },
                { title: "2. IP & Code Ownership", desc: "100% custom code assignment upon payment" },
                { title: "3. Milestone Payments", desc: "USD/EUR wire and USDC/USDT settlements" },
                { title: "4. Acceptance Testing", desc: "14-day verifiable validation window" },
                { title: "5. Web3 Disclosures", desc: "Smart contract, gas & consensus limits" },
                { title: "6. Mutual NDA & IP", desc: "Strict confidentiality and security standards" },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-[#30332B] bg-[#161814] p-4 space-y-1"
                >
                  <div className="font-mono text-xs text-[#C4F55C]">{item.title}</div>
                  <p className="text-xs text-[#A4A99B]">{item.desc}</p>
                </div>
              ))}
            </div>

            {/* Section 1 */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-[#C4F55C]">
                <FileText className="h-4 w-4" />
                <span className="font-mono text-xs uppercase tracking-widest">Section 01</span>
              </div>
              <h3 className="text-2xl font-medium text-[#F5F5F0]">
                1. Engagement Structure &amp; Statements of Work (SOW)
              </h3>
              <p className="text-sm leading-relaxed text-[#A4A99B]">
                All engineering, advisory, and infrastructure engagements are
                conducted pursuant to individually executed Statements of Work
                (SOWs). Each SOW specifies the project scope, technical
                architecture, sprint deliverables, timelines, milestone fee
                schedules, and acceptance criteria.
              </p>
              <ul className="space-y-2 text-sm text-[#A4A99B] list-disc list-inside">
                <li>
                  <strong className="text-[#F5F5F0]">Change Requests:</strong> Any
                  modification, expansion, or reduction of the technical scope must
                  be documented in a written Change Order signed by authorized
                  representatives of both parties.
                </li>
                <li>
                  <strong className="text-[#F5F5F0]">Sprint Methodology:</strong>{" "}
                  Unless otherwise specified in an SOW, projects are executed in
                  two-week agile sprints with bi-weekly live staging demos and
                  verifiable repository commits.
                </li>
              </ul>
            </div>

            {/* Section 2 */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-[#C4F55C]">
                <Code2 className="h-4 w-4" />
                <span className="font-mono text-xs uppercase tracking-widest">Section 02</span>
              </div>
              <h3 className="text-2xl font-medium text-[#F5F5F0]">
                2. Intellectual Property Rights &amp; Code Ownership
              </h3>
              <p className="text-sm leading-relaxed text-[#A4A99B]">
                Oceba Labs operates under a clear, client-centric intellectual
                property model engineered for enterprise certainty:
              </p>
              <div className="space-y-3">
                <div className="rounded-xl border border-[#30332B] bg-[#20221E]/60 p-4">
                  <h4 className="text-sm font-medium text-[#F5F5F0]">
                    A. Bespoke Deliverables &amp; Custom Code
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-[#A4A99B]">
                    Upon receipt of full and final payment for each completed
                    milestone, Oceba Labs unconditionally assigns to the Client all
                    worldwide right, title, and interest in and to the custom
                    source code, smart contracts, database schemas, and digital
                    assets developed specifically for the Client under that
                    milestone.
                  </p>
                </div>
                <div className="rounded-xl border border-[#30332B] bg-[#20221E]/60 p-4">
                  <h4 className="text-sm font-medium text-[#F5F5F0]">
                    B. Pre-Existing IP &amp; Developer Tooling
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-[#A4A99B]">
                    Oceba Labs retains all rights in its pre-existing core
                    libraries, CLI frameworks, deployment pipelines, and boilerplate
                    scaffolding (“Background Technology”). To the extent Background
                    Technology is incorporated into a Client deliverable, Oceba Labs
                    grants the Client a perpetual, irrevocable, royalty-free,
                    worldwide non-exclusive license to use, modify, and distribute
                    such Background Technology solely in conjunction with the
                    deliverable.
                  </p>
                </div>
              </div>
            </div>

            {/* Section 3 */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-[#C4F55C]">
                <Coins className="h-4 w-4" />
                <span className="font-mono text-xs uppercase tracking-widest">Section 03</span>
              </div>
              <h3 className="text-2xl font-medium text-[#F5F5F0]">
                3. Milestone Compensation &amp; Settlement Rails
              </h3>
              <p className="text-sm leading-relaxed text-[#A4A99B]">
                Oceba Labs supports both traditional enterprise fiat settlement and
                on-chain institutional cryptocurrency settlement:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-xl border border-[#30332B] bg-[#161814] p-5 space-y-2">
                  <h4 className="text-sm font-medium text-[#F5F5F0] flex items-center gap-2">
                    <Building2 className="h-4 w-4 text-[#C4F55C]" />
                    Enterprise Fiat Rails
                  </h4>
                  <p className="text-xs text-[#A4A99B] leading-relaxed">
                    ACH, Fedwire, and SWIFT bank wire transfers in USD or EUR. Net
                    14-day settlement from verified milestone invoice generation.
                  </p>
                </div>
                <div className="rounded-xl border border-[#30332B] bg-[#161814] p-5 space-y-2">
                  <h4 className="text-sm font-medium text-[#F5F5F0] flex items-center gap-2">
                    <Coins className="h-4 w-4 text-[#C4F55C]" />
                    On-Chain Stablecoin Rails
                  </h4>
                  <p className="text-xs text-[#A4A99B] leading-relaxed">
                    USDC or USDT settled across Ethereum Mainnet, Arbitrum One, or
                    Solana. Verified via deterministic on-chain transaction hashes.
                  </p>
                </div>
              </div>
              <p className="text-xs text-[#7E8375]">
                Retainers and milestone deposits must be received prior to sprint
                initiation. Late payments exceeding 14 calendar days may pause active
                sprint execution until accounts are brought current.
              </p>
            </div>

            {/* Section 4 */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-[#C4F55C]">
                <CheckCircle2 className="h-4 w-4" />
                <span className="font-mono text-xs uppercase tracking-widest">Section 04</span>
              </div>
              <h3 className="text-2xl font-medium text-[#F5F5F0]">
                4. Acceptance Testing &amp; Verification Window
              </h3>
              <p className="text-sm leading-relaxed text-[#A4A99B]">
                Upon delivery of a milestone in a staging environment or GitHub
                pull request, the Client has fourteen (14) calendar days
                (“Acceptance Period”) to review and test the deliverables against
                the agreed acceptance criteria specified in the applicable SOW.
              </p>
              <ul className="space-y-2 text-sm text-[#A4A99B] list-disc list-inside">
                <li>
                  If deliverables fail to meet verifiable technical specifications,
                  the Client must provide a written deficiency report detailing
                  reproducible test failures. Oceba Labs will promptly correct such
                  deficiencies at no additional cost.
                </li>
                <li>
                  If no written deficiency notice is submitted within the 14-day
                  Acceptance Period, the deliverables shall be deemed accepted.
                </li>
              </ul>
            </div>

            {/* Section 5 */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-[#C4F55C]">
                <ShieldAlert className="h-4 w-4" />
                <span className="font-mono text-xs uppercase tracking-widest">Section 05</span>
              </div>
              <h3 className="text-2xl font-medium text-[#F5F5F0]">
                5. Web3, Smart Contract &amp; Cryptographic Risk Disclosures
              </h3>
              <div className="rounded-xl border border-[#C4F55C]/30 bg-[#20221E] p-5 space-y-3">
                <p className="text-sm font-medium text-[#F5F5F0]">
                  Essential Risk Disclosures for Blockchain &amp; Decentralized Projects:
                </p>
                <p className="text-xs leading-relaxed text-[#A4A99B]">
                  Decentralized systems, smart contracts, and cryptographic tokens
                  operate on permissionless, public protocols that carry inherent
                  risks outside the direct control of Oceba Labs.
                </p>
                <ul className="space-y-1.5 text-xs text-[#A4A99B] list-disc list-inside">
                  <li>
                    <strong className="text-[#F5F5F0]">Immutability:</strong> Once
                    deployed to a live mainnet, smart contract bytecode cannot be
                    modified unless explicitly engineered with proxy upgrade
                    patterns.
                  </li>
                  <li>
                    <strong className="text-[#F5F5F0]">Protocol Volatility &amp; Gas:</strong>{" "}
                    Network congestion, block confirmation delays, and gas fee
                    fluctuations are governed by third-party miners/validators.
                  </li>
                  <li>
                    <strong className="text-[#F5F5F0]">Third-Party Security Audits:</strong>{" "}
                    While Oceba Labs executes comprehensive unit testing, fuzzing,
                    and static analysis, we mandate that Clients engage an accredited
                    third-party security audit firm prior to committing material
                    Total Value Locked (TVL) or opening public token deposits.
                  </li>
                </ul>
              </div>
            </div>

            {/* Section 6 */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-[#C4F55C]">
                <Lock className="h-4 w-4" />
                <span className="font-mono text-xs uppercase tracking-widest">Section 06</span>
              </div>
              <h3 className="text-2xl font-medium text-[#F5F5F0]">
                6. Mutual Confidentiality &amp; Security Standards
              </h3>
              <p className="text-sm leading-relaxed text-[#A4A99B]">
                Both parties agree that all technical specifications, architecture
                blueprints, proprietary business logic, seed phrases, private keys,
                and business financials shared during the engagement are strictly
                Confidential Information. Neither party shall disclose such
                confidential material to any third party without prior written
                consent.
              </p>
              <p className="text-sm leading-relaxed text-[#A4A99B]">
                Oceba Labs maintains zero-trust infrastructure, hardware key
                isolation, and never retains or logs client cryptographic private
                keys on persistent servers.
              </p>
            </div>

            {/* Section 7 */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-[#C4F55C]">
                <Scale className="h-4 w-4" />
                <span className="font-mono text-xs uppercase tracking-widest">Section 07</span>
              </div>
              <h3 className="text-2xl font-medium text-[#F5F5F0]">
                7. Warranties, Limitation of Liability &amp; Indemnification
              </h3>
              <p className="text-sm leading-relaxed text-[#A4A99B]">
                Oceba Labs warrants that all services will be executed in a
                professional, workmanlike manner in conformity with high industry
                standards. For bespoke Web2 software, Oceba Labs provides a
                ninety (90) day warranty post-deployment to correct any
                non-conformity with the agreed specifications.
              </p>
              <p className="text-sm leading-relaxed text-[#A4A99B]">
                EXCEPT FOR INTENTIONAL MISCONDUCT, NEITHER PARTY SHALL BE LIABLE FOR
                INDIRECT, INCIDENTAL, SPECIAL, OR CONSEQUENTIAL DAMAGES (INCLUDING
                LOSS OF REVENUE, TOKEN VALUATION, OR GAS FEES). OCEBA LABS’ MAXIMUM
                AGGREGATE LIABILITY UNDER ANY SOW SHALL NOT EXCEED THE TOTAL FEES
                PAID BY CLIENT UNDER THAT SPECIFIC SOW IN THE PRECEDING SIX (6)
                MONTHS.
              </p>
            </div>

            {/* Section 8 */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-[#C4F55C]">
                <Building2 className="h-4 w-4" />
                <span className="font-mono text-xs uppercase tracking-widest">Section 08</span>
              </div>
              <h3 className="text-2xl font-medium text-[#F5F5F0]">
                8. Governing Law &amp; Dispute Resolution
              </h3>
              <p className="text-sm leading-relaxed text-[#A4A99B]">
                This Agreement shall be governed by and construed in accordance with
                applicable corporate law without regard to conflict of law
                principles. Any dispute arising out of or in connection with this
                Agreement shall first be submitted to good-faith executive
                mediation. If unresolved within thirty (30) days, the dispute shall
                be resolved through binding arbitration administered in English.
              </p>
            </div>

            {/* Ready to Onboard CTA Box */}
            <div className="rounded-2xl border border-[#30332B] bg-gradient-to-br from-[#20221E] to-[#161814] p-8 space-y-6">
              <div className="space-y-2">
                <span className="font-mono text-xs uppercase tracking-widest text-[#C4F55C]">
                  ENTERPRISE ONBOARDING READY
                </span>
                <h3 className="text-xl sm:text-2xl font-medium text-[#F5F5F0]">
                  Ready to Initiate an Engineering SOW?
                </h3>
                <p className="text-sm text-[#A4A99B] max-w-2xl">
                  Contact our engineering team to review your technical requirements,
                  establish timeline milestones, and execute a formal Statement of
                  Work.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#C4F55C] px-6 py-3 text-sm font-semibold text-[#10110F] transition-all hover:bg-[#b0e844] shadow-lg shadow-[#C4F55C]/15"
                >
                  Initiate Client Inquiry
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/privacy"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#30332B] bg-[#161814] px-6 py-3 text-sm font-medium text-[#F5F5F0] transition-colors hover:border-[#C4F55C]/50 hover:text-[#C4F55C]"
                >
                  Review Privacy Policy
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
