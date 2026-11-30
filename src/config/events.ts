export interface EventItem {
  id: string;
  name: string;
  category: string;
  description: string;
  image: string;
  websiteUrl?: string;
  location?: string;
  isPlaceholder?: boolean;
}

export const SELECTED_EVENTS: EventItem[] = [
  {
    id: "the-reserved-table",
    name: "The Reserved Table",
    category: "Curated Ecosystem Roundtable",
    description:
      "An intimate salon format bringing together founders, researchers, and ecosystem builders for closed-door discussions on protocol infrastructure, market dynamics, and operational engineering.",
    image: "/images/events/the-reserved-table.jpg",
    websiteUrl: undefined,
    location: "Private Executive Gathering",
    isPlaceholder: true,
  },
  {
    id: "malaysia-blockchain-week",
    name: "Malaysia Blockchain Week",
    category: "Flagship Industry Conference",
    description:
      "Malaysia's annual flagship Web3 conference, built as a meeting point for the industry from retail and community to founders, institutions, investors and government. Two days of stages, workshops, business meetings and side events across Kuala Lumpur.",
    image: "/images/events/malaysia-blockchain-week.jpg",
    websiteUrl: "https://malaysiablockchainweek.com",
    location: "Kuala Lumpur, Malaysia",
  },
  {
    id: "blockcon",
    name: "BLOCKCON",
    category: "Developer & Builder Summit",
    description:
      "A technical developer and builder summit centered on smart contract architecture, protocol security, zero-knowledge scalability, and decentralized application development.",
    image: "/images/events/blockcon.jpg",
    websiteUrl: undefined,
    location: "Developer Conference Hall",
    isPlaceholder: true,
  },
];
