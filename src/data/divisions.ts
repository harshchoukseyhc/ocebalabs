export interface DivisionSummary {
  id: "web2" | "web3";
  badge: string;
  title: string;
  tagline: string;
  description: string;
  capabilities: string[];
  href: string;
  ctaLabel: string;
}

export interface ServiceItem {
  id: string;
  code: string;
  title: string;
  description: string;
  iconName:
    | "cpu"
    | "workflow"
    | "code"
    | "globe"
    | "lineChart"
    | "sparkles"
    | "blocks"
    | "coins"
    | "rocket"
    | "layers"
    | "users"
    | "megaphone";
  placeholderNote?: string;
}

export const DIVISIONS: DivisionSummary[] = [
  {
    id: "web2",
    badge: "WEB2 DIVISION",
    title: "Intelligent Business Systems",
    tagline: "Practical software, AI automation and digital growth engineered for operating efficiency.",
    description:
      "We build practical digital solutions that help businesses operate efficiently, automate workflows and grow online.",
    capabilities: [
      "AI Automation",
      "Business Process Automation",
      "Software Development",
      "Website & Web Application Development",
      "Digital Marketing & SEO",
      "Branding & Creative Services",
    ],
    href: "/web2",
    ctaLabel: "Explore Web2 Solutions",
  },
  {
    id: "web3",
    badge: "WEB3 DIVISION",
    title: "Decentralized Infrastructure & Growth",
    tagline: "Blockchain engineering, tokenization mechanics and ecosystem distribution built to scale.",
    description:
      "We help Web3 teams build products, launch ecosystems and grow through blockchain technology, tokenization and strategic marketing.",
    capabilities: [
      "Blockchain Development",
      "Tokenization",
      "Web3 Product Development",
      "Token Launch Support",
      "X / Twitter Growth",
      "Community Building",
      "Product Launch & Marketing",
    ],
    href: "/web3",
    ctaLabel: "Explore Web3 Services",
  },
];

export const WEB2_SERVICES_SHELL: ServiceItem[] = [
  {
    id: "ai-automation",
    code: "01",
    title: "AI Automation",
    description:
      "Custom AI agents, intelligent document workflows and LLM-assisted operations integrated with your internal business systems.",
    iconName: "cpu",
  },
  {
    id: "business-automation",
    code: "02",
    title: "Business Process Automation",
    description:
      "End-to-end operational pipelines connecting CRMs, billing systems, automated reporting and internal approvals.",
    iconName: "workflow",
  },
  {
    id: "software-development",
    code: "03",
    title: "Software Development",
    description:
      "Full-stack web applications, internal tools and resilient cloud architectures built for long-term scalability.",
    iconName: "code",
  },
  {
    id: "websites",
    code: "04",
    title: "Website & Web Application Development",
    description:
      "Fast, accessible, conversion-focused websites and web platforms engineered with modern frontend standards.",
    iconName: "globe",
  },
  {
    id: "digital-marketing-seo",
    code: "05",
    title: "Digital Marketing & SEO",
    description:
      "Technical search engine optimization, organic acquisition frameworks and targeted digital performance campaigns.",
    iconName: "lineChart",
  },
  {
    id: "creative-services",
    code: "06",
    title: "Branding & Creative Services",
    description:
      "Brand identity systems, product interface design and digital assets aligned with high technical credibility.",
    iconName: "sparkles",
  },
];

export const WEB3_SERVICES_SHELL: ServiceItem[] = [
  {
    id: "blockchain-development",
    code: "01",
    title: "Blockchain Development",
    description:
      "Smart contract architecture, protocol integrations, indexing pipelines and security-first on-chain engineering.",
    iconName: "blocks",
  },
  {
    id: "tokenization",
    code: "02",
    title: "Tokenization",
    description:
      "Token utility modeling, real-world asset representation mechanics and compliant technical implementation.",
    iconName: "coins",
  },
  {
    id: "web3-product-development",
    code: "03",
    title: "Web3 Product Development",
    description:
      "Decentralized applications, wallet onboarding flows, institutional dashboards and hybrid on-chain interfaces.",
    iconName: "layers",
  },
  {
    id: "token-launch-support",
    code: "04",
    title: "Token Launch Support",
    description:
      "Technical launch readiness, deployment coordination, liquidity infrastructure setup and launch operations.",
    iconName: "rocket",
  },
  {
    id: "x-growth-community",
    code: "05",
    title: "X / Twitter Growth",
    description:
      "Structured narrative positioning on X, technical thread campaigns, builder outreach and organic audience growth.",
    iconName: "users",
  },
  {
    id: "community-building",
    code: "06",
    title: "Community Building",
    description:
      "Discord and Telegram governance architecture, contributor onboarding and disciplined ecosystem community operations.",
    iconName: "users",
  },
  {
    id: "product-launch-marketing",
    code: "07",
    title: "Product Launch & Marketing",
    description:
      "Cohesive go-to-market sequencing, ecosystem announcements and structured Web3 user acquisition.",
    iconName: "megaphone",
  },
];


export interface ProjectPlaceholder {
  id: string;
  division: "Web2" | "Web3";
  title: string;
  summary: string;
  tags: string[];
  statusLabel: string;
}

export const PROJECT_PLACEHOLDERS: ProjectPlaceholder[] = [
  {
    id: "placeholder-web2-01",
    division: "Web2",
    title: "[Case Study Slot 01 — Intelligent Automation]",
    summary:
      "Placeholder card reserved for a verified Web2 software or AI automation engagement. Real client context and deliverables will be added in the Projects page build.",
    tags: ["AI Automation", "Software Engineering", "Placeholder"],
    statusLabel: "Case Study Pending",
  },
  {
    id: "placeholder-web3-01",
    division: "Web3",
    title: "[Case Study Slot 02 — Decentralized Product]",
    summary:
      "Placeholder card reserved for a verified Web3 protocol, tokenization, or dApp engagement. Real architecture details will be added in the Projects page build.",
    tags: ["Blockchain", "Web3 Product", "Placeholder"],
    statusLabel: "Case Study Pending",
  },
  {
    id: "placeholder-web2-02",
    division: "Web2",
    title: "[Case Study Slot 03 — Digital Platform & Growth]",
    summary:
      "Placeholder card reserved for a verified Web2 web platform, SEO, or creative system engagement. No unverified client data is displayed.",
    tags: ["Web Platform", "SEO", "Placeholder"],
    statusLabel: "Case Study Pending",
  },
];
