import type { Metadata } from "next";

import { PageHero } from "@/components/site/page-hero";
import { StageNote } from "@/components/site/stage-note";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Questions about internships, feedback on a resource, or an idea for the podcast — write to Hasnane Nawaz.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        lines={[
          "Let’s",
          <em key="accent" className="italic text-brass-light">
            talk.
          </em>,
        ]}
        lead="Questions about internships, feedback on a resource, or an idea for the podcast. I&rsquo;d love to hear it."
      />
      <StageNote>Contact form and details — added in Stage 5</StageNote>
    </>
  );
}
