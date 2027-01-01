export type AboutCapabilityIcon = "cpu" | "code" | "trendingUp" | "palette";

export interface AboutMeaningToken {
  segment: string;
  meaning: string;
  detail: string;
}

export interface AboutCharacteristic {
  number: string;
  title: string;
  description: string;
}

export interface AboutCapability {
  number: string;
  title: string;
  description: string;
  capabilities: string[];
  icon: AboutCapabilityIcon;
  href: string;
}

export interface AboutPrinciple {
  number: string;
  title: string;
  tagline: string;
  description: string;
}

export interface AboutEcosystemPillar {
  key: string;
  title: string;
  description: string;
  href: string;
  linkLabel: string;
}

export const ABOUT_STORY_PARAGRAPHS = [
  "Oceba Labs was started with the vision of helping businesses adopt modern technology, automation and decentralized infrastructure.",
  "We believe technology should do more than simply keep businesses running. It should help them operate smarter, solve meaningful challenges and prepare for what comes next.",
  "As technology continues to evolve, we see an opportunity to bring intelligent systems and emerging infrastructure together to create solutions that make a difference.",
  "That belief is at the heart of everything we build at Oceba Labs.",
] as const;

export const ABOUT_MEANING_BREAKDOWN: AboutMeaningToken[] = [
  {
    segment: "OCEAN",
    meaning: "Possibilities, scale and depth.",
    detail: "The breadth of opportunity when modern systems work together.",
  },
  {
    segment: "E",
    meaning: "Intelligence, technology and evolution.",
    detail: "Continuous advancement across engineering, AI, and infrastructure.",
  },
  {
    segment: "BA",
    meaning: "Business Automation.",
    detail: "Practical systems engineered to simplify real operations.",
  },
];

export const ABOUT_WHO_PARAGRAPHS = [
  "Oceba Labs is a technology company focused on building intelligent business solutions and decentralized infrastructure.",
  "We work across AI, software development, automation and Web3 to help businesses adapt to a changing digital landscape.",
  "Our approach combines practical problem-solving, thoughtful engineering and a forward-looking understanding of technology.",
  "We believe the best solutions are not built around trends. They are built around real problems and meaningful outcomes.",
] as const;

export const ABOUT_CHARACTERISTICS: AboutCharacteristic[] = [
  {
    number: "01",
    title: "Technology Driven",
    description: "Using modern technologies to solve meaningful challenges.",
  },
  {
    number: "02",
    title: "Business Focused",
    description:
      "Building solutions around real operational and business needs.",
  },
  {
    number: "03",
    title: "Future Oriented",
    description:
      "Exploring new possibilities through intelligent systems and decentralized infrastructure.",
  },
];

export const ABOUT_CAPABILITIES: AboutCapability[] = [
  {
    number: "01",
    title: "AI & Business Automation",
    description:
      "Intelligent automation and AI-powered systems that simplify business operations, improve workflows and reduce repetitive work.",
    capabilities: [
      "AI Agents",
      "Workflow Automation",
      "Business Process Automation",
      "Intelligent Business Systems",
    ],
    icon: "cpu",
    href: "/web2/ai-business-automation",
  },
  {
    number: "02",
    title: "Software & Web Development",
    description:
      "Building scalable digital products and software solutions designed around real business requirements.",
    capabilities: [
      "Website Development",
      "Web Applications",
      "Custom Software",
      "Business Platforms",
    ],
    icon: "code",
    href: "/web2/web-software-development",
  },
  {
    number: "03",
    title: "Digital Growth & Marketing",
    description:
      "Helping businesses strengthen their digital presence and reach the right audiences through thoughtful digital strategies.",
    capabilities: [
      "Search Engine Optimization",
      "Social Media Marketing",
      "Digital Marketing",
      "Online Growth Strategy",
    ],
    icon: "trendingUp",
    href: "/web2/digital-marketing-growth",
  },
  {
    number: "04",
    title: "Branding & Creative Solutions",
    description:
      "Creating meaningful brand experiences through strategy, design and creative communication.",
    capabilities: [
      "Brand Identity",
      "Graphic Design",
      "Product Branding",
      "Creative Design",
    ],
    icon: "palette",
    href: "/web2/branding-creative-solutions",
  },
];

export const ABOUT_PRINCIPLES: AboutPrinciple[] = [
  {
    number: "01",
    title: "Engineering First",
    tagline: "Build with purpose.",
    description:
      "Strong engineering, thoughtful architecture and technical clarity form the foundation of meaningful solutions.",
  },
  {
    number: "02",
    title: "Ownership",
    tagline: "Take responsibility.",
    description:
      "We believe in accountability, clear communication and taking responsibility for the work we deliver.",
  },
  {
    number: "03",
    title: "Simplicity",
    tagline: "Make complexity simple.",
    description:
      "We turn complicated business and technology challenges into practical, understandable and maintainable solutions.",
  },
  {
    number: "04",
    title: "Long-term Thinking",
    tagline: "Build to last.",
    description:
      "We focus on sustainable systems, meaningful relationships and creating value beyond the immediate outcome.",
  },
  {
    number: "05",
    title: "Collaboration",
    tagline: "Grow together.",
    description:
      "We believe better outcomes come from working closely with businesses, founders and communities.",
  },
];

export const ABOUT_ECOSYSTEM_PILLARS: AboutEcosystemPillar[] = [
  {
    key: "WEB2",
    title: "Digital Foundations",
    description:
      "Building the software, applications and digital systems that power modern businesses.",
    href: "/web2",
    linkLabel: "Explore Web2 Solutions",
  },
  {
    key: "AI",
    title: "Intelligent Systems",
    description:
      "Bringing intelligence and automation into business processes to make operations smarter and more efficient.",
    href: "/web2/ai-business-automation",
    linkLabel: "Explore AI & Automation",
  },
  {
    key: "WEB3",
    title: "Decentralized Infrastructure",
    description:
      "Exploring blockchain technology, tokenization and decentralized solutions for emerging digital ecosystems.",
    href: "/web3",
    linkLabel: "Explore Web3 Solutions",
  },
];
