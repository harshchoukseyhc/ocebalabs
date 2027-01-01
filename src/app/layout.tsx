import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import { GeistMono } from "geist/font/mono";
import { SITE_CONFIG } from "@/config/site";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CookieConsent } from "@/components/ui/CookieConsent";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const siteUrl = "https://ocebalabs.com";

export const viewport: Viewport = {
  themeColor: "#10110F",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${SITE_CONFIG.name} — Web2 & Web3 Technology Company`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description:
    "Oceba Labs builds intelligent business solutions and decentralized infrastructure. Specializing in AI automation services, software development, blockchain development, tokenization, Web3 product engineering and ecosystem growth.",
  keywords: [
    "Web2 and Web3 technology company",
    "AI automation services",
    "Business automation solutions",
    "Enterprise software development",
    "Full-stack web application development",
    "Blockchain development company",
    "Smart contract engineering",
    "Tokenization services RWA",
    "Web3 product development",
    "Decentralized infrastructure",
    "Foundry Solidity Rust",
    "Web3 community building and ecosystem PR",
  ],
  authors: [{ name: SITE_CONFIG.name, url: siteUrl }],
  creator: SITE_CONFIG.name,
  publisher: SITE_CONFIG.name,
  alternates: {
    canonical: "/",
    languages: {
      "en-US": "/",
      "x-default": "/",
    },
  },
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png" },
    ],
    shortcut: "/icon.png",
    apple: [
      { url: "/apple-icon.png", type: "image/png" },
    ],
  },
  openGraph: {
    title: `${SITE_CONFIG.name} — Intelligent Business Solutions & Decentralized Infrastructure`,
    description:
      "Helping businesses automate operations, build digital products and scale in Web3 through technology, infrastructure and strategic execution.",
    url: siteUrl,
    siteName: SITE_CONFIG.name,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/images/ocean-hero.jpg",
        width: 1200,
        height: 630,
        alt: `${SITE_CONFIG.name} — Web2 & Web3 Technology Company`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.name} — Web2 & Web3 Technology Company`,
    description:
      "Building intelligent business solutions and decentralized infrastructure.",
    images: ["/images/ocean-hero.jpg"],
    creator: "@ocebalabs",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "technology",
};

// Comprehensive Organization & Corporate Schema
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": ["Organization", "Corporation"],
  name: SITE_CONFIG.name,
  legalName: "Oceba Labs Inc.",
  url: siteUrl,
  logo: `${siteUrl}/images/oceba-logo.png`,
  description: SITE_CONFIG.positioning,
  knowsAbout: [
    "AI Automation Services",
    "Autonomous Agent Clusters",
    "Business Process Automation",
    "Enterprise Software Development",
    "Website & Web Application Development",
    "Blockchain Development",
    "Smart Contract Security Audits",
    "Tokenization Services",
    "Web3 Product Development",
    "Decentralized Infrastructure",
  ],
  sameAs: [
    "https://x.com/ocebalabs",
    "https://github.com/harshchoukseyhc/ocebalabs",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "Client Onboarding & Technical Inquiries",
    email: SITE_CONFIG.placeholders.email,
    availableLanguage: ["English"],
  },
};

// Professional Service Schema (AEO / GEO optimized)
const professionalServiceSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Oceba Labs Engineering & Infrastructure",
  url: siteUrl,
  priceRange: "$$$$",
  currenciesAccepted: "USD, EUR, USDC, USDT",
  paymentAccepted: "Bank Wire Transfer, On-chain Cryptocurrency Settlement",
  areaServed: {
    "@type": "AdministrativeArea",
    name: "Global",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Engineering Practices",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Intelligent Business Systems (Web2)",
          description: "Enterprise AI automation, workflow pipelines, and custom software systems.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Decentralized Infrastructure (Web3)",
          description: "Audited smart contracts, tokenization, dApps, and protocol architecture.",
        },
      },
    ],
  },
};

// Answer Engine & Generative Engine Optimization (AEO / GEO FAQ Schema)
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What engineering services does Oceba Labs provide?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Oceba Labs operates two dedicated practices: Web2 Intelligent Business Systems (autonomous AI agents, custom enterprise software, web applications, and SEO growth) and Web3 Decentralized Infrastructure (smart contracts, RWA tokenization, full-stack dApps, and blockchain ecosystem expansion).",
      },
    },
    {
      "@type": "Question",
      name: "Who owns the intellectual property and code developed by Oceba Labs?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Under our standard Master Services Agreement (MSA), clients receive 100% unconditional ownership of all custom source code, smart contracts, database schemas, and digital deliverables upon milestone payment settlement. There is zero vendor lock-in.",
      },
    },
    {
      "@type": "Question",
      name: "What payment settlement rails does Oceba Labs accept?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Oceba Labs supports both traditional enterprise fiat settlement (ACH, Fedwire, and SWIFT bank wire transfers in USD or EUR) and institutional on-chain stablecoin settlements (USDC and USDT on Ethereum Mainnet, Arbitrum, or Solana).",
      },
    },
    {
      "@type": "Question",
      name: "How fast is client onboarding and Statement of Work (SOW) drafting?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Our Principal Systems Architects respond to technical inquiries within 24 business hours with a mutual Non-Disclosure Agreement (NDA) and schedule a discovery session. SOW drafting and sprint zero kickoff typically occur within 5 to 7 business days.",
      },
    },
    {
      "@type": "Question",
      name: "How does Oceba Labs ensure smart contract security?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Every Web3 protocol engineered by Oceba Labs undergoes formal verification testing, fuzzing, static analysis, and gas optimization. We coordinate with accredited third-party security auditing firms prior to mainnet deployments and TVL deposits.",
      },
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${poppins.variable} ${GeistMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(professionalServiceSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(faqSchema),
          }}
        />
      </head>
      <body className="flex min-h-full flex-col bg-[#10110F] text-[#A4A99B] font-sans">
        <MotionProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-md focus:bg-[#C4F55C] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#10110F]"
          >
            Skip to content
          </a>
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          <CookieConsent />
        </MotionProvider>
      </body>
    </html>
  );
}
