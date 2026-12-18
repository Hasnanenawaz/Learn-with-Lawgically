# Project state — Learn with Lawgically

> Handoff note for resuming work. Read this first; it is more reliable than the
> chat history. Last updated: 2026-12-13.

## 1. What is being built

**Learn with Lawgically** — the website for Hasnane Nawaz (law student, founder):
practical guidance on internships, CVs, cold emails and corporate law careers for
Indian law students, especially first-generation lawyers.

It must reproduce an approved design preview closely: layout, colours, type,
spacing and animations.

- Stack: Next.js 16.5 (App Router) + React 19 + TypeScript, Tailwind CSS v4
  (CSS-first `@theme`), hand-written shadcn-style UI, Motion, Resend.
- Target: Vercel. Canonical URL defaults to `https://lawgically.vercel.app`.
- **Delivered in stages.** The user asked to be updated after each stage.

**Important rule: invent nothing.** No guests, episodes, testimonials, statistics
or dates that were not supplied. Use visible placeholders, e.g.
`[Episode title placeholder]`, `[Guest name]`, `[Publish date]`,
`[x] min read`, `[Add a one-line description]`, `[Placeholder]`.

## 2. Where things stand

| Stage | Scope | Status |
| --- | --- | --- |
| 1 | Setup, tokens, fonts, navbar/footer, all routes | **Done, verified** |
| 2 | Home sections + content layer + contact form | **Done, verified** |
| 3 | Resources page, About, AI & Law + article template | **Done, verified** |
| 4 | Blog & Podcast lists + detail pages (MDX) | **Done, verified 2026-12-19** |
| 5 | Dedicated Contact page, 404 | **Done, verified 2026-12-19** |
| 6 | SEO (per-page OG + canonical, OG image, sitemap, robots), Vercel docs | **Done, verified 2026-12-19** |

**Ready to deploy — see `DEPLOY.md`.** Build green: 27 static pages (4 blog posts,
6 episodes, 4 AI essays), every internal link returns 200, one `h1` per page, no
console errors, no horizontal scroll at 390px.

Changes on 2026-12-19:
- `/blog` (category pills from the reference) and `/blog/[slug]`; `/podcast`
  ("Listen on" row, featured episode, all episodes) and `/podcast/[slug]` (player in
  hero, listen links only when set, show notes, prev/next). Detail pages reuse the
  AI & Law article layout (the reference has no detail pages).
- `/contact` reuses `ContactSection variant="page"`; `app/not-found.tsx` designed 404.
- `placeholder: true` frontmatter flag drives the "Placeholder" badges, "Suggested
  topic" wording and Draft banners, so real content drops them automatically.
- `order` frontmatter on posts keeps the reference order while dates are placeholders.
- `lib/metadata.ts` `pageMetadata()` on every page; `app/opengraph-image.tsx`,
  `app/sitemap.ts`, `app/robots.ts`.
- `SITE.url`: `NEXT_PUBLIC_SITE_URL` → Vercel production domain → localhost
  (the old default pointed at the separate lawgically.vercel.app project).
- Removed the half-wired Turnstile check (no widget on the form), `StageNote`,
  duplicate `portrait.jpeg`, `build.log`. Portrait resized to 1200×1600 (133 KB).
- Field error ids now match the inputs' `aria-describedby`.
- `PODCAST_LINKS` in `lib/site.ts` for the show-level Spotify/Apple/YouTube links.

Each stage still ends with:

```powershell
cd 'E:\Opend code'
npm.cmd run build
npm.cmd run start -- -p 3100
node tools/reference/audit.js              # console errors + one h1 per route
node tools/reference/screenshots.js home   # headless Chrome on 9223, see §6
```

## 3. Decisions already made (do not re-litigate)

- Tailwind **v4**, tokens in `app/globals.css` `@theme`; no `tailwind.config`.
- Design tokens: navy `#0B1F3A`, navy-deep `#061224`, paper `#FBF8F2`,
  paper-tint `#F3EEE3`, brass `#C59B27`, brass-deep `#8A6A14`,
  brass-light `#DFB847`, ink `#14181F`.
- Fonts via `next/font/google`: Fraunces (normal + italic), Instrument Sans,
  JetBrains Mono.
- `lucide-react` v1 has no brand icons → LinkedIn glyph is inline SVG in
  `components/site/icons.tsx`.
- Preview's "PREVIEW STATE: default/error/success" toggle and the
  "Design preview only" line were deliberately dropped.
- Portrait supplied: `public/images/portrait.jpg` (3024×4032, 3:4). `FounderFrame`
  checks for that file at build time and renders it through `next/image`
  (`fill` + `object-cover`, 4:5 crop, subtle navy vignette, home hero passes
  `priority`); without the file it falls back to the labelled placeholder, so
  the build never breaks on a missing photo.
- Reference photos reused as placeholders in `public/images/`:
  `corporate_roundtable.jpg`, `corporate_signing.jpg`, `law_library.jpg`,
  `modern_office_atrium.jpg`.
- Contact form: Resend, sender `onboarding@resend.dev`, recipient
  `hasnanenawaz@gmail.com` (env-overridable). Spam protection = honeypot +
  3-second timing + in-memory rate limit; Cloudflare Turnstile optional via env.

## 4. File map

```
app/
  globals.css                  tokens, grain, grid-lines, marquee, spin, .container-x, .section
  layout.tsx                   fonts, metadata base, skip link, navbar, footer, smooth scroll
  page.tsx                     home: Hero, Marquee, Podcast, Resources, AI&Law, Blog, Work, Contact
  resources/page.tsx           hero + category grid + filterable library
  about/page.tsx               hero + portrait, "what you'll find here", work rows
  ai-law/page.tsx              hero + AiLawSection (4 articles, no CTA)
  ai-law/[slug]/page.tsx       article template: meta hero, MDX body, prev/next
  blog|podcast|contact/page.tsx   interior pages (bodies still stubbed)
  icon.svg
components/
  home/hero.tsx                finished hero
  home/podcast-section.tsx     SectionHeader + featured episode + 3 cards
  home/resources-section.tsx   12-col grid, spans 7/5/5/7, dark on 0 and 3
  home/ai-law-section.tsx      sticky left column, console, featured + N cards
                               (props: id, limit, showCta)
  home/prompt-console.tsx
  home/blog-section.tsx        md:grid-cols-3
  home/work-section.tsx        PROJECTS rows
  home/contact-section.tsx     copy + ContactForm
  resources/resource-library.tsx  client filter pills + library list + empty state
  content/mdx-body.tsx         MDXRemote + brand element map for article bodies
  cards/featured-episode.tsx   rounded-[28px], lg:grid-cols-12, grayscale image
  cards/episode-card.tsx       rounded-[22px], hover lift, mono guest line
  cards/resource-card.tsx      link card, min-h-[320px], icon circle, [Placeholder] rows
  cards/post-card.tsx          whole card is a link, aspect-[4/3], underline-on-hover title
  cards/ai-article-card.tsx    navy/60 glass, brass glow, file name + kicker
  cards/work-row.tsx           navy sweep (scale-y) hover, rotate-45 arrow
  audio/audio-player.tsx       56 bars, w-full, brass = played, size-16 button
  forms/contact-form.tsx       useActionState, field errors, success state
  site/                        navbar footer logo page-hero founder-frame rotating-badge
                               marquee mask-lines reveal eyebrow section-header section-eyebrow
                               placeholder-tag icons smooth-scroll stage-note
  ui/                          button sheet input textarea label (brand-styled)
actions/contact.ts             server action: honeypot, timing, zod, rate limit, Resend
lib/site.ts                    SITE, NAV_LINKS, MARQUEE_ITEMS, PROJECTS, FOOTER_BLURB
lib/content.ts                 MDX/JSON readers (posts, episodes, ai, resources)
lib/validation.ts              zod schema + field error collector
lib/rate-limit.ts              in-memory limiter
types/content.ts               content types
content/posts/*.mdx            4 placeholder posts
content/episodes/*.mdx         6 placeholder episodes (01 is featured)
content/ai/*.mdx               4 placeholder essays
content/resources.json         4 categories + 8 library entries
public/images/*.jpg            4 placeholder photos + portrait.jpg (real)
tools/reference/               screenshot + DOM-dump helpers (see §6)
```

Frontmatter is validated only by TypeScript types — keep fields in sync with
`types/content.ts`.

## 5. Visual rules that make it look right

- Section rhythm: `.section` = `py-24 lg:py-36`; `.container-x` = max 80rem with
  20/32/48px gutters.
- Section headers: `mb-12 grid gap-8 lg:mb-16 lg:grid-cols-12 lg:items-end`;
  eyebrow left column spans 8, aside/CTA spans 4. Eyebrow is
  `font-mono text-xs uppercase tracking-[0.22em]`; h2 is
  `text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tight`.
- Aside text: `text-base leading-relaxed text-ink/70`.
- Interior heroes (`PageHero`) are one pattern: § watermark
  `-right-10 -top-28 text-[22rem] lg:text-[34rem] text-paper/[0.035]`, eyebrow,
  h1 `mt-6 max-w-4xl text-5xl sm:text-6xl lg:text-7xl leading-[1.02]`, lead
  `mt-8 max-w-2xl text-paper/75`. About has its own hero (portrait column).
- The AI & Law sticky column keeps its h2 at `sm:text-[3.5rem]`, not `text-6xl`:
  at 60px "by machines?" breaks into a fourth line in that narrow column.
- Outline CTA: `rounded-full border border-navy/25 px-6 py-3.5 text-sm font-semibold`,
  hover fills navy; two stacked `ArrowUpRight` icons swap on hover.
- Cards use `transition-[transform,box-shadow,border-color]` with
  `hover:-translate-y-1`/`-1.5`, never a bounce.
- Motion: `Reveal` y:28→0, 0.9s, once, amount 0.15, `EASE=[0.22,1,0.36,1]`;
  `MaskLines` rise 108%→0, 1.05s, stagger 0.12.
- Grid/list wrappers that need equal-height cards must pass `className="h-full"`
  to `Reveal`, because the motion div is the grid item.

## 6. Reference site + tooling

The preview is still live and is the source of truth:

```
https://corporate-path--7lfn36es.preview.emergentagent.com/
```

Helper scripts in `tools/reference/` (plain Node, no dependencies, use CDP):

1. Start headless Chrome with debugging:

```powershell
& "C:\Program Files\Google\Chrome\Application\chrome.exe" --headless=new `
  --remote-debugging-port=9223 --user-data-dir="$env:TEMP\cdp-profile" about:blank
```

2. `node tools/reference/screenshots.js [routes]` → `shots/desk-*.png`, `shots/mob-*.png`
3. `node tools/reference/section-dump.js "<reference-url>"` → per-section HTML +
   a readable outline (`ref-section-N.txt`) with every class name. This is how the
   home page was matched; use it for the remaining pages.
4. `node tools/reference/crop.js shots/desk-home.png "[1000,2200,3400]"` →
   1440×1200 slices in `shots/crops/`.
5. `node tools/reference/audit.js [routes]` → console errors, page exceptions and
   `h1`/`h2` counts per route. Run it after every stage.

Capture the reference itself for a side-by-side (routes: resources, about, ai-law,
home): `SHOT_DIR=shots/refsite` and `SITE_BASE=<reference>` env vars, then run
`screenshots.js`; the output lands in `shots/refsite/` without clobbering ours.

Reference route names: `/`, `/resources`, `/blog`, `/podcast`, `/ai-law`,
`/about`, `/contact`. A `*` unknown route on the reference silently renders home —
this project ships a designed 404 instead.

## 7. Windows / environment gotchas

- PowerShell blocks `npm.ps1`: always use `npm.cmd`.
- Dev server for screenshots is the production build on port **3100**:
  `npm.cmd run build`, then `npm.cmd run start -- -p 3100`.
- `next build` rewrites `tsconfig.json` (`jsx: react-jsx`, adds
  `.next/dev/types/**/*.ts`) and `AGENTS.md` — expected, commit it.
- `components/site/stage-note.tsx` marks unfinished page bodies. Delete each
  usage as the real body lands; delete the file before launch.

## 8. Remaining work, in order

**Stage 3 — Resources, About, AI & Law — DONE**

- `/resources`: category cards + client-filtered library (`ResourceLibrary`,
  filter by category, empty state). Cards link to `/resources#library`.
- `/about`: reference hero (portrait + story placeholder), "what you'll find
  here" 4-cell grid + CTA, work rows.
- `/ai-law`: hero + `AiLawSection` with `limit={4} showCta={false}`;
  `/ai-law/[slug]`: `generateStaticParams` + `dynamicParams = false`, MDX body via
  `next-mdx-remote/rsc`, draft banner, prev/next.

**Stage 4 — Blog and podcast**

- `/blog`: list with category filter; `/blog/[slug]`: article layout, meta,
  cover, MDX body, share links, prev/next.
- `/podcast`: episode list; `/podcast/[slug]`: player, show notes, guest block,
  listen links (Spotify/Apple/YouTube only when provided).

**Stage 5 — Contact page + 404**

- `/contact` page: reuse `ContactForm` with the page's own copy and aside.
- `app/not-found.tsx`: designed 404 in the same visual language.

**Stage 6 — SEO and launch**

- Per-page metadata + canonical, Open Graph/Twitter images (`opengraph-image.tsx`),
  `sitemap.ts`, `robots.ts`, JSON-LD (`Person`, `WebSite`, `PodcastSeries`,
  `Blog`), `manifest`.
- Accessibility pass: focus rings, one `h1` per page, landmarks, reduced motion.
- Vercel: env vars, domain, verify the form end to end.

## 9. Inputs still needed from the user

None of these block code; placeholders hold their place.

1. Custom domain (default assumed: `lawgically.vercel.app`).
2. Resend: API key + whether the account can send to / from
   `hasnanenawaz@gmail.com` (sender defaults to `onboarding@resend.dev`).
3. Real blog posts, episode titles/guests/audio URLs, listen links.
4. Whether AI & Law needs per-article pages (built as yes).
5. The story paragraph that replaces the About hero placeholder box.
6. One-line descriptions for the four projects in "Things I've built".

## 10. Verification checklist per stage

- `npm.cmd run build` passes (types + prerender).
- Zero console errors; one `<h1>` per page.
- Desktop 1440 and mobile 390 screenshots compared with the reference.
- Keyboard: skip link, focus visible, mobile sheet focus trap and Escape.
- No invented copy: grep for suspicious real names, numbers, dates.
