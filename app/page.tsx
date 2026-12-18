import type { Metadata } from "next";

import { AiLawSection } from "@/components/home/ai-law-section";
import { BlogSection } from "@/components/home/blog-section";
import { ContactSection } from "@/components/home/contact-section";
import { Hero } from "@/components/home/hero";
import { PodcastSection } from "@/components/home/podcast-section";
import { ResourcesSection } from "@/components/home/resources-section";
import { WorkSection } from "@/components/home/work-section";
import { Marquee } from "@/components/site/marquee";
import { pageMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  description: SITE.description,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <PodcastSection />
      <ResourcesSection />
      <AiLawSection />
      <BlogSection />
      <WorkSection />
      <ContactSection />
    </>
  );
}
