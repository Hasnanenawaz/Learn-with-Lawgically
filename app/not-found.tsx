import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Home } from "lucide-react";

import { PageHero } from "@/components/site/page-hero";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

const SUGGESTIONS = [
  { label: "Resources", href: "/resources" },
  { label: "Blog", href: "/blog" },
  { label: "Podcast", href: "/podcast" },
  { label: "Contact", href: "/contact" },
];

export default function NotFound() {
  return (
    <PageHero
      eyebrow="Error 404"
      lines={[
        "This page is",
        <em key="accent" className="italic text-brass-light">
          not on file.
        </em>,
      ]}
      lead="The link may be old, or the address may have a typo. Try one of these instead."
    >
      <div className="mt-9 flex flex-wrap items-center gap-3">
        <Button asChild size="lg">
          <Link href="/">
            Back to home
            <Home />
          </Link>
        </Button>

        {SUGGESTIONS.map((link) => (
          <Button key={link.href} asChild variant="outline" size="lg">
            <Link href={link.href}>
              {link.label}
              <ArrowRight />
            </Link>
          </Button>
        ))}
      </div>
    </PageHero>
  );
}
