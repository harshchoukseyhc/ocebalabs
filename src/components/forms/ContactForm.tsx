"use client";

import { useState, type FormEvent } from "react";
import {
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Cpu,
  Layers,
  Sparkles,
  Clock,
  FileText,
  Copy,
  Check,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

type PracticeType = "web2" | "web3" | "both";
type ScaleType = "pilot" | "production" | "advisory" | "retainer";

interface FormState {
  name: string;
  email: string;
  organization: string;
  division: PracticeType;
  scale: ScaleType;
  scope: string;
}

const SCALE_SPECS: Record<
  ScaleType,
  { label: string; duration: string; team: string }
> = {
  pilot: {
    label: "Focused Pilot",
    duration: "2 to 4 Weeks",
    team: "Lead Architect + 2 Engineers",
  },
  production: {
    label: "Full Production Build",
    duration: "6 to 12 Weeks",
    team: "Full Dedicated Sprint Pod",
  },
  advisory: {
    label: "Technical Advisory & Audit",
    duration: "1 to 3 Weeks",
    team: "Principal Partner Advisory",
  },
  retainer: {
    label: "Retained Systems Partner",
    duration: "Ongoing Sprints",
    team: "Continuous Engineering SLA",
  },
};

interface ContactFormProps {
  className?: string;
  defaultDivision?: PracticeType;
}

export function ContactForm({ className, defaultDivision = "web2" }: ContactFormProps) {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    organization: "",
    division: defaultDivision,
    scale: "production",
    scope: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [ticketId, setTicketId] = useState("");
  const [copiedTicket, setCopiedTicket] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) {
      setError("Please provide your name and work email.");
      return;
    }
    if (!form.email.includes("@")) {
      setError("Please provide a valid work email address.");
      return;
    }
    setError(null);
    const randomTicket = `OL-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    setTicketId(randomTicket);
    setSubmitted(true);
  };

  const handleCopyTicket = () => {
    const text = `Oceba Labs Client Onboarding Ticket: ${ticketId}\nClient: ${form.name} (${form.organization || "Independent"})\nEmail: ${form.email}\nPractice: ${form.division.toUpperCase()}\nScope: ${SCALE_SPECS[form.scale].label} (${SCALE_SPECS[form.scale].duration})\nOverview: ${form.scope || "Pending Discovery Call"}`;
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopiedTicket(true);
      setTimeout(() => setCopiedTicket(false), 2000);
    }
  };

  if (submitted) {
    return (
      <div
        role="status"
        className={cn(
          "rounded-2xl border border-[#C4F55C]/50 bg-gradient-to-br from-[#20221E] via-[#20221E] to-[#161814] p-8 sm:p-10 shadow-2xl space-y-6",
          className
        )}
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-[#30332B]">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-[#C4F55C]/15 border border-[#C4F55C]/30 flex items-center justify-center text-[#C4F55C]">
              <CheckCircle2 className="h-5 w-5" />
            </div>
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-[#C4F55C]">
                Onboarding Initiated · Ref: {ticketId}
              </span>
              <h3 className="text-xl sm:text-2xl font-medium text-[#F5F5F0]">
                Inquiry Dispatch Confirmed
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={handleCopyTicket}
            aria-label="Copy onboarding ticket confirmation"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#30332B] bg-[#10110F] px-3.5 py-1.5 font-mono text-xs text-[#A4A99B] hover:text-[#C4F55C] hover:border-[#C4F55C]/40 transition-colors self-start sm:self-auto"
          >
            {copiedTicket ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#C4F55C]" />
                <span className="text-[#C4F55C]">Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copy Ticket</span>
              </>
            )}
          </button>
        </div>

        <p className="text-sm leading-relaxed text-[#A4A99B]">
          Thank you, <strong className="text-[#F5F5F0]">{form.name}</strong>. Your
          engineering requirements for{" "}
          <strong className="text-[#C4F55C]">
            {form.division === "web2"
              ? "Web2 Intelligent Systems"
              : form.division === "web3"
              ? "Web3 Decentralized Infrastructure"
              : "Integrated Web2 & Web3 Program"}
          </strong>{" "}
          have been scheduled for technical review.
        </p>

        {/* Client Onboarding Next Steps */}
        <div className="rounded-xl border border-[#30332B] bg-[#10110F]/80 p-5 space-y-3 font-mono text-xs">
          <p className="text-[#F5F5F0] uppercase tracking-wider font-semibold flex items-center gap-2">
            <Clock className="h-4 w-4 text-[#C4F55C]" />
            What Happens Next (24-Hour SLA):
          </p>
          <ul className="space-y-2 text-[#A4A99B]">
            <li className="flex items-start gap-2">
              <span className="text-[#C4F55C]">01.</span>
              <span>Our Principal Systems Architect reviews your technical scope.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#C4F55C]">02.</span>
              <span>We dispatch a mutual NDA and calendar link for discovery.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#C4F55C]">03.</span>
              <span>Formal Statement of Work (SOW) &amp; milestone escrow setup.</span>
            </li>
          </ul>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setForm({
                name: "",
                email: "",
                organization: "",
                division: defaultDivision,
                scale: "production",
                scope: "",
              });
              setSubmitted(false);
            }}
          >
            Submit Another Project Inquiry
          </Button>
        </div>
      </div>
    );
  }

  const activeScale = SCALE_SPECS[form.scale];

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={cn(
        "rounded-2xl border border-[#30332B] bg-[#20221E] p-6 sm:p-9 shadow-2xl space-y-7",
        className
      )}
    >
      {/* 1. Practice of Interest Tabs */}
      <div>
        <label className="mb-2.5 block text-xs font-mono uppercase tracking-wider text-[#A4A99B]">
          1. Select Practice Focus <span className="text-[#C4F55C]">*</span>
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {[
            {
              id: "web2" as const,
              label: "Web2 Systems",
              sub: "AI & Custom Software",
              icon: Cpu,
            },
            {
              id: "web3" as const,
              label: "Web3 Protocols",
              sub: "Smart Contracts & dApps",
              icon: Layers,
            },
            {
              id: "both" as const,
              label: "Full Program",
              sub: "Hybrid Web2 + Web3",
              icon: Sparkles,
            },
          ].map((item) => {
            const Icon = item.icon;
            const isSelected = form.division === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setForm({ ...form, division: item.id })}
                className={cn(
                  "flex items-center gap-3 rounded-xl border p-3.5 text-left transition-all duration-200 active:scale-95 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C4F55C]",
                  isSelected
                    ? "border-[#C4F55C] bg-[#161814] shadow-md shadow-[#C4F55C]/10"
                    : "border-[#30332B] bg-[#10110F]/60 hover:border-[#C4F55C]/40 hover:bg-[#161814]"
                )}
              >
                <div
                  className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border",
                    isSelected
                      ? "border-[#C4F55C]/50 bg-[#C4F55C]/15 text-[#C4F55C]"
                      : "border-[#30332B] bg-[#10110F] text-[#7E8375]"
                  )}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <div>
                  <div
                    className={cn(
                      "text-xs font-medium",
                      isSelected ? "text-[#F5F5F0]" : "text-[#A4A99B]"
                    )}
                  >
                    {item.label}
                  </div>
                  <div className="text-[11px] text-[#7E8375]">{item.sub}</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Engagement Scale Pills */}
      <div>
        <div className="flex items-center justify-between mb-2.5">
          <label className="block text-xs font-mono uppercase tracking-wider text-[#A4A99B]">
            2. Engagement Scale
          </label>
          <span className="font-mono text-[11px] text-[#C4F55C]">
            Est: {activeScale.duration}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {(
            [
              { id: "pilot" as const, label: "Pilot" },
              { id: "production" as const, label: "Production" },
              { id: "advisory" as const, label: "Advisory" },
              { id: "retainer" as const, label: "Retainer" },
            ] as const
          ).map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setForm({ ...form, scale: s.id })}
              className={cn(
                "rounded-lg border px-3 py-2 text-xs font-medium transition-all text-center",
                form.scale === s.id
                  ? "border-[#C4F55C] bg-[#C4F55C]/15 text-[#F5F5F0]"
                  : "border-[#30332B] bg-[#10110F] text-[#A4A99B] hover:border-[#C4F55C]/30 hover:text-[#F5F5F0]"
              )}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* 3. Name, Email & Company */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1.5 block text-xs font-medium text-[#F5F5F0]"
          >
            Full Name <span className="text-[#C4F55C]">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Alex Vance"
            className="w-full rounded-lg border border-[#30332B] bg-[#10110F] px-3.5 py-2.5 text-sm text-[#F5F5F0] placeholder:text-[#7E8375] transition-colors focus:border-[#C4F55C] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="mb-1.5 block text-xs font-medium text-[#F5F5F0]"
          >
            Work Email <span className="text-[#C4F55C]">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="alex@enterprise.com"
            className="w-full rounded-lg border border-[#30332B] bg-[#10110F] px-3.5 py-2.5 text-sm text-[#F5F5F0] placeholder:text-[#7E8375] transition-colors focus:border-[#C4F55C] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-org"
            className="mb-1.5 block text-xs font-medium text-[#F5F5F0]"
          >
            Company / Project
          </label>
          <input
            id="contact-org"
            name="organization"
            type="text"
            autoComplete="organization"
            value={form.organization}
            onChange={(e) => setForm({ ...form, organization: e.target.value })}
            placeholder="Oceba Ventures"
            className="w-full rounded-lg border border-[#30332B] bg-[#10110F] px-3.5 py-2.5 text-sm text-[#F5F5F0] placeholder:text-[#7E8375] transition-colors focus:border-[#C4F55C] focus:outline-none"
          />
        </div>
      </div>

      {/* 4. Project Overview */}
      <div>
        <label
          htmlFor="contact-scope"
          className="mb-1.5 block text-xs font-medium text-[#F5F5F0]"
        >
          Project Overview &amp; Deliverable Goals
        </label>
        <textarea
          id="contact-scope"
          name="scope"
          rows={3}
          value={form.scope}
          onChange={(e) => setForm({ ...form, scope: e.target.value })}
          placeholder="Briefly describe your systems objectives, deliverables, or target blockchain networks..."
          className="w-full rounded-lg border border-[#30332B] bg-[#10110F] px-3.5 py-2.5 text-sm text-[#F5F5F0] placeholder:text-[#7E8375] transition-colors focus:border-[#C4F55C] focus:outline-none"
        />
      </div>

      {/* Live Estimation Info Box */}
      <div className="rounded-xl border border-[#30332B] bg-[#10110F]/70 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs">
        <div className="flex items-center gap-2.5 text-[#A4A99B]">
          <ShieldCheck className="h-4 w-4 text-[#C4F55C] shrink-0" />
          <span>
            Team: <strong className="text-[#F5F5F0]">{activeScale.team}</strong>
          </span>
        </div>
        <div className="flex items-center gap-2 text-[#7E8375] font-mono text-[11px]">
          <FileText className="h-3.5 w-3.5 text-[#C4F55C]" />
          <span>Includes Mutual NDA &amp; SOW Scope</span>
        </div>
      </div>

      {error && (
        <p role="alert" className="text-xs font-medium text-rose-400">
          {error}
        </p>
      )}

      {/* Submit Action */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-2">
        <p className="font-mono text-[11px] text-[#7E8375]">
          Under standard Master Services Agreement terms.
        </p>

        <Button
          variant="primary"
          size="md"
          iconRight={<ArrowRight className="h-4 w-4" />}
          className="w-full sm:w-auto shadow-lg shadow-[#C4F55C]/15"
        >
          Dispatch Onboarding Inquiry
        </Button>
      </div>
    </form>
  );
}
