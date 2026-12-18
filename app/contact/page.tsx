import type { Metadata } from "next";

import { ContactSection } from "@/components/home/contact-section";
import { PageHero } from "@/components/site/page-hero";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description:
    "Questions about internships, feedback on a resource, or an idea for the podcast — write to Hasnane Nawaz.",
  path: "/contact",
});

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
        lead="Questions about internships, feedback on a resource, or an idea for the podcast: I’d love to hear it."
      />

      <ContactSection variant="page" />
    </>
  );
}
