import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { PlaceholderTag } from "@/components/site/placeholder-tag";
import type { Post } from "@/types/content";

export function PostCard({ post }: { post: Post }) {
  return (
    <Link href={`/blog/${post.slug}`} className="group flex h-full flex-col">
      <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] bg-navy">
        {post.image ? (
          <Image
            src={post.image}
            alt={post.imageAlt ?? ""}
            fill
            sizes="(min-width: 768px) 33vw, 100vw"
            className="object-cover grayscale-[40%] transition-[transform,filter] duration-700 group-hover:scale-105 group-hover:grayscale-0"
          />
        ) : null}

        <span className="absolute left-4 top-4 rounded-full bg-paper/95 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-navy">
          {post.category}
        </span>
      </div>

      <div className="mt-6 flex items-center gap-3 font-mono text-xs text-ink/60">
        <span>{post.date}</span>
        <span aria-hidden="true" className="size-1 rounded-full bg-ink/30" />
        <span>{post.readTime}</span>
      </div>

      <h3 className="mt-3 flex items-start justify-between gap-4 font-serif text-2xl leading-snug text-navy">
        <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 group-hover:bg-[length:100%_1px]">
          {post.title}
        </span>
        <ArrowUpRight
          aria-hidden="true"
          className="mt-1 size-5 shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
        />
      </h3>

      <p className="mt-3 text-sm leading-relaxed text-ink/70">
        {post.excerpt}
      </p>

      {post.placeholder ? (
        <div className="mt-4">
          <PlaceholderTag tone="light" />
        </div>
      ) : null}
    </Link>
  );
}
