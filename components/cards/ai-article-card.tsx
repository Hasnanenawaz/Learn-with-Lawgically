import Link from "next/link";
import { ArrowUpRight, FileText } from "lucide-react";

import { PlaceholderTag } from "@/components/site/placeholder-tag";
import { cn } from "@/lib/utils";
import type { AiArticle } from "@/types/content";

export function AiArticleCard({
  article,
  featured = false,
}: {
  article: AiArticle;
  featured?: boolean;
}) {
  return (
    <Link
      href={`/ai-law/${article.slug}`}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-[20px] border border-brass/25 bg-navy/60 backdrop-blur-sm transition-[border-color,transform] duration-500 hover:-translate-y-1 hover:border-brass/70",
        featured ? "p-7 sm:p-10" : "p-7",
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 size-64 rounded-full bg-brass/10 blur-3xl transition-opacity duration-700 group-hover:opacity-100 lg:opacity-60"
      />

      <div className="flex items-center justify-between gap-3 font-mono text-xs text-paper/60">
        <span className="flex items-center gap-2">
          <FileText aria-hidden="true" className="size-3.5 text-brass" />
          {article.file}
        </span>
        {article.placeholder ? <PlaceholderTag tone="dark" /> : null}
      </div>

      <p className="mt-8 font-mono text-xs uppercase tracking-[0.22em] text-brass">
        {article.kicker}
      </p>

      <h3
        className={cn(
          "mt-3 font-serif text-paper",
          featured ? "text-3xl sm:text-4xl" : "text-2xl",
        )}
      >
        {article.title}
      </h3>

      <p className="mt-3 text-sm leading-relaxed text-paper/70">
        {article.placeholder ? "Suggested topic: " : null}
        {article.topic}
      </p>

      <div className="mt-auto flex items-center justify-between pt-8 font-mono text-xs text-paper/60">
        <span>{article.readTime}</span>
        <ArrowUpRight
          aria-hidden="true"
          className="size-4 text-brass transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
        />
      </div>
    </Link>
  );
}
