import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

import type {
  AiArticle,
  AiArticleFrontmatter,
  Episode,
  EpisodeFrontmatter,
  Post,
  PostFrontmatter,
  ResourceContent,
} from "@/types/content";

const CONTENT_DIR = path.join(process.cwd(), "content");

function readCollection<T>(folder: string): { slug: string; data: T; content: string }[] {
  const dir = path.join(CONTENT_DIR, folder);
  if (!fs.existsSync(dir)) return [];

  return fs
    .readdirSync(dir)
    .sort()
    .filter((file) => file.endsWith(".mdx") || file.endsWith(".md"))
    .map((file) => {
      const raw = fs.readFileSync(path.join(dir, file), "utf8");
      const { data, content } = matter(raw);
      return {
        slug: file.replace(/\.mdx?$/, ""),
        data: data as T,
        content,
      };
    });
}

/* ---------------------------------- posts --------------------------------- */

export function getAllPosts(includeDrafts = false): Post[] {
  return readCollection<PostFrontmatter>("posts")
    .map(({ slug, data, content }) => ({ ...data, slug, content }))
    .filter((post) => includeDrafts || !post.draft)
    .sort((a, b) => {
      const aTime = Date.parse(a.date);
      const bTime = Date.parse(b.date);
      const byOrder = (a.order ?? Infinity) - (b.order ?? Infinity);
      if (Number.isNaN(aTime) && Number.isNaN(bTime)) return byOrder || 0;
      if (Number.isNaN(aTime)) return 1;
      if (Number.isNaN(bTime)) return -1;
      return bTime - aTime || byOrder || 0;
    });
}

export function getPostBySlug(slug: string): Post | undefined {
  return getAllPosts(true).find((post) => post.slug === slug);
}

export function getPostCategories(): string[] {
  return Array.from(new Set(getAllPosts().map((post) => post.category)));
}

/* -------------------------------- episodes -------------------------------- */

export function getAllEpisodes(includeDrafts = false): Episode[] {
  return readCollection<EpisodeFrontmatter>("episodes")
    .map(({ slug, data, content }) => ({ ...data, slug, content }))
    .filter((episode) => includeDrafts || !episode.draft)
    .sort((a, b) => Number(a.number) - Number(b.number));
}

export function getEpisodeBySlug(slug: string): Episode | undefined {
  return getAllEpisodes(true).find((episode) => episode.slug === slug);
}

export function getFeaturedEpisode(): Episode | undefined {
  const episodes = getAllEpisodes();
  return episodes.find((episode) => episode.featured) ?? episodes[0];
}

/* -------------------------------- AI & Law -------------------------------- */

export function getAllAiArticles(includeDrafts = false): AiArticle[] {
  return readCollection<AiArticleFrontmatter>("ai")
    .map(({ slug, data, content }) => ({ ...data, slug, content }))
    .filter((article) => includeDrafts || !article.draft);
}

export function getAiArticleBySlug(slug: string): AiArticle | undefined {
  return getAllAiArticles(true).find((article) => article.slug === slug);
}

/* -------------------------------- resources ------------------------------- */

export function getResources(): ResourceContent {
  const file = path.join(CONTENT_DIR, "resources.json");
  if (!fs.existsSync(file)) return { categories: [], library: [] };
  return JSON.parse(fs.readFileSync(file, "utf8")) as ResourceContent;
}
