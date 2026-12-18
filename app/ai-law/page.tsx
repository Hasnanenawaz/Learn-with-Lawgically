import type { Metadata } from "next";

import { AiLawSection } from "@/components/home/ai-law-section";
import { PageHero } from "@/components/site/page-hero";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "AI & Law",
  description:
    "Essays, guides and notes on AI in legal practice, written for law students who want to understand the tools without losing the judgement.",
  path: "/ai-law",
});

export default function AiLawPage() {
  return (
    <>
      <PageHero
        eyebrow="AI & Law"
        lines={[
          "Where law meets",
          <em key="accent" className="italic text-brass-light">
            the machine.
          </em>,
        ]}
        lead="Essays, guides and notes on AI in legal practice, written for law students who want to understand the tools without losing the judgement."
      />

      <AiLawSection limit={4} showCta={false} />
    </>
  );
}
