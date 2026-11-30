import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://ocebalabs.com";
  const currentDate = new Date().toISOString();

  const routes = [
    "",
    "/web2",
    "/web3",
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
