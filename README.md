# Learn with Lawgically

The website for **Learn with Lawgically** by Hasnane Nawaz — practical guidance on
internships, CVs, cold emails and corporate law careers for Indian law students,
especially first-generation lawyers.

Built with Next.js (App Router), TypeScript, Tailwind CSS v4, shadcn/ui, Motion and
Resend. Designed to be deployed on Vercel.

---

## Run it locally

```bash
npm install
cp .env.example .env.local     # Windows: copy .env.example .env.local
npm run dev                    # http://localhost:3000
```

Useful scripts:

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run typecheck` | TypeScript, no output |

---

## Design system

| Token | Value | Used for |
| --- | --- | --- |
| `navy` | `#0B1F3A` | heroes, navigation, resource cards |
| `navy-deep` | `#061224` | AI & Law section, footer |
| `paper` | `#FBF8F2` | page background |
| `paper-tint` | `#F3EEE3` | alternating sections |
| `brass` | `#C59B27` | primary accent |
| `brass-deep` | `#8A6A14` | eyebrows on light sections |
| `brass-light` | `#DFB847` | hover states, italic accents on navy |
| `ink` | `#14181F` | body text |

Fonts: **Fraunces** (display serif), **Instrument Sans** (body), **JetBrains Mono**
(labels and eyebrows). All load through `next/font`, so there is no layout shift.

Layout helpers live in `app/globals.css`: `.container-x`, `.section`, `.grain`,
`.grid-lines`, `.frame-lines`, `.corner-cut`, `.marquee-track`, `.spin-slow`.

---

## Content

Nothing on this site is invented. Every title, guest, date and statistic that has
not been supplied is rendered as a visible placeholder (`[Episode title placeholder]`,
`[Guest name]`, `[Publish date]`, `[Add a one-line description]`).

Content will live in:

```
content/
├─ posts/      blog posts (MDX + frontmatter)
├─ episodes/   podcast episodes (MDX + frontmatter)
├─ ai/         AI & Law essays (MDX + frontmatter)
└─ resources.json
```

Adding an entry means adding a file — no layout edits.

---

## Environment variables

See `.env.example`. Only the contact form needs secrets:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | canonical URL, sitemap, Open Graph |
| `RESEND_API_KEY` | server-side email sending |
| `CONTACT_TO_EMAIL` | inbox that receives the form |
| `CONTACT_FROM_EMAIL` | verified sender in Resend |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` / `TURNSTILE_SECRET_KEY` | optional spam protection |

Never commit `.env.local`.

---

## Build status

- [x] **Stage 1** — setup, design tokens, fonts, navbar, footer, smooth scroll, all routes
- [ ] **Stage 2** — home page sections
- [ ] **Stage 3** — resources, about, AI & Law
- [ ] **Stage 4** — blog and podcast (list + detail pages)
- [ ] **Stage 5** — contact form, 404
- [ ] **Stage 6** — SEO, Open Graph, sitemap, robots, deployment

`components/site/stage-note.tsx` marks page bodies that arrive in a later stage.
It is deleted before launch.
