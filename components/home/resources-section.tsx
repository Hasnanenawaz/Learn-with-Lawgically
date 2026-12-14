import { ResourceCard } from "@/components/cards/resource-card";
import { Reveal } from "@/components/site/reveal";
import { SectionHeader } from "@/components/site/section-header";
import { getResources } from "@/lib/content";
import { cn } from "@/lib/utils";

/** The reference staggers a 7/5, 5/7 rhythm across the 12-column grid. */
const SPANS = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7"];

export function ResourcesSection() {
  const { categories } = getResources();

  return (
    <section id="resources" className="section bg-paper-tint">
      <div className="container-x">
        <SectionHeader
          number="02"
          eyebrow="Resources"
          lines={[
            "The playbook I",
            <em key="accent">wish I&rsquo;d had.</em>,
          ]}
          aside="Guides, templates and checklists, organised around the four things that matter most when you're starting out."
          action={{ label: "Browse the library", href: "/resources" }}
        />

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
  );
}
