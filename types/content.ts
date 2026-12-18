export type PostFrontmatter = {
  title: string;
  category: string;
  excerpt: string;
  /** ISO date (yyyy-mm-dd) or a visible placeholder such as "[Publish date]" */
  date: string;
  /** Display string, e.g. "6 min read" or "[x] min read" */
  readTime: string;
  /**
   * Optional position used when posts have no real date yet (lower comes first).
   * Posts with real dates are always listed newest first.
   */
  order?: number;
  image?: string;
  imageAlt?: string;
  /**
   * true while the entry is still a placeholder. Shows the "Placeholder" badge
   * and the "Suggested topic" wording. Delete the line when the real content lands.
   */
  placeholder?: boolean;
  draft?: boolean;
};

export type Post = PostFrontmatter & {
  slug: string;
  content: string;
};

export type EpisodeFrontmatter = {
  number: string;
  title: string;
  topic: string;
  guest: string;
  /** Display string, e.g. "42 min" or "[--:--]" */
  duration: string;
  summary?: string;
  audioUrl?: string;
  spotify?: string;
  apple?: string;
  youtube?: string;
  featured?: boolean;
  /**
   * true while the entry is still a placeholder. Shows the "Placeholder" badge
   * and the "Suggested topic" wording. Delete the line when the real content lands.
   */
  placeholder?: boolean;
  draft?: boolean;
};

export type Episode = EpisodeFrontmatter & {
  slug: string;
  content: string;
};

export type AiArticleFrontmatter = {
  kicker: string;
  title: string;
  topic: string;
  readTime: string;
  /** File name shown on the article card, e.g. "contract_review.md" */
  file: string;
  /**
   * true while the entry is still a placeholder. Shows the "Placeholder" badge
   * and the "Suggested topic" wording. Delete the line when the real content lands.
   */
  placeholder?: boolean;
  draft?: boolean;
};

export type AiArticle = AiArticleFrontmatter & {
  slug: string;
  content: string;
};

export type ResourceItem = {
  label: string;
  /** Empty while the resource is still being written */
  href?: string;
};

export type ResourceCategory = {
  id: string;
  number: string;
  title: string;
  icon: "briefcase" | "mail" | "pen-tool" | "compass";
  blurb: string;
  items: ResourceItem[];
};

export type LibraryEntry = {
  id: string;
  category: string;
  type: "Guide" | "Template" | "Checklist";
  title: string;
  /** Empty or "coming-soon" until the file exists */
  href?: string;
  status: "available" | "coming-soon";
};

export type ResourceContent = {
  categories: ResourceCategory[];
  library: LibraryEntry[];
};
