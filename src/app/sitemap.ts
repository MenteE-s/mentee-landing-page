import type { MetadataRoute } from "next";
import { posts } from "./blog/posts";
import { SITE_URL } from "@/lib/site";

type ChangeFrequency = MetadataRoute.Sitemap[number]["changeFrequency"];

const staticRoutes: {
  url: string;
  priority: number;
  changeFrequency: ChangeFrequency;
}[] = [
  { url: "/", priority: 1.0, changeFrequency: "weekly" },
  { url: "/research", priority: 0.9, changeFrequency: "monthly" },
  { url: "/embed-models", priority: 0.9, changeFrequency: "monthly" },
  { url: "/blog", priority: 0.8, changeFrequency: "weekly" },
  { url: "/products", priority: 0.8, changeFrequency: "monthly" },
  { url: "/products/swe", priority: 0.8, changeFrequency: "monthly" },
  { url: "/products/recruai", priority: 0.8, changeFrequency: "monthly" },
  { url: "/about", priority: 0.8, changeFrequency: "monthly" },
  { url: "/careers", priority: 0.6, changeFrequency: "monthly" },
  { url: "/careers/full-stack-ai-engineer", priority: 0.5, changeFrequency: "monthly" },
  { url: "/careers/digital-marketer", priority: 0.5, changeFrequency: "monthly" },
  { url: "/careers/legal-adviser", priority: 0.5, changeFrequency: "monthly" },
  { url: "/contact", priority: 0.5, changeFrequency: "yearly" },
  { url: "/support", priority: 0.5, changeFrequency: "monthly" },
  { url: "/privacy", priority: 0.2, changeFrequency: "yearly" },
  { url: "/terms", priority: 0.2, changeFrequency: "yearly" },
  { url: "/cookies", priority: 0.2, changeFrequency: "yearly" },
];

/** Indexable chapter pages that live under /research. */
const researchRoutes: {
  url: string;
  priority: number;
  changeFrequency: ChangeFrequency;
}[] = [
  { url: "/research/mentee-embed-v4", priority: 0.8, changeFrequency: "monthly" },
  { url: "/research/mentee-embed-v3", priority: 0.7, changeFrequency: "monthly" },
  { url: "/research/mentee-embed-v1", priority: 0.7, changeFrequency: "monthly" },
  { url: "/research/mentee-code-3b", priority: 0.8, changeFrequency: "monthly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const statics = [...staticRoutes, ...researchRoutes].map(
    ({ url, priority, changeFrequency }) => ({
      url: `${SITE_URL}${url}`,
      changeFrequency,
      priority,
    }),
  );

  // Newest first; lastModified is the real publication date, not build time.
  const blogPosts = [...posts]
    .sort((a, b) => b.date.localeCompare(a.date))
    .map((post) => ({
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: new Date(`${post.date}T00:00:00Z`).toISOString(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }));

  return [...statics, ...blogPosts];
}
