import { WorkRow } from "@/components/cards/work-row";
import { Reveal } from "@/components/site/reveal";
import { SectionHeader } from "@/components/site/section-header";
import { PROJECTS } from "@/lib/site";

export function WorkSection() {
  return (
    <section id="work" className="section bg-paper-tint">
      <div className="container-x">
        <SectionHeader
          number="05"
          eyebrow="My other work"
          lines={[
            "Things I’ve",
            <em key="accent">built.</em>,
          ]}
          aside="Projects beyond Learn with Lawgically. Each opens in a new tab."
        />

        <div className="border-b border-navy/15">
          {PROJECTS.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.04} y={18}>
              <WorkRow project={project} index={index} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
