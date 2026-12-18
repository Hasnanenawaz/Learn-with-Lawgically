import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, FileText } from "lucide-react";

import { MdxBody } from "@/components/content/mdx-body";
import { PlaceholderTag } from "@/components/site/placeholder-tag";
import { getAllAiArticles, getAiArticleBySlug } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllAiArticles().map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getAiArticleBySlug(slug);
  if (!article) return {};

  return pageMetadata({
    title: article.title,
    description: article.topic,
    path: `/ai-law/${article.slug}`,
    type: "article",
  });
}

export default async function AiArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getAiArticleBySlug(slug);
  if (!article) notFound();

  const articles = getAllAiArticles();
  const index = articles.findIndex((entry) => entry.slug === slug);
  const previous = index > 0 ? articles[index - 1] : undefined;
  const next =
    index >= 0 && index < articles.length - 1 ? articles[index + 1] : undefined;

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
            href="/ai-law"
            className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-brass transition-colors hover:text-brass-light"
          >
            <ArrowLeft
              aria-hidden="true"
              className="size-3.5 transition-transform group-hover:-translate-x-1"
            />
            AI &amp; Law
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-xs text-paper/60">
            <span className="flex items-center gap-2">
              <FileText aria-hidden="true" className="size-3.5 text-brass" />
              {article.file}
            </span>
            <span aria-hidden="true" className="text-paper/25">
              /
            </span>
            <span className="uppercase tracking-[0.18em] text-brass">
              {article.kicker}
            </span>
            {article.placeholder ? <PlaceholderTag tone="dark" /> : null}
          </div>

          <h1 className="mt-6 max-w-4xl font-serif text-4xl leading-[1.04] tracking-tight text-balance sm:text-5xl lg:text-6xl">
            {article.title}
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-paper/70">
            {article.placeholder ? "Suggested topic: " : null}
            {article.topic}
          </p>

          <p className="mt-8 font-mono text-xs uppercase tracking-[0.18em] text-paper/50">
            {article.readTime}
          </p>
        </div>
      </section>

      <section className="section bg-paper">
        <div className="container-x">
          {article.placeholder ? (
            <div className="mx-auto mb-12 flex max-w-3xl flex-col gap-3 rounded-2xl border border-dashed border-brass-deep/40 bg-paper-tint/70 p-5 text-sm text-ink/70">
              <PlaceholderTag className="self-start">Draft</PlaceholderTag>
              <p>
                This essay is a placeholder. Replace{" "}
                <code className="font-mono text-[13px] text-navy">
                  content/ai/{article.slug}.mdx
                </code>{" "}
                with the finished piece — the layout stays the same.
              </p>
            </div>
          ) : null}

          <article>
            <MdxBody source={article.content} />
          </article>

          {previous || next ? (
            <nav
              aria-label="More AI & Law essays"
              className="mx-auto mt-16 grid max-w-3xl gap-4 border-t border-navy/10 pt-10 sm:grid-cols-2"
            >
              {previous ? (
                <Link
                  href={`/ai-law/${previous.slug}`}
                  className="group rounded-2xl border border-navy/10 bg-white p-6 transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-navy/30"
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-brass-deep">
                    Previous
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
                  href={`/ai-law/${next.slug}`}
                  className="group rounded-2xl border border-navy/10 bg-white p-6 text-right transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-navy/30 sm:col-start-2"
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-brass-deep">
                    Next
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
