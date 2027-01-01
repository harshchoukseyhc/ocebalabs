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
    { label: "Services", href: "/#pillars" },
    { label: "Web2", href: "/web2" },
    { label: "Web3", href: "/web3" },
    { label: "Projects", href: "/projects" },
    { label: "About", href: "/about" },
  ] satisfies NavItem[],
  primaryCta: {
    label: "Let's Talk",
    href: "/contact",
  },
  socialLinks: {
    instagram: "https://www.instagram.com/ocebalabs?hvrq=ZDdrZW1rdjlqMTN0",
    x: "https://x.com/Ocebalabsl",
    github: "https://github.com/harshchoukseyhc/ocebalabs",
  },
  placeholders: {
    email: "[contact@ocebalabs-placeholder.com]",
    location: "[Location / Operating Region Placeholder]",
    xHandle: "@Ocebalabsl",
    linkedin: "[LinkedIn URL Placeholder]",
    github: "github.com/harshchoukseyhc/ocebalabs",
  },
} as const;
