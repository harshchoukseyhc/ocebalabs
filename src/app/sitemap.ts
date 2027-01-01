import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://ocebalabs.com";
  const currentDate = new Date().toISOString();

  const routes = [
    "",
    "/web2",
    "/web2/ai-business-automation",
    "/web2/web-software-development",
    "/web2/digital-marketing-growth",
    "/web2/branding-creative-solutions",
    "/web3",
    "/web3/blockchain-development",
    "/web3/tokenization-solutions",
    "/web3/web3-product-development",
    "/web3/token-launch-strategy",
    "/web3/web3-marketing-growth",
    "/web3/community-x-growth",
    "/projects",
    "/about",
    "/contact",
    "/terms",
    "/privacy",
    "/cookies",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: currentDate,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route.startsWith("/terms") || route.startsWith("/privacy") || route.startsWith("/cookies") ? 0.5 : 0.8,
  }));
}
