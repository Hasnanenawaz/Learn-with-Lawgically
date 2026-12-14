import type { Metadata } from "next";

import { PageHero } from "@/components/site/page-hero";
import { StageNote } from "@/components/site/stage-note";

export const metadata: Metadata = {
  title: "Podcast",
  description:
    "Long-form conversations about breaking into corporate law in India, for students who are figuring it out without a map.",
};

export default function PodcastPage() {
  return (
    <>
      <PageHero
        eyebrow="The podcast"
        lines={[
          "Conversations on",
          <em key="accent" className="italic text-brass-light">
            getting in.
          </em>,
        ]}
        lead="Long-form conversations about breaking into corporate law in India, for students who are figuring it out without a map. Episode details below are placeholders until launch."
      />
      <StageNote>Featured episode and episode pages — added in Stage 4</StageNote>
    </>
  );
}
