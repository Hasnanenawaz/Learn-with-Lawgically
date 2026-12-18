import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

import { AudioPlayer } from "@/components/audio/audio-player";
import { MdxBody } from "@/components/content/mdx-body";
import { ListenLinks } from "@/components/podcast/listen-links";
import { PlaceholderTag } from "@/components/site/placeholder-tag";
import { getAllEpisodes, getEpisodeBySlug } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllEpisodes().map((episode) => ({ slug: episode.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const episode = getEpisodeBySlug(slug);
  if (!episode) return {};

  return pageMetadata({
    title: `Episode ${episode.number}: ${episode.title}`,
    description: episode.summary ?? episode.topic,
    path: `/podcast/${episode.slug}`,
    type: "article",
  });
}

export default async function EpisodePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const episode = getEpisodeBySlug(slug);
  if (!episode) notFound();

  const episodes = getAllEpisodes();
  const index = episodes.findIndex((entry) => entry.slug === slug);
  const previous = index > 0 ? episodes[index - 1] : undefined;
  const next =
    index >= 0 && index < episodes.length - 1 ? episodes[index + 1] : undefined;

  // Only platforms that have a link for this episode are shown.
  const listenLinks = [
    { id: "spotify", label: "Spotify", href: episode.spotify },
    { id: "apple", label: "Apple Podcasts", href: episode.apple },
    { id: "youtube", label: "YouTube", href: episode.youtube },
  ];

  return (
    <>
      <section className="grain relative overflow-hidden bg-navy text-paper">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-28 select-none font-serif text-[22rem] leading-none text-paper/[0.035] lg:text-[34rem]"
        >
          §
        </span>

        <div className="container-x relative pb-20 pt-14 lg:pb-24 lg:pt-24">
          <Link
            href="/podcast"
            className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-brass transition-colors hover:text-brass-light"
          >
            <ArrowLeft
              aria-hidden="true"
              className="size-3.5 transition-transform group-hover:-translate-x-1"
            />
            Podcast
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-xs text-paper/60">
            <span className="uppercase tracking-[0.18em] text-brass">
              Episode {episode.number}
            </span>
            <span aria-hidden="true" className="text-paper/25">
              /
            </span>
            <span>With {episode.guest}</span>
            <span aria-hidden="true" className="text-paper/25">
              /
            </span>
            <span>{episode.duration}</span>
            {episode.placeholder ? <PlaceholderTag tone="dark" /> : null}
          </div>

          <h1 className="mt-6 max-w-4xl font-serif text-4xl leading-[1.04] tracking-tight text-balance sm:text-5xl lg:text-6xl">
            {episode.title}
          </h1>

          {episode.summary ? (
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-paper/70">
              {episode.summary}
            </p>
          ) : null}

          <p className="mt-4 max-w-2xl text-sm text-paper/70">
            {episode.placeholder ? "Suggested topic: " : "Topic: "}
            <span className="text-paper">{episode.topic}</span>
          </p>

          <div className="mt-10 max-w-3xl">
            <AudioPlayer
              src={episode.audioUrl}
              title={episode.title}
              duration={episode.duration}
            />
          </div>
        </div>
      </section>

      <section className="section bg-paper">
        <div className="container-x">
          <ListenLinks
            links={listenLinks}
            showPlaceholders={false}
            className="mx-auto mb-12 max-w-3xl"
          />

          {episode.placeholder ? (
            <div className="mx-auto mb-12 flex max-w-3xl flex-col gap-3 rounded-2xl border border-dashed border-brass-deep/40 bg-paper-tint/70 p-5 text-sm text-ink/70">
              <PlaceholderTag className="self-start">Draft</PlaceholderTag>
              <p>
                This episode is a placeholder. Add the audio link and listen links
                to{" "}
                <code className="font-mono text-[13px] text-navy">
                  content/episodes/{episode.slug}.mdx
                </code>{" "}
                and replace the show notes — the layout stays the same.
              </p>
            </div>
          ) : null}

          <article>
            <MdxBody source={episode.content} />
          </article>

          {previous || next ? (
            <nav
              aria-label="More episodes"
              className="mx-auto mt-16 grid max-w-3xl gap-4 border-t border-navy/10 pt-10 sm:grid-cols-2"
            >
              {previous ? (
                <Link
                  href={`/podcast/${previous.slug}`}
                  className="group rounded-2xl border border-navy/10 bg-white p-6 transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-navy/30"
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-brass-deep">
                    Previous · Episode {previous.number}
                  </span>
                  <p className="mt-2 flex items-center justify-between gap-4 font-serif text-xl text-navy">
                    {previous.title}
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-4 shrink-0 text-navy/50 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </p>
                </Link>
              ) : null}

              {next ? (
                <Link
                  href={`/podcast/${next.slug}`}
                  className="group rounded-2xl border border-navy/10 bg-white p-6 text-right transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-navy/30 sm:col-start-2"
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-brass-deep">
                    Next · Episode {next.number}
                  </span>
                  <p className="mt-2 flex items-center justify-between gap-4 font-serif text-xl text-navy sm:flex-row-reverse">
                    {next.title}
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-4 shrink-0 text-navy/50 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </p>
                </Link>
              ) : null}
            </nav>
          ) : null}
        </div>
      </section>
    </>
  );
}
