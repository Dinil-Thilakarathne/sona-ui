import { allDocs, type Doc } from "content-collections";
import type { MetadataRoute } from "next";
import { retiredComponentSlugs } from "@/config/retired-components";
import { blogPosts, isoDate } from "@/lib/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = "https://sonaui.com";
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: siteUrl,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteUrl}/components`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/tools/motion-lab`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/2026`,
      changeFrequency: "yearly",
      priority: 0.7,
    },
  ];

  const docPages = allDocs
    .filter(
      (doc: Doc) => doc.slug !== "home" && !retiredComponentSlugs.has(doc.slug),
    )
    .map((doc: Doc) => ({
      url: `${siteUrl}/docs/${doc.slug}`,
      changeFrequency: "weekly" as const,
      priority: doc.searchable ? 0.8 : 0.6,
    }));

  const blogPages: MetadataRoute.Sitemap = [
    {
      url: `${siteUrl}/blog`,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    ...blogPosts.map((post) => ({
      url: `${siteUrl}/blog/${post.slug}`,
      lastModified: isoDate(post.updated ?? post.date),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];

  return [...staticPages, ...blogPages, ...docPages];
}
