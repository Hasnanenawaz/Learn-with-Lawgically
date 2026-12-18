import type { MetadataRoute } from "next";

import { getAllAiArticles, getAllEpisodes, getAllPosts } from "@/lib/content";
import { SITE } from "@/lib/site";

/** Every public page. New posts, episodes and essays are picked up automatically. */
export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => `${SITE.url}${path}`;

  const pages: MetadataRoute.Sitemap = [
    { url: url("/"), changeFrequency: "weekly", priority: 1 },
    { url: url("/resources"), changeFrequency: "weekly", priority: 0.8 },
    { url: url("/blog"), changeFrequency: "weekly", priority: 0.8 },
    { url: url("/podcast"), changeFrequency: "weekly", priority: 0.8 },
    { url: url("/ai-law"), changeFrequency: "weekly", priority: 0.7 },
    { url: url("/about"), changeFrequency: "monthly", priority: 0.6 },
    { url: url("/contact"), changeFrequency: "yearly", priority: 0.5 },
  ];

  const posts: MetadataRoute.Sitemap = getAllPosts().map((post) => {
    const time = Date.parse(post.date);
    return {
      url: url(`/blog/${post.slug}`),
      ...(Number.isNaN(time) ? {} : { lastModified: new Date(time) }),
      changeFrequency: "monthly",
      priority: 0.6,
    };
  });

  const episodes: MetadataRoute.Sitemap = getAllEpisodes().map((episode) => ({
    url: url(`/podcast/${episode.slug}`),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const essays: MetadataRoute.Sitemap = getAllAiArticles().map((article) => ({
    url: url(`/ai-law/${article.slug}`),
    changeFrequency: "monthly",
    priority: 0.5,
  }));

  return [...pages, ...posts, ...episodes, ...essays];
}
