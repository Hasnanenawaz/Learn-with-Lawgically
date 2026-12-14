import Link from "next/link";

import { AiArticleCard } from "@/components/cards/ai-article-card";
import { MaskLines } from "@/components/site/mask-lines";
import { MasksHeaderEyebrow } from "@/components/site/section-eyebrow";
import { Reveal } from "@/components/site/reveal";
import { SwappingArrow } from "@/components/site/section-header";
import { getAllAiArticles } from "@/lib/content";
import { PromptConsole } from "./prompt-console";

export function AiLawSection({
  id,
  limit = 3,
  showCta = true,
}: {
  id?: string;
  limit?: number;
  showCta?: boolean;
}) {
  const [featured, ...rest] = getAllAiArticles().slice(0, limit);

  return (
    <section
      id={id}
      className="grain relative overflow-hidden bg-navy-deep text-paper"
    >
      <div aria-hidden="true" className="grid-lines absolute inset-0" />
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-brass to-transparent"
      />

      <div className="container-x section relative grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <Reveal>
              <MasksHeaderEyebrow number="03" tone="dark">
                AI &amp; Law
              </MasksHeaderEyebrow>
            </Reveal>

            <MaskLines
              as="h2"
              delay={0.1}
              lines={[
                "The law,",
                <em key="accent" className="text-brass-light">
                  rewritten
                </em>,
                "by machines?",
              ]}
              className="mt-5 font-serif text-5xl leading-[1.02] tracking-tight sm:text-[3.5rem]"
            />

            <div>
              <Reveal delay={0.18}>
                <p className="mt-6 text-paper/70">
                  Notes and essays on how AI is reshaping legal work, and what
                  law students should learn now to stay ahead of it.
                </p>
              </Reveal>

              <Reveal delay={0.24}>
                <div className="mt-8">
                  <PromptConsole />
                </div>
              </Reveal>

              {showCta ? (
                <Reveal delay={0.3}>
                  <div className="mt-8">
                    <Link
                      href="/ai-law"
                      className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-brass px-6 py-3.5 text-sm font-semibold tracking-wide text-navy transition-[background-color,color,border-color,transform] duration-300 hover:bg-brass-light active:scale-[0.97]"
                    >
                      <span>Read AI &amp; Law</span>
                      <SwappingArrow />
                    </Link>
                  </div>
                </Reveal>
              ) : null}
            </div>
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:col-span-8">
          {featured ? (
            <Reveal delay={0.12} className="h-full sm:col-span-2">
              <AiArticleCard article={featured} featured />
            </Reveal>
          ) : null}

          {rest.map((article, index) => (
            <Reveal
              key={article.slug}
              delay={0.18 + index * 0.06}
              className="h-full"
            >
              <AiArticleCard article={article} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
