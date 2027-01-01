export interface HomePillar {
  number: string;
  key: "web2" | "ai" | "web3";
  tag: string;
  title: string;
  description: string;
  capabilities: string[];
  exploreLabel: string;
  exploreHref: string;
}

export interface HomeApproachPrinciple {
  number: string;
  title: string;
  description: string;
}

export interface HomeCapabilityItem {
  number: string;
  title: string;
  description: string;
  href: string;
  category: string;
}

export interface HomeEcosystemNode {
  key: "WEB2" | "AI" | "WEB3";
  title: string;
  subtitle: string;
  description: string;
  href: string;
}

export const HOME_POSITIONING_IDEAS = [
  {
    number: "01",
    title: "Think Beyond Limits",
    description:
      "Question legacy constraints and architect digital foundations built for new operational scale.",
  },
  {
    number: "02",
    title: "Build With Intelligence",
    description:
      "Combine practical software engineering with AI automation that removes friction from everyday work.",
  },
  {
    number: "03",
    title: "Create Lasting Impact",
    description:
      "Design resilient systems and decentralized infrastructure that continue compounding value over time.",
  },
] as const;

export const HOME_PILLARS: HomePillar[] = [
  {
    number: "01",
    key: "web2",
    tag: "01. Web2 | Digital Foundations",
    title: "Digital Foundations",
    description:
      "Build stronger digital foundations through software, web development, digital experiences and business solutions.",
    capabilities: [
      "Website Development",
      "Custom Software",
      "Digital Marketing",
      "Branding & Creative Solutions",
    ],
    exploreLabel: "Explore Web2 Solutions",
    exploreHref: "/web2",
  },
  {
    number: "02",
    key: "ai",
    tag: "02. AI | Intelligent Systems",
    title: "Intelligent Systems",
    description:
      "Make business operations smarter through AI-powered systems and automation.",
    capabilities: [
      "AI Agents",
      "Workflow Automation",
      "Business Process Automation",
      "Intelligent Business Systems",
    ],
    exploreLabel: "Explore AI & Automation",
    exploreHref: "/web2/ai-business-automation",
  },
  {
    number: "03",
    key: "web3",
    tag: "03. Web3 | Decentralized Infrastructure",
    title: "Decentralized Infrastructure",
    description:
      "Explore new digital possibilities through blockchain technology and decentralized ecosystems.",
    capabilities: [
      "Blockchain Solutions",
      "Tokenization",
      "Web3 Product Development",
      "Product Launch & Growth",
    ],
    exploreLabel: "Explore Web3 Solutions",
    exploreHref: "/web3",
  },
];

export const HOME_WHY_PRINCIPLES: HomeApproachPrinciple[] = [
  {
    number: "01",
    title: "Business First",
    description:
      "Technology should solve real business problems and create measurable value.",
  },
  {
    number: "02",
    title: "Intelligence Driven",
    description:
      "Use AI and automation to make complex processes simpler and smarter.",
  },
  {
    number: "03",
    title: "Built With Purpose",
    description:
      "Create thoughtful, scalable and practical solutions.",
  },
  {
    number: "04",
    title: "Future Focused",
    description:
      "Build with emerging technologies and long-term possibilities in mind.",
  },
];

export const HOME_CAPABILITIES: HomeCapabilityItem[] = [
  {
    number: "01",
    title: "AI & Automation",
    description:
      "Custom AI agents, operational workflows, and process automation tailored to real team operations.",
    href: "/web2/ai-business-automation",
    category: "Intelligent Systems",
  },
  {
    number: "02",
    title: "Software Development",
    description:
      "Maintainable custom software platforms, APIs, and internal tools built around your requirements.",
    href: "/web2/web-software-development",
    category: "Engineering",
  },
  {
    number: "03",
    title: "Web Development",
    description:
      "Fast, responsive websites and web applications crafted for clarity, performance, and conversion.",
    href: "/web2/web-software-development",
    category: "Digital Experience",
  },
  {
    number: "04",
    title: "Digital Marketing",
    description:
      "Technical SEO, organic search architecture, and acquisition strategy aligned with business growth.",
    href: "/web2/digital-marketing-growth",
    category: "Growth",
  },
  {
    number: "05",
    title: "Branding & Design",
    description:
      "Visual identity systems, UI/UX product design, and creative collateral with unified structure.",
    href: "/web2/branding-creative-solutions",
    category: "Identity",
  },
  {
    number: "06",
    title: "Blockchain & Web3",
    description:
      "Smart contracts, tokenization architecture, and decentralized protocol infrastructure.",
    href: "/web3/blockchain-development",
    category: "Web3 Infrastructure",
  },
  {
    number: "07",
    title: "Product Development",
    description:
      "End-to-end decentralized applications, Web3 platforms, and intuitive user interfaces.",
    href: "/web3/web3-product-development",
    category: "Web3 Products",
  },
  {
    number: "08",
    title: "Growth & Community",
    description:
      "Token launch strategy, ecosystem expansion, partnerships, and X/community growth.",
    href: "/web3/community-x-growth",
    category: "Ecosystem",
  },
];

export const HOME_ECOSYSTEM_NODES: HomeEcosystemNode[] = [
  {
    key: "WEB2",
    title: "Web2",
    subtitle: "Digital Foundations",
    description:
      "Software platforms, web applications, digital growth, and visual brand systems.",
    href: "/web2",
  },
  {
    key: "AI",
    title: "AI",
    subtitle: "Intelligent Systems",
    description:
      "Automation pipelines, intelligent agents, and smarter operational workflows.",
    href: "/web2/ai-business-automation",
  },
  {
    key: "WEB3",
    title: "Web3",
    subtitle: "Decentralized Infrastructure",
    description:
      "Blockchain engineering, tokenization solutions, and ecosystem growth.",
    href: "/web3",
  },
];
