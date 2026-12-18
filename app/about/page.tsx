import type { Metadata } from "next";
import Link from "next/link";

import { WorkRow } from "@/components/cards/work-row";
import { Eyebrow } from "@/components/site/eyebrow";
import { FounderFrame } from "@/components/site/founder-frame";
import { MaskLines } from "@/components/site/mask-lines";
import { PlaceholderTag } from "@/components/site/placeholder-tag";
import { Reveal } from "@/components/site/reveal";
import { SectionHeader, SwappingArrow } from "@/components/site/section-header";
import { PROJECTS } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description:
    "Hasnane Nawaz is a law student and the founder of Lawgically, a space helping Indian law students — especially first-generation lawyers — get into corporate law.",
  path: "/about",
});

const PILLARS = [
  {
    number: "01",
    title: "Podcast",
    blurb: "Conversations on getting into corporate law.",
  },
  {
    number: "02",
    title: "Resources",
    blurb: "Guides for internships, CVs, cold emails, skills and careers.",
  },
  {
    number: "03",
    title: "AI & Law",
    blurb: "How AI is changing legal work.",
  },
  {
    number: "04",
    title: "Blog",
    blurb: "Short, practical notes from the journey.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="grain relative overflow-hidden bg-navy text-paper">
        <div className="container-x grid items-center gap-16 pb-28 pt-14 lg:grid-cols-12 lg:pt-24">
          <div className="lg:col-span-7">
            <Eyebrow tone="dark">About</Eyebrow>

            <MaskLines
              as="h1"
              lines={[
                "Hi, I’m",
                <em key="accent" className="italic text-brass-light">
                  Hasnane Nawaz.
                </em>,
              ]}
              className="mt-6 font-serif text-5xl leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl"
            />

            <div>
              <p className="mt-8 max-w-xl text-lg leading-relaxed text-paper/80">
                I&rsquo;m a law student and the founder of Lawgically. Learn with
                Lawgically is where I help law students in India, especially
                first-generation lawyers, find their way into corporate law.
              </p>

              <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-dashed border-brass/40 p-5 text-sm text-paper/70">
                <PlaceholderTag tone="dark" className="self-start">
                  Placeholder
                </PlaceholderTag>
                <p>
                  [Your story: where you study, why you started Lawgically, and
                  what you wish someone had told you in first year.]
                </p>
              </div>
            </div>
          </div>

          <div className="mx-auto w-full max-w-md lg:col-span-5">
            <FounderFrame />
          </div>
        </div>
      </section>

      <section className="section bg-paper">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow>What you&rsquo;ll find here</Eyebrow>
          </div>

          <div className="grid gap-px overflow-hidden rounded-[24px] border border-navy/10 bg-navy/10 sm:grid-cols-2 lg:col-span-8">
            {PILLARS.map((pillar) => (
              <Reveal key={pillar.number} y={18}>
                <div className="h-full bg-paper p-8">
                  <span className="font-mono text-xs text-brass-deep">
                    {pillar.number}
                  </span>
                  <h3 className="mt-4 font-serif text-3xl text-navy">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-ink/70">{pillar.blurb}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="container-x mt-16">
          <Link
            href="/contact"
            className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-navy px-6 py-3.5 text-sm font-semibold tracking-wide text-paper transition-[background-color,color,border-color,transform] duration-300 hover:bg-navy-deep active:scale-[0.97]"
          >
            <span>Get in touch</span>
            <SwappingArrow />
          </Link>
        </div>
      </section>

      <section className="section bg-paper-tint">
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
    </>
  );
}
