import type { MetadataRoute } from "next";
import { getAllArticleSlugs } from "@/lib/articles";
import { CLUSTERS, SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    "",
    "/calculator/",
    "/reviews/",
    "/guides/",
    "/about/",
    "/contact/",
    "/privacy-policy/",
    "/terms-of-service/",
    "/affiliate-disclosure/",
    "/legal-notice/",
    "/carlos-eden-lingan-borja/",
    ...CLUSTERS.map((c) => `/category/${c.id}/`),
  ].map((p) => ({
    url: `${SITE_URL}${p || "/"}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: p === "" ? 1.0 : 0.8,
  }));

  const articlePages = getAllArticleSlugs().map((slug) => ({
    url: `${SITE_URL}/${slug}/`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticPages, ...articlePages];
}
