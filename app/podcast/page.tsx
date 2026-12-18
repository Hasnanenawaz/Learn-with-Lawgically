import type { Metadata } from "next";

import { EpisodeCard } from "@/components/cards/episode-card";
import { FeaturedEpisode } from "@/components/cards/featured-episode";
import { ListenLinks } from "@/components/podcast/listen-links";
import { Eyebrow } from "@/components/site/eyebrow";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/reveal";
import { getAllEpisodes, getFeaturedEpisode } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import { PODCAST_LINKS } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Podcast",
  description:
    "Long-form conversations about breaking into corporate law in India, for students who are figuring it out without a map.",
  path: "/podcast",
});

export default function PodcastPage() {
  const episodes = getAllEpisodes();
  const featured = getFeaturedEpisode();
  const rest = featured
    ? episodes.filter((episode) => episode.slug !== featured.slug)
    : episodes;

  return (
    <>
      <PageHero
        eyebrow="The podcast"
        lines={[
          "Conversations on",
          <em key="accent" className="italic text-brass-light">
            getting in.
          </em>,
        ]}
        lead="Long-form conversations about breaking into corporate law in India, for students who are figuring it out without a map. Episode details below are placeholders until launch."
      />

      <section className="section bg-paper">
        <div className="container-x">
          <ListenLinks links={PODCAST_LINKS} className="mb-10" />

          {featured ? (
            <Reveal>
              <FeaturedEpisode episode={featured} />
            </Reveal>
          ) : (
            <p className="rounded-2xl border border-dashed border-navy/20 px-6 py-12 text-center font-mono text-xs uppercase tracking-[0.18em] text-navy/45">
              Episodes are on the way.
            </p>
          )}

          {rest.length > 0 ? (
            <>
              <div className="mt-20">
                <Eyebrow>All episodes</Eyebrow>
              </div>

              <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {rest.map((episode, index) => (
                  <Reveal
                    key={episode.slug}
                    delay={(index % 3) * 0.06}
                    className="h-full"
                  >
                    <EpisodeCard episode={episode} />
                  </Reveal>
                ))}
              </div>
            </>
          ) : null}
        </div>
      </section>
    </>
  );
}
