import { PostCard } from "@/components/cards/post-card";
import { Reveal } from "@/components/site/reveal";
import { SectionHeader } from "@/components/site/section-header";
import { getAllPosts } from "@/lib/content";

export function BlogSection() {
  const posts = getAllPosts().slice(0, 3);

  return (
    <section id="blog" className="section bg-paper">
      <div className="container-x">
        <SectionHeader
          number="04"
          eyebrow="From the blog"
          lines={[
            "Latest",
            <em key="accent">writing.</em>,
          ]}
          aside="Short, practical posts on internships, careers and the skills that help you stand out."
          action={{ label: "All posts", href: "/blog" }}
        />

        <div className="grid gap-12 md:grid-cols-3 md:gap-8">
          {posts.map((post, index) => (
            <Reveal key={post.slug} delay={index * 0.06} className="h-full">
              <PostCard post={post} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
