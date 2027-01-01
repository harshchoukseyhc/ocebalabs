export type Web2ServiceSlug =
  | "ai-business-automation"
  | "web-software-development"
  | "digital-marketing-growth"
  | "branding-creative-solutions";

export type Web2ServiceIcon = "cpu" | "code" | "trendingUp" | "palette";

export interface Web2ServiceDetail {
  slug: Web2ServiceSlug;
  code: string;
  eyebrow: string;
  title: string;
  shortDescription: string;
  icon: Web2ServiceIcon;
  ctaLabel: string;
  heroSummary: string;
  overview: string;
  focusAreas: {
    title: string;
    description: string;
  }[];
  deliverables: string[];
  outcomes: string[];
  idealFor: string[];
  seo: {
    title: string;
    description: string;
  };
}

export const WEB2_SERVICES: Web2ServiceDetail[] = [
  {
    slug: "ai-business-automation",
    code: "01",
    eyebrow: "AI & WORKFLOW SYSTEMS",
    title: "AI & Business Automation",
    shortDescription:
      "Replace repetitive manual processes with custom AI agents, automated operational pipelines, and reliable system integrations.",
    icon: "cpu",
    ctaLabel: "Explore AI & Automation",
    heroSummary:
      "Practical AI workflows and backend automation connected directly to your internal tools, documents, and customer touchpoints.",
    overview:
      "Manual handoffs, fragmented spreadsheets, and slow operational triage limit how quickly teams can scale. Oceba Labs designs deterministic business automations and carefully scoped AI workflows that integrate seamlessly into your existing software stack.",
    focusAreas: [
      {
        title: "Custom AI Agents & Assistants",
        description:
          "Task-specific assistants connected to approved company knowledge bases for support triage, internal research, and structured drafting.",
      },
      {
        title: "Document & Data Processing",
        description:
          "Automated extraction, validation, and routing across invoices, intake forms, contracts, and operational records.",
      },
      {
        title: "Cross-System Workflow Pipelines",
        description:
          "Event-driven synchronization connecting CRMs, billing tools, ticketing desks, and reporting layers with clean error handling.",
      },
      {
        title: "Human-in-the-Loop Controls",
        description:
          "Clear approval gates, audit logs, and fallback paths so teams keep full oversight over critical business decisions.",
      },
    ],
    deliverables: [
      "Workflow audit and automation architecture blueprint",
      "Custom API connectors and event-driven automation pipelines",
      "Scoped AI retrieval and structured prompt workflows",
      "Logging, monitoring, and permission-aware operational controls",
    ],
    outcomes: [
      "Fewer manual handoffs and copy-paste bottlenecks",
      "Faster, more consistent internal turnaround across teams",
      "Clear operational visibility with documented system behavior",
    ],
    idealFor: [
      "Operations teams managing repetitive multi-tool workflows",
      "Service businesses looking to streamline client intake and onboarding",
      "Growing companies integrating AI into real internal processes",
    ],
    seo: {
      title: "AI & Business Automation | Web2 Solutions",
      description:
        "Custom AI workflows, operational process automation, and system integrations by Oceba Labs to help businesses simplify daily operations.",
    },
  },
  {
    slug: "web-software-development",
    code: "02",
    eyebrow: "ENGINEERING & PLATFORMS",
    title: "Web & Software Development",
    shortDescription:
      "Custom websites, web applications, internal portals, and resilient software systems engineered for clarity, speed, and maintainability.",
    icon: "code",
    ctaLabel: "Explore Web & Software",
    heroSummary:
      "Modern frontend experiences and modular backend software built to handle real business workflows and grow cleanly over time.",
    overview:
      "Off-the-shelf tools often break down when your product experience or internal operations require real customization. We engineer bespoke websites, customer portals, and full-stack software systems with maintainable codebases and clean architectural boundaries.",
    focusAreas: [
      {
        title: "Web Applications & Customer Portals",
        description:
          "Responsive dashboards, client workspaces, booking flows, and SaaS interfaces built with modern React and TypeScript foundations.",
      },
      {
        title: "High-Converting Marketing Websites",
        description:
          "Accessible, fast-loading company and product websites structured for search visibility, clarity, and mobile usability.",
      },
      {
        title: "Custom Backend APIs & Databases",
        description:
          "Well-structured data models, authentication, role-based access control, and third-party API integrations tailored to your domain.",
      },
      {
        title: "Performance & Maintainability",
        description:
          "Clean component architecture, automated type safety, and documentation your internal team can confidently evolve.",
      },
    ],
    deliverables: [
      "Full-stack web application or corporate web platform",
      "Typed API layer, database schema, and role-based access controls",
      "Responsive UI implementation aligned with accessibility standards",
      "Deployment setup, technical documentation, and full source handoff",
    ],
    outcomes: [
      "Cohesive digital experiences across desktop, tablet, and mobile",
      "Dependable software architecture without brittle technical shortcuts",
      "Clean, well-documented codebases built for long-term ownership",
    ],
    idealFor: [
      "Businesses launching customer-facing digital products or portals",
      "Teams replacing legacy spreadsheets or fragmented internal tools",
      "Companies upgrading slow or outdated web presences",
    ],
    seo: {
      title: "Web & Software Development | Web2 Solutions",
      description:
        "Bespoke websites, web applications, and scalable software development engineered by Oceba Labs for modern businesses.",
    },
  },
  {
    slug: "digital-marketing-growth",
    code: "03",
    eyebrow: "VISIBILITY & ACQUISITION",
    title: "Digital Marketing & Growth",
    shortDescription:
      "Technical SEO, organic search architecture, and conversion-focused acquisition systems built to turn attention into qualified pipeline.",
    icon: "trendingUp",
    ctaLabel: "Explore Marketing & Growth",
    heroSummary:
      "Structured organic acquisition, technical SEO foundations, and measurable funnel improvements grounded in real user intent.",
    overview:
      "Great products and services still need consistent visibility among the right buyers. We align technical search engineering, clear messaging funnels, and analytics instrumentation so your digital presence attracts qualified demand sustainably.",
    focusAreas: [
      {
        title: "Technical SEO & Site Architecture",
        description:
          "Semantic HTML hierarchy, structured metadata, crawl optimization, and page-speed improvements built directly into your web stack.",
      },
      {
        title: "Landing Pages & Conversion Funnels",
        description:
          "Focused service pages and inquiry flows designed to reduce friction and guide visitors naturally toward starting a conversation.",
      },
      {
        title: "Content & Organic Positioning",
        description:
          "Clear capability positioning, comparison pages, and educational resources structured around how real decision-makers search.",
      },
      {
        title: "Analytics & Attribution Hygiene",
        description:
          "Clean event tracking and funnel visibility so teams can see which channels and pages drive meaningful conversations.",
      },
    ],
    deliverables: [
      "Technical SEO audit and structured metadata implementation",
      "High-clarity service landing pages and conversion flow design",
      "Search-aligned information architecture and internal linking plan",
      "Clean analytics event specification and reporting framework",
    ],
    outcomes: [
      "Stronger organic discoverability for high-intent searches",
      "Clearer buyer journeys from first visit to inquiry",
      "Consistent alignment between website engineering and marketing",
    ],
    idealFor: [
      "B2B and technology teams building repeatable inbound demand",
      "Companies launching new services or entering competitive categories",
      "Organizations whose current site attracts traffic that rarely converts",
    ],
    seo: {
      title: "Digital Marketing & Growth | Web2 Solutions",
      description:
        "Technical SEO, conversion architecture, and digital growth systems by Oceba Labs for sustainable organic acquisition.",
    },
  },
  {
    slug: "branding-creative-solutions",
    code: "04",
    eyebrow: "IDENTITY & PRODUCT DESIGN",
    title: "Branding & Creative Solutions",
    shortDescription:
      "Cohesive visual identities, UI/UX design systems, and digital creative assets that communicate credibility at every customer touchpoint.",
    icon: "palette",
    ctaLabel: "Explore Branding & Creative",
    heroSummary:
      "Sharp visual systems, interface design, and brand language crafted to make complex technology clear and memorable.",
    overview:
      "How a company presents itself shapes trust before a single conversation begins. We craft visual identity systems, UI component libraries, and launch creative assets that bring consistency across your product, website, and marketing.",
    focusAreas: [
      {
        title: "Brand Identity & Visual Direction",
        description:
          "Typography, color systems, visual language, and positioning guidelines tailored to feel modern, focused, and credible.",
      },
      {
        title: "UI/UX & Product Interface Design",
        description:
          "User flows, wireframes, and high-craft dark or light interfaces designed for clarity, usability, and engineering handoff.",
      },
      {
        title: "Reusable Design Systems",
        description:
          "Consistent tokens, spacing scales, and interactive component specifications that keep products cohesive as teams grow.",
      },
      {
        title: "Launch & Presentation Collateral",
        description:
          "Pitch decks, social graphics, diagrams, and campaign visuals aligned directly with your core digital presence.",
      },
    ],
    deliverables: [
      "Visual identity guidelines (color, typography, layout principles)",
      "Responsive UI/UX design system and component specifications",
      "Key product screens, diagrams, and interactive state definitions",
      "Brand-aligned digital assets ready for web and presentation use",
    ],
    outcomes: [
      "A unified, recognizable visual presence across product and marketing",
      "Faster frontend implementation using clear design tokens and patterns",
      "Stronger first impressions with enterprise and modern digital buyers",
    ],
    idealFor: [
      "Companies refreshing an inconsistent or outdated brand identity",
      "Founders preparing to launch a new software product or platform",
      "Teams bridging visual design directly into modern frontend code",
    ],
    seo: {
      title: "Branding & Creative Solutions | Web2 Solutions",
      description:
        "Brand identity systems, UI/UX product design, and digital creative direction by Oceba Labs.",
    },
  },
];

export const WHY_OCEBA_PILLARS = [
  {
    number: "01",
    title: "Business-focused approach",
    description:
      "Every technical decision starts with your operational goals, customer experience, and commercial priorities rather than technology for its own sake.",
  },
  {
    number: "02",
    title: "Practical technology choices",
    description:
      "We select proven, well-supported frameworks, automation patterns, and infrastructure that fit your team and solve real problems cleanly.",
  },
  {
    number: "03",
    title: "Scalable architecture",
    description:
      "Systems are structured cleanly with modular components, clear data boundaries, and maintainable code that grows alongside your business.",
  },
  {
    number: "04",
    title: "Transparent collaboration",
    description:
      "Clear milestones, regular working previews, and open communication mean you always understand what is being built and why.",
  },
  {
    number: "05",
    title: "Long-term support",
    description:
      "Beyond initial launch, we remain a dependable technical partner for refinements, performance tuning, and evolving capabilities.",
  },
] as const;

export const WEB2_PROCESS_STEPS = [
  {
    step: "01",
    title: "Discover",
    description:
      "Understand your workflows, bottlenecks, customers, and business objectives through focused technical and operational discovery.",
  },
  {
    step: "02",
    title: "Strategize",
    description:
      "Define clear priorities, practical architecture choices, scope milestones, and the right roadmap before writing code.",
  },
  {
    step: "03",
    title: "Design",
    description:
      "Shape intuitive user flows, interface systems, and visual direction tailored to clarity and real-world usability.",
  },
  {
    step: "04",
    title: "Build",
    description:
      "Engineer software, automations, and web experiences with clean code, thorough testing, and transparent progress reviews.",
  },
  {
    step: "05",
    title: "Launch & Improve",
    description:
      "Deploy smoothly into production, validate real-world behavior, and iterate thoughtfully as your business needs evolve.",
  },
] as const;

export function getWeb2ServiceBySlug(
  slug: string
): Web2ServiceDetail | undefined {
  return WEB2_SERVICES.find((service) => service.slug === slug);
}
