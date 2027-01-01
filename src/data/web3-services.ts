export type Web3ServiceSlug =
  | "blockchain-development"
  | "tokenization-solutions"
  | "web3-product-development"
  | "token-launch-strategy"
  | "web3-marketing-growth"
  | "community-x-growth";

export type Web3ServiceIcon =
  | "blocks"
  | "layers"
  | "cpu"
  | "compass"
  | "trendingUp"
  | "users";

export interface Web3ServiceDetail {
  slug: Web3ServiceSlug;
  code: string;
  eyebrow: string;
  title: string;
  shortDescription: string;
  icon: Web3ServiceIcon;
  heroSummary: string;
  overview: string;
  pillars: string[];
  focusAreas: {
    title: string;
    description: string;
  }[];
  deliverables: string[];
  idealFor: string[];
  seo: {
    title: string;
    description: string;
  };
}

export const WEB3_SERVICES: Web3ServiceDetail[] = [
  {
    slug: "blockchain-development",
    code: "01",
    eyebrow: "PROTOCOL & INFRASTRUCTURE",
    title: "Blockchain Development",
    shortDescription:
      "Smart contracts, decentralized applications, blockchain integrations and infrastructure.",
    icon: "blocks",
    heroSummary:
      "Security-conscious smart contract engineering, protocol integrations, and resilient on-chain infrastructure tailored for production deployments.",
    overview:
      "Reliable decentralized systems require disciplined engineering from protocol logic down to indexing and node connectivity. Oceba Labs architects smart contracts, integration layers, and backend blockchain services designed for predictable execution and clear auditability.",
    pillars: [
      "Smart Contracts",
      "Decentralized Applications",
      "Protocol Integrations",
      "On-Chain Infrastructure",
    ],
    focusAreas: [
      {
        title: "Smart Contract Engineering",
        description:
          "Modular, gas-conscious contract architectures with clean access controls, upgrade boundaries, and thorough automated test coverage.",
      },
      {
        title: "Blockchain Integrations & Bridges",
        description:
          "Seamless connections between Web2 business backends, wallets, RPC providers, indexing pipelines, and decentralized protocols.",
      },
      {
        title: "Decentralized Application Backends",
        description:
          "Event listeners, transaction relayers, state indexers, and off-chain orchestration built for responsive user experiences.",
      },
      {
        title: "Security & Pre-Audit Readiness",
        description:
          "Structured code reviews, static analysis, and threat modeling to prepare smart contract suites before external verification.",
      },
    ],
    deliverables: [
      "Technical protocol and smart contract architecture specification",
      "Modular smart contract suite with comprehensive unit and integration tests",
      "Event indexing, RPC abstraction, and backend integration services",
      "Deployment scripts, documentation, and full codebase handoff",
    ],
    idealFor: [
      "Founders engineering core protocol infrastructure from scratch",
      "Organizations integrating blockchain capabilities into existing platforms",
      "Teams preparing smart contract codebases for security review and launch",
    ],
    seo: {
      title: "Blockchain Development | Web3 Solutions",
      description:
        "Smart contracts, decentralized applications, blockchain integrations, and resilient on-chain infrastructure engineered by Oceba Labs.",
    },
  },
  {
    slug: "tokenization-solutions",
    code: "02",
    eyebrow: "DIGITAL OWNERSHIP & ASSETS",
    title: "Tokenization Solutions",
    shortDescription:
      "Token architecture, asset tokenization and blockchain-powered digital ownership.",
    icon: "layers",
    heroSummary:
      "Structured token architecture and programmable ownership frameworks connecting real-world utility, governance, and digital assets on-chain.",
    overview:
      "Tokenization only succeeds when technical implementation aligns cleanly with real utility, access rules, and lifecycle governance. We design token architectures and issuance systems with clear permissions, transparent mechanics, and dependable smart contract foundations.",
    pillars: [
      "Token Architecture",
      "Asset Tokenization",
      "Digital Ownership",
      "Lifecycle Mechanics",
    ],
    focusAreas: [
      {
        title: "Token Architecture & Standards",
        description:
          "Thoughtful selection and implementation of fungible, semi-fungible, and permissioned token standards matched to your use case.",
      },
      {
        title: "Real-World & Asset Tokenization",
        description:
          "Technical frameworks for representing ownership rights, access credentials, and programmable asset workflows on-chain.",
      },
      {
        title: "Vesting, Custody & Permissions",
        description:
          "Deterministic lockups, role-based issuance rules, treasury controls, and verifiable transfer restrictions where required.",
      },
      {
        title: "Ownership & Verification Portals",
        description:
          "Clean web interfaces allowing holders and administrators to inspect state, verify provenance, and manage token lifecycles.",
      },
    ],
    deliverables: [
      "Token mechanics and technical architecture documentation",
      "Compliant and permissioned token issuance smart contracts",
      "Vesting, distribution, and administrative control modules",
      "Holder verification and management portal interfaces",
    ],
    idealFor: [
      "Businesses exploring blockchain-powered digital ownership or asset workflows",
      "Platforms introducing structured ecosystem utility or loyalty tokens",
      "Teams needing dependable vesting and issuance contract infrastructure",
    ],
    seo: {
      title: "Tokenization Solutions | Web3 Solutions",
      description:
        "Token architecture, asset tokenization, and blockchain-powered digital ownership systems built by Oceba Labs.",
    },
  },
  {
    slug: "web3-product-development",
    code: "03",
    eyebrow: "DAPPS & USER EXPERIENCE",
    title: "Web3 Product Development",
    shortDescription:
      "Design and development of decentralized products, dApps and Web3 platforms.",
    icon: "cpu",
    heroSummary:
      "End-to-end design and engineering of decentralized applications, intuitive onboarding flows, and institutional-grade Web3 platforms.",
    overview:
      "Complex on-chain interactions should never feel intimidating to end users. We bridge protocol engineering and refined product design to build fast, reliable Web3 applications with clear transaction states, responsive interfaces, and approachable onboarding.",
    pillars: [
      "Decentralized Products",
      "dApp Interfaces",
      "Web3 Platforms",
      "Wallet & State UX",
    ],
    focusAreas: [
      {
        title: "dApp Frontend Engineering",
        description:
          "Responsive Next.js and TypeScript web applications built around clean wallet connectivity, state clarity, and resilient error handling.",
      },
      {
        title: "Seamless Onboarding & Transaction Flows",
        description:
          "Human-readable signing states, clear gas and confirmation feedback, and friction-reduced user journeys across devices.",
      },
      {
        title: "Web3 Dashboards & Portals",
        description:
          "Unified operational interfaces for governance, staking, portfolio tracking, contributor portals, and ecosystem tooling.",
      },
      {
        title: "Hybrid Web2 + Web3 Architecture",
        description:
          "Combining fast off-chain caching and familiar user flows with verifiable on-chain settlement where it matters most.",
      },
    ],
    deliverables: [
      "Product UX architecture, user flows, and responsive dark-mode UI system",
      "Production dApp frontend with wallet integration and state management",
      "Real-time transaction status, error recovery, and indexing hooks",
      "Full documentation, deployment configuration, and source ownership",
    ],
    idealFor: [
      "Web3 founders shipping flagship consumer or B2B decentralized applications",
      "Protocols upgrading technical prototypes into polished user-ready products",
      "Hybrid teams uniting traditional SaaS ergonomics with on-chain settlement",
    ],
    seo: {
      title: "Web3 Product Development | Web3 Solutions",
      description:
        "Design and full-stack development of decentralized products, dApps, and Web3 platforms by Oceba Labs.",
    },
  },
  {
    slug: "token-launch-strategy",
    code: "04",
    eyebrow: "LAUNCH READINESS & EXECUTION",
    title: "Token Launch & Strategy",
    shortDescription:
      "Token launch planning, ecosystem strategy, go-to-market execution and launch support.",
    icon: "compass",
    heroSummary:
      "Structured launch planning, technical readiness, and coordinated go-to-market execution for Web3 teams entering public markets.",
    overview:
      "A successful token or protocol launch depends on careful sequencing across smart contract readiness, ecosystem alignment, communication cadence, and day-one user infrastructure. We partner closely with founders to coordinate technical and strategic launch execution.",
    pillars: [
      "Launch Planning",
      "Ecosystem Strategy",
      "Go-to-Market Execution",
      "Launch Operations",
    ],
    focusAreas: [
      {
        title: "Pre-Launch Readiness & Sequencing",
        description:
          "Coordinating technical milestones, staging rehearsals, deployment checklists, and cross-functional launch timelines.",
      },
      {
        title: "Ecosystem & Utility Alignment",
        description:
          "Shaping clear participant incentives, launch narratives, and ecosystem onboarding journeys before day-one announcements.",
      },
      {
        title: "Claims, Portals & Launch Tooling",
        description:
          "Engineering dependable launch landing pages, claim or participation interfaces, and clear technical documentation.",
      },
      {
        title: "Post-Launch Transition Support",
        description:
          "Supporting day-one operational stability, community communication, and transition into sustainable ongoing ecosystem growth.",
      },
    ],
    deliverables: [
      "Phased token launch blueprint and operational readiness checklist",
      "Coordinated go-to-market timeline across product and community channels",
      "Launch web presence, participation portals, and documentation pages",
      "Hands-on technical and strategic support through launch window",
    ],
    idealFor: [
      "Protocol teams preparing for testnet-to-mainnet or token launch milestones",
      "Founders seeking disciplined alignment between engineering and GTM execution",
      "Projects requiring reliable launch portals and structured operational support",
    ],
    seo: {
      title: "Token Launch & Strategy | Web3 Solutions",
      description:
        "Token launch planning, ecosystem strategy, go-to-market execution, and launch support by Oceba Labs.",
    },
  },
  {
    slug: "web3-marketing-growth",
    code: "05",
    eyebrow: "POSITIONING & EXPANSION",
    title: "Web3 Marketing & Growth",
    shortDescription:
      "Strategic marketing, project positioning, campaigns and ecosystem expansion.",
    icon: "trendingUp",
    heroSummary:
      "Sharp narrative positioning, structured ecosystem campaigns, and credible growth frameworks built for decentralized technologies.",
    overview:
      "Standing out in Web3 requires substance over noise. We help blockchain products and protocols articulate clear value propositions, execute disciplined campaigns, and expand across builders, users, and ecosystem collaborators.",
    pillars: [
      "Strategic Marketing",
      "Project Positioning",
      "Campaign Execution",
      "Ecosystem Expansion",
    ],
    focusAreas: [
      {
        title: "Technical Positioning & Messaging",
        description:
          "Translating complex decentralized architecture into clear, credible messaging tailored to developers, users, and institutional partners.",
      },
      {
        title: "Go-to-Market & Product Campaigns",
        description:
          "Coordinated multi-channel campaign rollouts around protocol upgrades, product releases, hackathons, and ecosystem milestones.",
      },
      {
        title: "Content & Narrative Systems",
        description:
          "Long-form technical explainers, launch announcements, and educational content designed to build durable ecosystem trust.",
      },
      {
        title: "Ecosystem & Funnel Alignment",
        description:
          "Connecting campaign touchpoints directly to clear product onboarding flows, documentation, and community hubs.",
      },
    ],
    deliverables: [
      "Core positioning framework, messaging pillars, and narrative playbook",
      "Structured campaign calendar aligned with product and protocol milestones",
      "Campaign creative direction, landing pages, and distribution assets",
      "Iterative growth review and ecosystem expansion recommendations",
    ],
    idealFor: [
      "Infrastructure protocols and dApps seeking clear market differentiation",
      "Web3 teams moving beyond early builders toward broader ecosystem adoption",
      "Founders replacing fragmented promotional efforts with cohesive strategy",
    ],
    seo: {
      title: "Web3 Marketing & Growth | Web3 Solutions",
      description:
        "Strategic Web3 marketing, project positioning, campaign execution, and ecosystem expansion by Oceba Labs.",
    },
  },
  {
    slug: "community-x-growth",
    code: "06",
    eyebrow: "AUDIENCE & ECOSYSTEM ENGAGEMENT",
    title: "Community & X Growth",
    shortDescription:
      "Community building, X/Twitter growth, account management, partnerships and engagement strategies.",
    icon: "users",
    heroSummary:
      "Authentic community infrastructure, disciplined X/Twitter growth, and active ecosystem relationship management for Web3 brands.",
    overview:
      "Strong Web3 ecosystems are sustained by engaged contributors, builders, and informed communities. We manage structured X/Twitter presence, community spaces, partnership outreach, and engagement rhythms that foster real participation.",
    pillars: [
      "Community Building",
      "X / Twitter Growth",
      "Account Management",
      "Partnerships & Engagement",
    ],
    focusAreas: [
      {
        title: "X / Twitter Growth & Account Management",
        description:
          "Consistent editorial cadence, technical thread craftsmanship, founder voice alignment, and active audience interaction on X.",
      },
      {
        title: "Community Architecture & Moderation",
        description:
          "Structured Discord and Telegram channels, contributor onboarding flows, role systems, and healthy community governance norms.",
      },
      {
        title: "Ecosystem Partnerships & Collaborations",
        description:
          "Coordinated outreach, co-marketing spaces, builder AMAs, and mutually aligned ecosystem collaborations.",
      },
      {
        title: "Retention & Engagement Programs",
        description:
          "Thoughtful contributor initiatives, feedback loops, and regular community touchpoints that turn observers into active advocates.",
      },
    ],
    deliverables: [
      "X/Twitter content calendar, thread architecture, and daily account management",
      "Community hub structure, onboarding guidelines, and engagement playbooks",
      "Co-marketing, Spaces, and ecosystem partnership coordination workflows",
      "Regular qualitative insights from community conversations and feedback",
    ],
    idealFor: [
      "Web3 startups building an authoritative daily presence on X/Twitter",
      "Protocols cultivating active Discord and Telegram contributor communities",
      "Ecosystems scaling partnerships and community touchpoints alongside engineering",
    ],
    seo: {
      title: "Community & X Growth | Web3 Solutions",
      description:
        "Community building, X/Twitter growth, account management, partnerships, and engagement strategies by Oceba Labs.",
    },
  },
];

export const WHY_OCEBA_WEB3_PILLARS = [
  {
    number: "01",
    title: "Technical execution",
    description:
      "Disciplined engineering across smart contracts, protocol integrations, and full-stack decentralized applications built for reliability.",
  },
  {
    number: "02",
    title: "Ecosystem understanding",
    description:
      "Practical familiarity with multi-chain tooling, protocol standards, user behavior, and how decentralized ecosystems actually operate.",
  },
  {
    number: "03",
    title: "Community-first thinking",
    description:
      "Recognizing that durable Web3 products depend on trust, clear communication, and engaged contributors—not short-lived hype.",
  },
  {
    number: "04",
    title: "Growth-oriented strategy",
    description:
      "Connecting technical builds directly with positioning, launch planning, and ecosystem expansion so products reach their intended users.",
  },
  {
    number: "05",
    title: "Transparent collaboration",
    description:
      "Clear architectural choices, structured milestones, and direct communication alongside your core founding and engineering team.",
  },
] as const;

export const WEB3_PROCESS_STEPS = [
  {
    step: "01",
    title: "Discover",
    description:
      "Align on protocol goals, user needs, technical constraints, and ecosystem context before designing systems.",
  },
  {
    step: "02",
    title: "Architect",
    description:
      "Define smart contract boundaries, tokenization mechanics, application layers, and strategic launch structure.",
  },
  {
    step: "03",
    title: "Build",
    description:
      "Develop contracts, dApps, and integration infrastructure with rigorous testing and clean documentation.",
  },
  {
    step: "04",
    title: "Launch",
    description:
      "Coordinate deployment checklists, launch portals, messaging, and day-one operational readiness.",
  },
  {
    step: "05",
    title: "Grow",
    description:
      "Expand adoption through strategic Web3 marketing, X/Twitter presence, partnerships, and active community engagement.",
  },
] as const;

export function getWeb3ServiceBySlug(
  slug: string
): Web3ServiceDetail | undefined {
  return WEB3_SERVICES.find((service) => service.slug === slug);
}
