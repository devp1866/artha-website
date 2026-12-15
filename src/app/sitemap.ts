import type { MetadataRoute } from "next";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, "") ||
  "https://artha-website-devkumar.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/download", "/about", "/support", "/privacy", "/terms"];

  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" || route === "/download" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/download" ? 0.9 : 0.7,
  }));
}
