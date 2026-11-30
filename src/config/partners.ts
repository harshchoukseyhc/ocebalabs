export interface PartnerItem {
  id: string;
  name: string;
  logoPath?: string;
  url?: string;
  altText: string;
  category: string;
  isPlaceholder: boolean;
}

/**
 * Trusted Partners & Ecosystem Data
 * Note: Uses explicitly marked ecosystem and technology network slots until verified brand assets are supplied.
 */
export const PARTNERS_ECOSYSTEM: PartnerItem[] = [
  {
    id: "partner-01",
    name: "[Ecosystem Partner 01]",
    altText: "Oceba Labs Ecosystem Partner 01 Placeholder",
    category: "Decentralized Infrastructure",
    isPlaceholder: true,
  },
  {
    id: "partner-02",
    name: "[Enterprise Partner 02]",
    altText: "Oceba Labs Enterprise Technology Partner 02 Placeholder",
    category: "Intelligent Systems",
    isPlaceholder: true,
  },
  {
    id: "partner-03",
    name: "[Protocol Partner 03]",
    altText: "Oceba Labs Protocol Network Partner 03 Placeholder",
    category: "Blockchain Protocol",
    isPlaceholder: true,
  },
  {
    id: "partner-04",
    name: "[Infrastructure Partner 04]",
    altText: "Oceba Labs Infrastructure Partner 04 Placeholder",
    category: "Cloud & Automation",
    isPlaceholder: true,
  },
  {
    id: "partner-05",
    name: "[Network Partner 05]",
    altText: "Oceba Labs Ecosystem Network Partner 05 Placeholder",
    category: "Decentralized Finance",
    isPlaceholder: true,
  },
  {
    id: "partner-06",
    name: "[Technology Partner 06]",
    altText: "Oceba Labs Technology Alliance Partner 06 Placeholder",
    category: "Software Architecture",
    isPlaceholder: true,
  },
];
