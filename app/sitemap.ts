import type { MetadataRoute } from "next";
import { characters, chapters } from "@/lib/content";
import { siteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${siteUrl}/`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteUrl}/characters`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/world`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/chapters`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.92,
    },
    ...characters.map((character) => ({
      url: `${siteUrl}/characters/${character.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.78,
    })),
    ...chapters.map((chapter) => ({
      url: `${siteUrl}/chapters/${chapter.slug}`,
      lastModified: new Date(chapter.publishedAt),
      changeFrequency: "monthly" as const,
      priority: 0.86,
    })),
  ];
}
