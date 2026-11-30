import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { SITE_CONFIG } from "@/config/site";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CookieConsent } from "@/components/ui/CookieConsent";
import "./globals.css";

const siteUrl = "https://ocebalabs.com";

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
    "Software development",
    "Web development",
    "Blockchain development",
    "Tokenization services",
    "Web3 product development",
    "Web3 marketing",
    "X growth",
    "Twitter growth",
    "Web3 community building",
  ],
  authors: [{ name: SITE_CONFIG.name }],
  creator: SITE_CONFIG.name,
  publisher: SITE_CONFIG.name,
  alternates: {
    canonical: "/",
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
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_CONFIG.name,
  url: siteUrl,
  logo: `${siteUrl}/icon.svg`,
  description: SITE_CONFIG.positioning,
  knowsAbout: [
    "AI Automation Services",
    "Business Process Automation",
    "Software Development",
    "Website & Web Application Development",
    "Blockchain Development",
    "Tokenization Services",
    "Web3 Product Development",
    "Web3 Community Building",
  ],
  sameAs: [
    // Social profiles placeholder - replace when verified accounts are supplied
    "https://x.com/ocebalabs",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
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
