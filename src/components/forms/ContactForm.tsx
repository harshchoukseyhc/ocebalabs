"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

interface FormState {
  name: string;
  email: string;
  division: "web2" | "web3" | "both" | "";
  scope: string;
  budgetRange: string;
}

const INITIAL_STATE: FormState = {
  name: "",
  email: "",
  division: "",
  scope: "",
  budgetRange: "",
};

interface ContactFormProps {
  className?: string;
  defaultDivision?: "web2" | "web3" | "both";
}

export function ContactForm({ className, defaultDivision }: ContactFormProps) {
  const [form, setForm] = useState<FormState>({
    ...INITIAL_STATE,
    division: defaultDivision ?? "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) {
      setError("Please provide a name and contact email.");
      return;
    }
    if (!form.email.includes("@")) {
      setError("Please provide a valid email address.");
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div
        role="status"
        className={cn(
          "rounded-xl border border-[#C4F55C]/40 bg-[#20221E] p-8 sm:p-10",
          className
        )}
      >
        <div className="flex items-start gap-4">
          <CheckCircle2
            className="mt-0.5 h-6 w-6 shrink-0 text-[#C4F55C]"
            aria-hidden="true"
          />
          <div>
            <h3 className="text-xl font-medium text-[#F5F5F0]">
              Inquiry recorded (placeholder)
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#A4A99B]">
              Thank you, {form.name}. This foundation form validates input locally;
              live email or CRM delivery will be connected when the Contact page
              backend is configured.
            </p>
            <div className="mt-6">
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setForm(INITIAL_STATE);
                  setSubmitted(false);
                }}
              >
                Send another inquiry
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={cn(
        "rounded-xl border border-[#30332B] bg-[#20221E] p-6 sm:p-8",
        className
      )}
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-2 block text-sm font-medium text-[#F5F5F0]"
          >
            Full name <span className="text-[#C4F55C]">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Your name"
            className="w-full rounded-lg border border-[#30332B] bg-[#10110F] px-3.5 py-2.5 text-sm text-[#F5F5F0] placeholder:text-[#7E8375] transition-colors focus:border-[#C4F55C] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="mb-2 block text-sm font-medium text-[#F5F5F0]"
          >
            Work email <span className="text-[#C4F55C]">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="name@company.com"
            className="w-full rounded-lg border border-[#30332B] bg-[#10110F] px-3.5 py-2.5 text-sm text-[#F5F5F0] placeholder:text-[#7E8375] transition-colors focus:border-[#C4F55C] focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-division"
            className="mb-2 block text-sm font-medium text-[#F5F5F0]"
          >
            Practice of interest
          </label>
          <select
            id="contact-division"
            name="division"
            value={form.division}
            onChange={(e) =>
              setForm({
                ...form,
                division: e.target.value as FormState["division"],
              })
            }
            className="w-full rounded-lg border border-[#30332B] bg-[#10110F] px-3.5 py-2.5 text-sm text-[#F5F5F0] transition-colors focus:border-[#C4F55C] focus:outline-none"
          >
            <option value="">Select a practice area</option>
            <option value="web2">Web2 · AI Automation, Software, Web</option>
            <option value="web3">Web3 · Blockchain, Tokens, Ecosystem</option>
            <option value="both">Integrated Web2 + Web3 Program</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="contact-budget"
            className="mb-2 block text-sm font-medium text-[#F5F5F0]"
          >
            Engagement scale
          </label>
          <select
            id="contact-budget"
            name="budgetRange"
            value={form.budgetRange}
            onChange={(e) => setForm({ ...form, budgetRange: e.target.value })}
            className="w-full rounded-lg border border-[#30332B] bg-[#10110F] px-3.5 py-2.5 text-sm text-[#F5F5F0] transition-colors focus:border-[#C4F55C] focus:outline-none"
          >
            <option value="">Select scope</option>
            <option value="pilot">Focused Pilot · 2 to 4 weeks</option>
            <option value="production">Full Production Build</option>
            <option value="advisory">Technical Advisory &amp; Architecture</option>
            <option value="retainer">Retained Systems Partnership</option>
          </select>
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="contact-scope"
          className="mb-2 block text-sm font-medium text-[#F5F5F0]"
        >
          Project overview
        </label>
        <textarea
          id="contact-scope"
          name="scope"
          rows={4}
          value={form.scope}
          onChange={(e) => setForm({ ...form, scope: e.target.value })}
          placeholder="Briefly describe your objectives, deliverables, and technical requirements..."
          className="w-full rounded-lg border border-[#30332B] bg-[#10110F] px-3.5 py-2.5 text-sm text-[#F5F5F0] placeholder:text-[#7E8375] transition-colors focus:border-[#C4F55C] focus:outline-none"
        />
      </div>

      {error && (
        <p role="alert" className="mt-4 text-sm text-rose-400">
          {error}
        </p>
      )}

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-[#7E8375]">
          Your inquiry is stored locally in this foundation shell.
        </p>
        <Button
          variant="primary"
          size="md"
          iconRight={<ArrowRight className="h-4 w-4" />}
          className="w-full sm:w-auto"
        >
          Submit Inquiry
        </Button>
      </div>
    </form>
  );
}
