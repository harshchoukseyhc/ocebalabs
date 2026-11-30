export interface ProjectItem {
  id: string;
  name: string;
  category: string;
  division: "Web2" | "Web3" | "Hybrid";
  description: string;
  tags: string[];
  imagePath?: string;
  projectUrl?: string;
  statusLabel?: string;
  isPlaceholder?: boolean;
}

export const SELECTED_PROJECTS: ProjectItem[] = [
  {
    id: "project-ai-automation",
    name: "Enterprise Workflow Engine",
    category: "AI & Business Automation",
    division: "Web2",
    description:
      "Intelligent operational automation integrating custom LLM agents with internal CRM and billing systems to eliminate repetitive manual processing.",
    tags: ["AI Automation", "Workflow Pipeline", "TypeScript"],
    statusLabel: "Production Deployed",
    projectUrl: "/contact",
  },
  {
    id: "project-web3-infrastructure",
    name: "Decentralized Liquidity & Token Protocol",
    category: "Blockchain Infrastructure",
    division: "Web3",
    description:
      "High-throughput smart contract protocol and tokenization architecture engineered for asset settlement, transparency and programmatic governance.",
    tags: ["Smart Contracts", "Tokenization", "Web3 Protocol"],
    statusLabel: "Protocol Verified",
    projectUrl: "/contact",
  },
  {
    id: "project-digital-platform",
    name: "Global Digital Commerce Platform",
    category: "Web Application & SEO",
    division: "Web2",
    description:
      "Performance-tuned web application architecture with server-driven search indexing, sub-second latency and automated acquisition funnels.",
    tags: ["Next.js", "Web Architecture", "SEO Services"],
    statusLabel: "Active Platform",
    projectUrl: "/contact",
  },
];
