export interface NavItem {
  label: string;
  href: string;
}

export const SITE_CONFIG = {
  name: "Oceba Labs",
  shortName: "Oceba Labs",
  positioning:
    "A technology company building intelligent business solutions and decentralized infrastructure.",
  description:
    "Oceba Labs is a technology company operating across Web2 intelligent business systems and Web3 decentralized infrastructure.",
  navItems: [
    { label: "Home", href: "/" },
    { label: "Web2", href: "/web2" },
    { label: "Web3", href: "/web3" },
    { label: "Projects", href: "/projects" },
    { label: "About", href: "/about" },
  ] satisfies NavItem[],
  primaryCta: {
    label: "Let's Talk",
    href: "/contact",
  },
  placeholders: {
    email: "[contact@ocebalabs-placeholder.com]",
    location: "[Location / Operating Region Placeholder]",
    xHandle: "[@ocebalabs-placeholder]",
    linkedin: "[LinkedIn URL Placeholder]",
    github: "[GitHub URL Placeholder]",
  },
} as const;
