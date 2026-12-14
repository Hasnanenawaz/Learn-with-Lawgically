import type { Metadata } from "next";

import { PageHero } from "@/components/site/page-hero";
import { StageNote } from "@/components/site/stage-note";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Practical writing on internships, careers and corporate law skills for Indian law students.",
};

export default function BlogPage() {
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
      <StageNote>Post grid and post pages — added in Stage 4</StageNote>
    </>
  );
}
