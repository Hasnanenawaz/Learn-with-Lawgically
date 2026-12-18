import type { Metadata } from "next";

import { ResourceCard } from "@/components/cards/resource-card";
import { ResourceLibrary } from "@/components/resources/resource-library";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/reveal";
import { SectionHeader } from "@/components/site/section-header";
import { getResources } from "@/lib/content";
import { cn } from "@/lib/utils";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Resources",
  description:
    "Guides, templates and checklists for internships, CVs and cold emails, practical skills and career paths in corporate law.",
  path: "/resources",
});

/** The reference staggers a 7/5, 5/7 rhythm across the 12-column grid. */
const SPANS = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7"];

export default function ResourcesPage() {
  const { categories, library } = getResources();

  return (
    <>
      <PageHero
        eyebrow="Resources"
        lines={[
          "The playbook I",
          <em key="accent" className="italic text-brass-light">
            wish I&rsquo;d had.
          </em>,
        ]}
        lead="Guides, templates and checklists for internships, CVs and cold emails, practical skills and career paths in corporate law."
      />

      <section className="section bg-paper-tint">
        <div className="container-x">
          <div className="grid gap-6 lg:grid-cols-12">
            {categories.map((category, index) => (
              <Reveal
                key={category.id}
                delay={index * 0.05}
                className={cn("h-full", SPANS[index % SPANS.length])}
              >
                <ResourceCard
                  category={category}
                  variant={index % 3 === 0 ? "dark" : "light"}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="library" className="section bg-paper">
        <div className="container-x">
          <SectionHeader
            eyebrow="The library"
            lines={[
              "Every resource,",
              <em key="accent">in one place.</em>,
            ]}
            aside="All items below are placeholders. Replace them as you publish."
          />

          <ResourceLibrary categories={categories} entries={library} />
        </div>
      </section>
    </>
  );
}
