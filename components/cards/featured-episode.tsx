import Image from "next/image";
import Link from "next/link";

import { AudioPlayer } from "@/components/audio/audio-player";
import { PlaceholderTag } from "@/components/site/placeholder-tag";
import type { Episode } from "@/types/content";

export function FeaturedEpisode({ episode }: { episode: Episode }) {
  return (
    <article className="grid overflow-hidden rounded-[28px] bg-navy text-paper lg:grid-cols-12">
      <div className="relative min-h-[260px] lg:col-span-5">
        <Image
          src="/images/corporate_roundtable.jpg"
          alt=""
          fill
          sizes="(min-width: 1024px) 42vw, 100vw"
          className="object-cover grayscale"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-navy/55 mix-blend-multiply"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-navy"
        />
        <span
          aria-hidden="true"
          className="absolute left-6 top-6 font-serif text-8xl italic leading-none text-brass/80"
        >
          {episode.number}
        </span>
      </div>

      <div className="flex flex-col gap-6 p-7 sm:p-10 lg:col-span-7 lg:p-14">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-brass">
            Featured episode
          </span>
          {episode.placeholder ? <PlaceholderTag tone="dark" /> : null}
        </div>

        <h3 className="font-serif text-3xl leading-tight sm:text-4xl">
          <Link
            href={`/podcast/${episode.slug}`}
            className="transition-colors hover:text-brass-light"
          >
            {episode.title}
          </Link>
        </h3>

        {episode.summary ? (
          <p className="text-paper/70">{episode.summary}</p>
        ) : null}

        <p className="text-sm text-paper/70">
          {episode.placeholder ? "Suggested topic: " : "Topic: "}
          <span className="text-paper">{episode.topic}</span>
          {" · With "}
          {episode.guest}
        </p>

        <div className="mt-auto pt-4">
          <AudioPlayer
            src={episode.audioUrl}
            title={episode.title}
            duration={episode.duration}
          />
        </div>
      </div>
    </article>
  );
}
