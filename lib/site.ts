/**
 * The address this site is served from, used for canonical links, the sitemap,
 * robots.txt and Open Graph tags.
 *
 * 1. NEXT_PUBLIC_SITE_URL, if you set it (do this once you have a custom domain).
 * 2. Otherwise, on Vercel, the project's production domain, which Vercel provides
 *    automatically.
 * 3. Otherwise http://localhost:3000 for local development.
 */
function siteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, "");

  const vercel =
    process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL ??
    process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;

  return "http://localhost:3000";
}

export const SITE = {
  name: "Learn with Lawgically",
  shortName: "Lawgically",
  founder: "Hasnane Nawaz",
  role: "Law student and founder of Lawgically",
  tagline: "Finding a path into corporate law, one honest step at a time.",
  description:
    "Learn with Lawgically by Hasnane Nawaz: practical guidance on internships, CVs, cold emails and the skills corporate law teams look for — written for Indian law students, especially first-generation lawyers.",
  email: "hasnanenawaz@gmail.com",
  url: siteUrl(),
  linkedin: "https://www.linkedin.com/in/hasnane-nawaz-19ba32294/",
  linkedinCompany: "https://www.linkedin.com/company/108606028",
} as const;

export type NavLink = {
  id: string;
  label: string;
  href: string;
};

export const NAV_LINKS: NavLink[] = [
  { id: "home", label: "Home", href: "/" },
  { id: "resources", label: "Resources", href: "/resources" },
  { id: "blog", label: "Blog", href: "/blog" },
  { id: "podcast", label: "Podcast", href: "/podcast" },
  { id: "ai-law", label: "AI & Law", href: "/ai-law" },
  { id: "about", label: "About", href: "/about" },
  { id: "contact", label: "Contact", href: "/contact" },
];

export const MARQUEE_ITEMS = [
  "Internships",
  "CVs & cold emails",
  "Corporate law skills",
  "Career paths",
  "AI & Law",
  "First-generation lawyers",
] as const;

export type Project = {
  id: string;
  name: string;
  url: string;
  domain: string;
  note: string;
};

export const PROJECTS: Project[] = [
  {
    id: "lawgically",
    name: "Lawgically",
    url: "https://lawgically.vercel.app/",
    domain: "lawgically.vercel.app",
    note: "[Add a one-line description]",
  },
  {
    id: "lawyer-portfolio",
    name: "Lawyer website",
    url: "https://lawyer.hasnanenawaz.in/",
    domain: "lawyer.hasnanenawaz.in",
    note: "[Add a one-line description]",
  },
  {
    id: "personal-site",
    name: "Hasnane Nawaz",
    url: "https://www.hasnanenawaz.in/",
    domain: "hasnanenawaz.in",
    note: "[Add a one-line description]",
  },
  {
    id: "durg-bhilai",
    name: "Durg Bhilai Flats",
    url: "https://durgbhilaiflats.vercel.app/",
    domain: "durgbhilaiflats.vercel.app",
    note: "[Add a one-line description]",
  },
];

/**
 * Where the podcast can be heard. Leave `href` empty until the show is live —
 * the Podcast page then shows a "[link]" placeholder for that platform.
 */
export const PODCAST_LINKS: { id: string; label: string; href: string }[] = [
  { id: "spotify", label: "Spotify", href: "" },
  { id: "apple", label: "Apple Podcasts", href: "" },
  { id: "youtube", label: "YouTube", href: "" },
];

export const FOOTER_BLURB =
  "A founder-led space helping Indian law students, especially first-generation lawyers, find their way into corporate law.";
