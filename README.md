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
not been supplied is a visible placeholder (`[Episode title placeholder]`, `[Guest name]`,
`[Publish date]`, `[Add a one-line description]`).

Add or edit files — no layout changes needed:

| What | Where | Notes |
| --- | --- | --- |
| Blog post | `content/posts/<slug>.mdx` | frontmatter: `title`, `category`, `excerpt`, `date` (yyyy-mm-dd), `readTime`, optional `image`, `imageAlt` |
| Podcast episode | `content/episodes/<slug>.mdx` | `number`, `title`, `topic`, `guest`, `duration`, optional `summary`, `audioUrl`, `spotify`, `apple`, `youtube`, `featured` |
| AI & Law essay | `content/ai/<slug>.mdx` | `kicker`, `title`, `topic`, `readTime`, `file` |
| Resources | `content/resources.json` | categories + library entries |
| Podcast platform links | `lib/site.ts` → `PODCAST_LINKS` | empty `href` shows a "[link]" placeholder |

The file name becomes the URL (`content/posts/my-post.mdx` → `/blog/my-post`).
Each placeholder file has `placeholder: true` — delete that line when you put the real
content in, and the "Placeholder" badges and "Suggested topic" wording disappear.
Add `draft: true` to hide an entry from the site.

---

## Environment variables

See `.env.example`.

| Variable | Required | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | yes | server-side email sending for the contact form |
| `CONTACT_TO_EMAIL` | yes | inbox that receives the form (`hasnanenawaz@gmail.com`) |
| `CONTACT_FROM_EMAIL` | yes | sender; `onboarding@resend.dev` until a domain is verified in Resend |
| `NEXT_PUBLIC_SITE_URL` | once you have a custom domain | canonical links, sitemap, robots, social previews. On Vercel it falls back to the project's production domain. |

Never commit `.env.local`.

Spam protection on the form: hidden honeypot field, 3-second minimum fill time and a
per-connection rate limit (5 messages / 10 minutes).

---

## Deploying

See [`DEPLOY.md`](./DEPLOY.md).
