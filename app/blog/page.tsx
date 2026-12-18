import type { Metadata } from "next";

import { PostGrid } from "@/components/blog/post-grid";
import { PageHero } from "@/components/site/page-hero";
import { getAllPosts, getPostCategories } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Blog",
  description:
    "Practical writing on internships, careers and corporate law skills for Indian law students.",
  path: "/blog",
});

export default function BlogPage() {
  const posts = getAllPosts();
  const categories = getPostCategories();

  return (
    <>
      <PageHero
        eyebrow="The blog"
        lines={[
          "Notes from",
          <em key="accent" className="italic text-brass-light">
            the journey.
          </em>,
        ]}
        lead="Practical writing on internships, careers and corporate law skills. Post titles and dates below are placeholders."
      />

      <section className="section bg-paper">
        <div className="container-x">
          <PostGrid posts={posts} categories={categories} />
        </div>
      </section>
    </>
  );
}
