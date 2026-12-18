import type { Metadata } from "next";

import { SITE } from "@/lib/site";

/**
 * Per-page metadata: title, description, canonical link, Open Graph and Twitter.
 *
 * Next.js replaces (does not merge) the `openGraph` object a page sets, so every
 * page builds the full object here, including the shared preview image drawn by
 * `app/opengraph-image.tsx`.
 */
const SHARE_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `${SITE.name} — ${SITE.tagline}`,
};

export function pageMetadata({
  title,
  description,
  path,
  type = "website",
}: {
  /** Page title. Omit on the home page to use the site's default title. */
  title?: string;
  description: string;
  /** Path of the page, starting with "/". */
  path: string;
  type?: "website" | "article";
}): Metadata {
  const fullTitle = title ? `${title} | ${SITE.name}` : `${SITE.name} | ${SITE.founder}`;

  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      locale: "en_IN",
      siteName: SITE.name,
      url: path,
      title: fullTitle,
      description,
      images: [SHARE_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [SHARE_IMAGE.url],
    },
  };
}
