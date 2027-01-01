import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  Cpu,
  Code2,
  TrendingUp,
  Palette,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MotionReveal } from "@/components/motion/MotionReveal";
import { CTASection } from "@/components/sections/CTASection";
import {
  WEB2_SERVICES,
  WEB2_PROCESS_STEPS,
  getWeb2ServiceBySlug,
  type Web2ServiceIcon,
} from "@/data/web2-services";

const ICON_MAP: Record<Web2ServiceIcon, typeof Cpu> = {
  cpu: Cpu,
  code: Code2,
  trendingUp: TrendingUp,
  palette: Palette,
};

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return WEB2_SERVICES.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getWeb2ServiceBySlug(slug);

  if (!service) {
    return {
      title: "Service Not Found",
    };
  }

  return {
    title: service.seo.title,
    description: service.seo.description,
    alternates: {
      canonical: `/web2/${service.slug}`,
    },
    openGraph: {
      title: `${service.title} | Oceba Labs`,
      description: service.seo.description,
      url: `/web2/${service.slug}`,
      type: "website",
    },
  };
}

export default async function Web2ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = getWeb2ServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const ServiceIcon = ICON_MAP[service.icon] || Cpu;
  const otherServices = WEB2_SERVICES.filter((item) => item.slug !== service.slug);

  return (
    <>
      {/* Hero Section */}
      <section
        aria-labelledby="service-detail-heading"
        className="relative overflow-hidden border-b border-[#30332B] bg-[#10110F] py-16 sm:py-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 right-[-8%] h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(196,245,92,0.12)_0%,transparent_70%)] blur-2xl"
        />

        <Container className="relative z-10">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#7E8375]">
              <li>
                <Link
                  href="/"
                  className="transition-colors hover:text-[#F5F5F0]"
                >
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li>
                <Link
                  href="/web2"
                  className="transition-colors hover:text-[#F5F5F0]"
                >
                  Web2 Solutions
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li aria-current="page" className="text-[#C4F55C]">
                {service.title}
              </li>
            </ol>
          </nav>

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#30332B] bg-[#20221E] px-3.5 py-1.5">
              <ServiceIcon className="h-3.5 w-3.5 text-[#C4F55C]" aria-hidden="true" />
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#C4F55C]">
                {service.code} · {service.eyebrow}
              </span>
            </div>

            <h1
              id="service-detail-heading"
              className="mt-6 text-3xl font-medium tracking-[-0.03em] leading-[1.1] text-[#F5F5F0] sm:text-5xl"
            >
              {service.title}
            </h1>

            <p className="mt-5 text-base leading-[1.7] text-[#A4A99B] sm:text-lg">
              {service.heroSummary}
            </p>

            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <Button
                href={`/contact?division=web2&service=${service.slug}`}
                variant="primary"
                size="lg"
                iconRight={<ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
              >
                Discuss Your Project
              </Button>
              <Button
                href="/web2#services"
                variant="outline"
                size="lg"
                iconLeft={<ArrowLeft className="h-4 w-4" aria-hidden="true" />}
              >
                All Web2 Services
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* Overview & Key Focus Areas */}
      <section className="border-b border-[#30332B] bg-[#10110F] py-16 sm:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <MotionReveal>
                <SectionHeading
                  eyebrow="CAPABILITY OVERVIEW"
                  title="Built around operational clarity and real outcomes."
                  description={service.overview}
                />

                <div className="mt-8 rounded-2xl border border-[#30332B] bg-[#20221E] p-6">
                  <h2 className="font-mono text-xs uppercase tracking-[0.15em] text-[#C4F55C]">
                    Well Suited For
                  </h2>
                  <ul className="mt-4 space-y-3 text-sm text-[#A4A99B]">
                    {service.idealFor.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#C4F55C]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </MotionReveal>
            </div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {service.focusAreas.map((area, index) => (
                  <MotionReveal key={area.title} delay={index * 0.05}>
                    <div className="h-full rounded-2xl border border-[#30332B] bg-[#20221E] p-6 transition-colors duration-200 hover:border-[#C4F55C]/50">
                      <span className="font-mono text-xs text-[#C4F55C]">
                        0{index + 1}
                      </span>
                      <h3 className="mt-3 text-lg font-medium tracking-tight text-[#F5F5F0]">
                        {area.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-[1.68] text-[#A4A99B]">
                        {area.description}
                      </p>
                    </div>
                  </MotionReveal>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Deliverables, Outcomes & Delivery Alignment */}
      <section className="border-b border-[#30332B] bg-[#10110F] py-16 sm:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <MotionReveal>
              <div className="h-full rounded-2xl border border-[#30332B] bg-[#20221E] p-7 sm:p-8">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#C4F55C]">
                  TYPICAL DELIVERABLES
                </p>
                <h2 className="mt-3 text-2xl font-medium tracking-tight text-[#F5F5F0]">
                  What you receive
                </h2>
                <ul className="mt-6 space-y-3.5 text-sm text-[#A4A99B]">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#C4F55C]"
                        aria-hidden="true"
                      />
                      <span className="text-[#F5F5F0]/90">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </MotionReveal>

            <MotionReveal delay={0.08}>
              <div className="h-full rounded-2xl border border-[#30332B] bg-[#20221E] p-7 sm:p-8">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#C4F55C]">
                  EXPECTED IMPACT
                </p>
                <h2 className="mt-3 text-2xl font-medium tracking-tight text-[#F5F5F0]">
                  How it helps your team
                </h2>
                <ul className="mt-6 space-y-3.5 text-sm text-[#A4A99B]">
                  {service.outcomes.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C4F55C]"
                      />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 border-t border-[#30332B] pt-5">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#7E8375]">
                    Delivery Cadence
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#A4A99B]">
                    Delivered through our five-stage workflow:{" "}
                    {WEB2_PROCESS_STEPS.map((s) => s.title).join(" → ")}.
                  </p>
                </div>
              </div>
            </MotionReveal>
          </div>
        </Container>
      </section>

      {/* Explore Other Web2 Services */}
      <section className="border-b border-[#30332B] bg-[#10110F] py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="MORE WEB2 SOLUTIONS"
            title="Explore complementary services"
          />

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {otherServices.map((item) => {
              const Icon = ICON_MAP[item.icon] || Cpu;
              return (
                <Link
                  key={item.slug}
                  href={`/web2/${item.slug}`}
                  className="group flex flex-col justify-between rounded-2xl border border-[#30332B] bg-[#20221E] p-6 transition-all duration-200 hover:border-[#C4F55C]/60 hover:bg-[#242722]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#30332B] bg-[#10110F] text-[#C4F55C]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-xs text-[#7E8375]">
                        {item.code}
                      </span>
                    </div>
                    <h3 className="mt-5 text-lg font-medium tracking-tight text-[#F5F5F0]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#A4A99B]">
                      {item.shortDescription}
                    </p>
                  </div>

                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-[#C4F55C]">
                    <span>View details</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Final CTA */}
      <CTASection
        title="Have a business challenge in mind?"
        description="Let's explore how the right technology can help you move forward."
        primaryLabel="Start a Conversation"
        primaryHref={`/contact?division=web2&service=${service.slug}`}
        secondaryLabel=""
        secondaryHref=""
        showEyebrow={false}
        showCommitments={false}
        showNote={false}
      />
    </>
  );
}
