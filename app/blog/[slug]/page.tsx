import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

import { MdxBody } from "@/components/content/mdx-body";
import { PlaceholderTag } from "@/components/site/placeholder-tag";
import { getAllPosts, getPostBySlug } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  return pageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    type: "article",
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const posts = getAllPosts();
  const index = posts.findIndex((entry) => entry.slug === slug);
  const previous = index > 0 ? posts[index - 1] : undefined;
  const next = index >= 0 && index < posts.length - 1 ? posts[index + 1] : undefined;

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
            href="/blog"
            className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-brass transition-colors hover:text-brass-light"
          >
            <ArrowLeft
              aria-hidden="true"
              className="size-3.5 transition-transform group-hover:-translate-x-1"
            />
            Blog
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-xs text-paper/60">
            <span className="uppercase tracking-[0.18em] text-brass">{post.category}</span>
            <span aria-hidden="true" className="text-paper/25">
              /
            </span>
            <span>{post.date}</span>
            <span aria-hidden="true" className="text-paper/25">
              /
            </span>
            <span>{post.readTime}</span>
            {post.placeholder ? <PlaceholderTag tone="dark" /> : null}
          </div>

          <h1 className="mt-6 max-w-4xl font-serif text-4xl leading-[1.04] tracking-tight text-balance sm:text-5xl lg:text-6xl">
            {post.title}
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-paper/70">
            {post.excerpt}
          </p>
        </div>
      </section>

      <section className="section bg-paper">
        <div className="container-x">
          {post.image ? (
            <div className="relative mx-auto mb-14 aspect-[16/9] max-w-4xl overflow-hidden rounded-[24px] bg-navy">
              <Image
                src={post.image}
                alt={post.imageAlt ?? ""}
                fill
                priority
                sizes="(min-width: 1024px) 56rem, 100vw"
                className="object-cover grayscale-[40%]"
              />
            </div>
          ) : null}

          {post.placeholder ? (
            <div className="mx-auto mb-12 flex max-w-3xl flex-col gap-3 rounded-2xl border border-dashed border-brass-deep/40 bg-paper-tint/70 p-5 text-sm text-ink/70">
              <PlaceholderTag className="self-start">Draft</PlaceholderTag>
              <p>
                This post is a placeholder. Replace{" "}
                <code className="font-mono text-[13px] text-navy">
                  content/posts/{post.slug}.mdx
                </code>{" "}
                with the finished post — the layout stays the same.
              </p>
            </div>
          ) : null}

          <article>
            <MdxBody source={post.content} />
          </article>

          {previous || next ? (
            <nav
              aria-label="More posts"
              className="mx-auto mt-16 grid max-w-3xl gap-4 border-t border-navy/10 pt-10 sm:grid-cols-2"
            >
              {previous ? (
                <Link
                  href={`/blog/${previous.slug}`}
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
                  href={`/blog/${next.slug}`}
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
