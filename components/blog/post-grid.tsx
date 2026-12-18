"use client";

import { useMemo, useState } from "react";

import { PostCard } from "@/components/cards/post-card";
import { Reveal } from "@/components/site/reveal";
import { cn } from "@/lib/utils";
import type { Post } from "@/types/content";

const ALL = "All";

/** Blog list with the category pills from the design. Filtering is client-side. */
export function PostGrid({
  posts,
  categories,
}: {
  posts: Post[];
  categories: string[];
}) {
  const [active, setActive] = useState<string>(ALL);

  const visible = useMemo(
    () => (active === ALL ? posts : posts.filter((post) => post.category === active)),
    [active, posts],
  );

  return (
    <>
      {categories.length > 1 ? (
        <div
          role="group"
          aria-label="Filter posts by category"
          className="mb-12 flex flex-wrap gap-2"
        >
          {[ALL, ...categories].map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActive(category)}
              aria-pressed={active === category}
              className={cn(
                "rounded-full border px-4 py-2 text-sm transition-colors",
                active === category
                  ? "border-navy bg-navy text-paper"
                  : "border-navy/20 text-navy hover:border-navy",
              )}
            >
              {category}
            </button>
          ))}
        </div>
      ) : null}

      {visible.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-navy/20 px-6 py-12 text-center font-mono text-xs uppercase tracking-[0.18em] text-navy/45">
          No posts yet — new writing is added as it is published.
        </p>
      ) : (
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {visible.map((post, index) => (
            <Reveal key={post.slug} delay={(index % 3) * 0.06} className="h-full">
              <PostCard post={post} />
            </Reveal>
          ))}
        </div>
      )}
    </>
  );
}
