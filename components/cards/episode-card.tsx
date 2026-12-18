import Link from "next/link";
import { Play } from "lucide-react";

import { PlaceholderTag } from "@/components/site/placeholder-tag";
import type { Episode } from "@/types/content";

export function EpisodeCard({ episode }: { episode: Episode }) {
  return (
    <article className="group flex h-full flex-col rounded-[22px] border border-navy/10 bg-white p-7 transition-[transform,box-shadow,border-color] duration-500 hover:-translate-y-1.5 hover:border-brass/50 hover:shadow-[0_24px_50px_-28px_rgba(11,31,58,0.45)]">
      <div className="flex items-center justify-between">
        <span
          aria-hidden="true"
          className="font-serif text-5xl italic text-navy/15 transition-colors duration-500 group-hover:text-brass"
        >
          {episode.number}
        </span>
        {episode.placeholder ? <PlaceholderTag tone="light" /> : null}
      </div>

      <h3 className="mt-8 font-serif text-2xl leading-snug text-navy">
        <Link
          href={`/podcast/${episode.slug}`}
          className="transition-colors hover:text-brass-deep"
        >
          {episode.title}
        </Link>
      </h3>

      <p className="mt-3 text-sm leading-relaxed text-ink/70">
        {episode.placeholder ? "Suggested topic: " : null}
        {episode.topic}
      </p>

      <div className="mt-auto flex items-center justify-between border-t border-navy/10 pt-6">
        <span className="font-mono text-xs text-ink/60">
          {episode.guest} · {episode.duration}
        </span>
        <Link
          href={`/podcast/${episode.slug}`}
          aria-label={`Open ${episode.title}`}
          className="grid size-11 place-items-center rounded-full border border-navy/15 text-navy transition-[background-color,color,border-color] duration-300 group-hover:border-navy group-hover:bg-navy group-hover:text-brass-light"
        >
          <Play className="ml-0.5 size-4 fill-current" />
        </Link>
      </div>
    </article>
  );
}
