import { EpisodeCard } from "@/components/cards/episode-card";
import { FeaturedEpisode } from "@/components/cards/featured-episode";
import { Reveal } from "@/components/site/reveal";
import { SectionHeader } from "@/components/site/section-header";
import { getAllEpisodes, getFeaturedEpisode } from "@/lib/content";

export function PodcastSection() {
  const episodes = getAllEpisodes();
  const featured = getFeaturedEpisode();
  const rest = (featured
    ? episodes.filter((episode) => episode.slug !== featured.slug)
    : episodes
  ).slice(0, 3);

  return (
    <section id="podcast" className="section bg-paper">
      <div className="container-x">
        <SectionHeader
          number="01"
          eyebrow="The podcast"
          lines={[
            "Conversations on",
            <em key="accent">getting in.</em>,
          ]}
          aside="Honest conversations about breaking into corporate law in India. Episodes are on the way; the slots below are placeholders."
          action={{ label: "All episodes", href: "/podcast" }}
        />

        <div>
          {featured ? (
            <Reveal>
              <FeaturedEpisode episode={featured} />
            </Reveal>
          ) : null}

          {rest.length > 0 ? (
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {rest.map((episode, index) => (
                <Reveal
                  key={episode.slug}
                  delay={index * 0.06}
                  className="h-full"
                >
                  <EpisodeCard episode={episode} />
                </Reveal>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
